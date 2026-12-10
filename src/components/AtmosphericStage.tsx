import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface AtmosphericStageProps {
  accentHex: string;
  maskedHalo?: boolean;
}

const _dummy = new THREE.Object3D();
const _targetColor = new THREE.Color();
const _currentColor = new THREE.Color('#D6C2A3');
const _goldColor = new THREE.Color('#D6C2A3');

export function AtmosphericStage({ accentHex, maskedHalo = false }: AtmosphericStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const accentRef = useRef<string>(accentHex);
  const pointerTargetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    accentRef.current = accentHex;
  }, [accentHex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x050608, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050608, 0.036);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0, 14);

    // Subtle 3-point celestial studio lighting
    const hemiLight = new THREE.HemisphereLight(0x8c9bb8, 0x050608, 0.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.35);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xD6C2A3, 0.9);
    rimLight.position.set(-7, -4, 4);
    scene.add(rimLight);

    // Sculpted composite orbital halo group (brushed champagne arcs framing hero space)
    const orbitalGroup = new THREE.Group();
    const outerRingGeo = new THREE.TorusGeometry(7.3, 0.011, 16, 160);
    const outerRingMat = new THREE.MeshPhysicalMaterial({
      color: 0xd6c2a3,
      metalness: 0.94,
      roughness: 0.18,
      transparent: true,
      opacity: 0.34,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);

    const innerRingGeo = new THREE.TorusGeometry(5.6, 0.008, 14, 140);
    const innerRingMat = new THREE.MeshPhysicalMaterial({
      color: 0xd944e0,
      metalness: 0.85,
      roughness: 0.22,
      transparent: true,
      opacity: 0.26,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = Math.PI * 0.16;
    innerRing.rotation.y = Math.PI * -0.14;

    orbitalGroup.add(outerRing);
    orbitalGroup.add(innerRing);
    orbitalGroup.position.set(0, 0.15, -2.5);
    scene.add(orbitalGroup);

    // Instanced subtle star dust field (zero per-frame allocations)
    const STAR_COUNT = 110;
    const starGeo = new THREE.OctahedronGeometry(0.032, 0);
    const starMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.52,
    });
    const stars = new THREE.InstancedMesh(starGeo, starMat, STAR_COUNT);
    stars.frustumCulled = false;

    const starCoords = new Float32Array(STAR_COUNT * 4);
    for (let i = 0; i < STAR_COUNT; i++) {
      const x = (Math.random() - 0.45) * 24;
      const y = (Math.random() - 0.5) * 14;
      const z = -2 - Math.random() * 14;
      const s = 0.45 + Math.random() * 0.95;
      starCoords[i * 4] = x;
      starCoords[i * 4 + 1] = y;
      starCoords[i * 4 + 2] = z;
      starCoords[i * 4 + 3] = s;

      _dummy.position.set(x, y, z);
      _dummy.scale.setScalar(s);
      _dummy.updateMatrix();
      stars.setMatrixAt(i, _dummy.matrix);
      stars.setColorAt(i, i % 3 === 0 ? _goldColor : _currentColor);
    }
    stars.instanceMatrix.needsUpdate = true;
    if (stars.instanceColor) stars.instanceColor.needsUpdate = true;
    stars.computeBoundingSphere();
    scene.add(stars);

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      pointerTargetRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerTargetRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let lastTime = performance.now();
    const startTime = lastTime;
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) return;
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      _targetColor.set(accentRef.current);
      _currentColor.lerp(_targetColor, 1 - Math.exp(-3 * delta));
      innerRingMat.color.copy(_currentColor);

      if (!reducedMotion) {
        orbitalGroup.rotation.y = THREE.MathUtils.damp(
          orbitalGroup.rotation.y,
          pointerTargetRef.current.x * 0.14 + Math.sin(elapsed * 0.18) * 0.05,
          3.2,
          delta,
        );
        orbitalGroup.rotation.x = THREE.MathUtils.damp(
          orbitalGroup.rotation.x,
          pointerTargetRef.current.y * 0.1 + 0.12,
          3.2,
          delta,
        );
        outerRing.rotation.z = elapsed * 0.025;
        innerRing.rotation.z = -elapsed * 0.032;

        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          pointerTargetRef.current.x * 0.35,
          2.6,
          delta,
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          pointerTargetRef.current.y * 0.22,
          2.6,
          delta,
        );
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);

      if (reducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      outerRingGeo.dispose();
      outerRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={
        maskedHalo
          ? 'pointer-events-none fixed inset-0 z-[12] opacity-65 mix-blend-screen [mask-image:radial-gradient(ellipse_44%_50%_at_50%_46%,transparent_38%,black_84%)]'
          : 'pointer-events-none fixed inset-0 z-0 opacity-80'
      }
    />
  );
}

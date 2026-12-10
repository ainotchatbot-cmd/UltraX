import { FormEvent, PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  BatteryCharging,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import {
  ABOUT_STORY_DATA,
  BRAND_ICON_IMG,
  EditionSeries,
  INTERLOCK_BANNER_DATA,
  NEBULA_MASTER_ANGLES,
  RF_SYNC_VAULT_DATA,
  SERIES_META,
  StageMode,
  UNBOXING_KIT_DATA,
  VaultMode,
  WATCH_VARIANTS,
  WatchVariant,
  WatchView,
} from './data/astraeonData';
import { ResilientImage } from './components/ResilientImage';
import { AtmosphericStage } from './components/AtmosphericStage';

const SERIES_ORDER: EditionSeries[] = ['classic', 'easter', 'sport'];
const STAGE_ORDER: StageMode[] = ['master360', 'watches', 'straps', 'unboxing', 'about'];
const HORIZON_ZONES = [
  { label: 'Monaco', tz: 'Europe/Monaco' },
  { label: 'Dubai', tz: 'Asia/Dubai' },
  { label: 'Singapore', tz: 'Asia/Singapore' },
  { label: 'Nassau', tz: 'America/Nassau' },
  { label: 'Cayman', tz: 'America/Cayman' },
];

export default function App() {
  const [stageMode, setStageMode] = useState<StageMode>('master360');
  const [masterAngleIndex, setMasterAngleIndex] = useState(0);
  const [activeVariantIndex, setActiveVariantIndex] = useState(4);
  const [activeView, setActiveView] = useState<WatchView>('front');
  const [vaultMode, setVaultMode] = useState<VaultMode>('rf');
  const [rfAuthenticated, setRfAuthenticated] = useState(false);
  const [activeZoneIndex, setActiveZoneIndex] = useState(1);
  const [liveTimeStr, setLiveTimeStr] = useState('');
  const [showReserve, setShowReserve] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastDragStepRef = useRef<number>(0);

  const activeMasterAngle = NEBULA_MASTER_ANGLES[masterAngleIndex] ?? NEBULA_MASTER_ANGLES[0];
  const activeVariant: WatchVariant = WATCH_VARIANTS[activeVariantIndex] ?? WATCH_VARIANTS[0];
  const activeSeries: EditionSeries = activeVariant.series;
  const visibleDockVariants = WATCH_VARIANTS.filter((item) => item.series === activeSeries);
  const activeZone = HORIZON_ZONES[activeZoneIndex] ?? HORIZON_ZONES[0];

  const ambientAccentHex =
    stageMode === 'master360' || stageMode === 'about'
      ? '#D944E0'
      : activeVariant.strapCoreHex;

  const prevMasterAngle = useCallback(() => {
    setMasterAngleIndex(
      (prev) => (prev - 1 + NEBULA_MASTER_ANGLES.length) % NEBULA_MASTER_ANGLES.length,
    );
  }, []);

  const nextMasterAngle = useCallback(() => {
    setMasterAngleIndex((prev) => (prev + 1) % NEBULA_MASTER_ANGLES.length);
  }, []);

  const goPrevWatch = useCallback(() => {
    setActiveVariantIndex((prev) => (prev - 1 + WATCH_VARIANTS.length) % WATCH_VARIANTS.length);
  }, []);

  const goNextWatch = useCallback(() => {
    setActiveVariantIndex((prev) => (prev + 1) % WATCH_VARIANTS.length);
  }, []);

  const toggleView = useCallback(() => {
    setActiveView((prev) => (prev === 'front' ? 'back' : 'front'));
  }, []);

  const stepStage = useCallback(
    (delta: number) => {
      const idx = STAGE_ORDER.indexOf(stageMode);
      const next = STAGE_ORDER[(idx + delta + STAGE_ORDER.length) % STAGE_ORDER.length];
      setStageMode(next);
    },
    [stageMode],
  );

  // Live clock synced to collector destination
  useEffect(() => {
    const formatZoneTime = () => {
      try {
        return new Intl.DateTimeFormat('en-GB', {
          timeZone: activeZone.tz,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
      } catch {
        return new Date().toLocaleTimeString('en-GB', { hour12: false });
      }
    };
    setLiveTimeStr(formatZoneTime());
    const id = window.setInterval(() => {
      setLiveTimeStr(formatZoneTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeZone]);

  // Preload 4K editorial assets
  useEffect(() => {
    NEBULA_MASTER_ANGLES.forEach((angle) => {
      const img = new Image();
      img.src = angle.image;
    });
    WATCH_VARIANTS.forEach((variant) => {
      const f = new Image();
      f.src = variant.frontImage;
      const b = new Image();
      b.src = variant.backImage;
    });
    const aboutImg = new Image();
    aboutImg.src = ABOUT_STORY_DATA.image;
    const rfImg = new Image();
    rfImg.src = RF_SYNC_VAULT_DATA.image;
    const kit = new Image();
    kit.src = UNBOXING_KIT_DATA.image;
  }, []);

  // Dynamic Canonical, OpenGraph URL & Schema.org Product ItemList JSON-LD
  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${window.location.pathname}`;

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.content = canonicalUrl;

    const ldData = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'ASTRAEON — Sovereign Orbital Timepieces',
      url: canonicalUrl,
      numberOfItems: WATCH_VARIANTS.length,
      itemListElement: WATCH_VARIANTS.map((variant, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          name: `ASTRAEON ${variant.name}`,
          sku: variant.reference,
          category: SERIES_META[variant.series].label,
          description: variant.missionScription,
          image: [
            new URL(variant.frontImage, origin).href,
            new URL(variant.backImage, origin).href,
          ],
          brand: {
            '@type': 'Brand',
            name: 'ASTRAEON',
          },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: String(variant.price),
            availability: 'https://schema.org/LimitedAvailability',
            url: canonicalUrl,
          },
        },
      })),
    };

    let ldScript = document.getElementById('astraeon-products-ld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'astraeon-products-ld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(ldData);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowReserve(false);
        return;
      }
      if (showReserve) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (stageMode === 'master360') prevMasterAngle();
        else if (stageMode === 'watches') goPrevWatch();
        else stepStage(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (stageMode === 'master360') nextMasterAngle();
        else if (stageMode === 'watches') goNextWatch();
        else stepStage(1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        if (stageMode === 'watches') {
          e.preventDefault();
          toggleView();
        } else if (stageMode === 'master360') {
          e.preventDefault();
          setMasterAngleIndex((prev) => (prev === 2 ? 0 : 2));
        }
      } else if (e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'BUTTON') {
          if (stageMode === 'watches') {
            e.preventDefault();
            toggleView();
          } else if (stageMode === 'master360') {
            e.preventDefault();
            nextMasterAngle();
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    showReserve,
    stageMode,
    prevMasterAngle,
    nextMasterAngle,
    goPrevWatch,
    goNextWatch,
    toggleView,
    stepStage,
  ]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (showReserve) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, textarea, [data-no-swipe="true"]')) {
      swipeStartRef.current = null;
      return;
    }
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
    lastDragStepRef.current = 0;
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (showReserve || !swipeStartRef.current || stageMode !== 'master360') return;
    const dx = e.clientX - swipeStartRef.current.x;
    const stepDelta = Math.trunc(dx / 75);
    if (stepDelta !== lastDragStepRef.current) {
      if (stepDelta > lastDragStepRef.current) {
        nextMasterAngle();
      } else {
        prevMasterAngle();
      }
      lastDragStepRef.current = stepDelta;
    }
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (showReserve || !swipeStartRef.current) {
      swipeStartRef.current = null;
      return;
    }
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    const didLiveScrub = stageMode === 'master360' && lastDragStepRef.current !== 0;
    swipeStartRef.current = null;
    lastDragStepRef.current = 0;

    if (didLiveScrub || (Math.abs(dx) < 42 && Math.abs(dy) < 42)) return;

    if (Math.abs(dx) >= Math.abs(dy)) {
      if (stageMode === 'master360') {
        if (dx < 0) nextMasterAngle();
        else prevMasterAngle();
      } else if (stageMode === 'watches') {
        if (dx < 0) goNextWatch();
        else goPrevWatch();
      } else {
        stepStage(dx < 0 ? 1 : -1);
      }
    } else if (stageMode === 'watches') {
      toggleView();
    }
  };

  const selectVariantById = (variantId: string) => {
    const idx = WATCH_VARIANTS.findIndex((item) => item.id === variantId);
    if (idx !== -1) {
      setActiveVariantIndex(idx);
      setStageMode('watches');
    }
  };

  const selectSeries = (series: EditionSeries) => {
    if (activeVariant.series === series) return;
    const idx = WATCH_VARIANTS.findIndex((item) => item.series === series);
    if (idx !== -1) {
      setActiveVariantIndex(idx);
    }
  };

  const handleTriggerProximitySync = () => {
    setRfAuthenticated(true);
    setActiveZoneIndex((prev) => (prev + 1) % HORIZON_ZONES.length);
  };

  const handleCloseReserve = () => {
    setShowReserve(false);
    setConfirmedRef(null);
    setFormError('');
  };

  const handleReserveSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!fullName.trim() || !email.trim() || !email.includes('@') || !address.trim()) {
      setFormError('Please enter your name, email address, and delivery address.');
      return;
    }
    const serial = String(activeVariant.defaultUnit).padStart(2, '0');
    setConfirmedRef(
      `ASTRAEON ${activeVariant.name} · Unit ${serial} of ${activeVariant.serialTotal}`,
    );
  };

  const unitFormatted = String(activeVariant.defaultUnit).padStart(2, '0');
  const isFullBleedVisual =
    stageMode === 'master360' || stageMode === 'watches' || stageMode === 'about';

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className="fixed inset-0 h-dvh w-screen overflow-hidden bg-[#050608] text-[#F5F6F8] flex flex-col select-none touch-none"
    >
      {/* Subtle 3D Spatial Atmosphere Framing Peripheral Edges */}
      <AtmosphericStage accentHex={ambientAccentHex} maskedHalo={isFullBleedVisual} />

      {/* CONCEPT-STORE THREE-ZONE TOP BAR */}
      <header className="relative z-30 shrink-0 bg-gradient-to-b from-[#050608]/95 via-[#050608]/85 to-transparent">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-2 sm:py-0 sm:h-16 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-4 gap-y-1.5 sm:gap-8">
          <button
            type="button"
            onClick={() => setStageMode('master360')}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer group order-1"
          >
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden border border-white/15 inline-flex items-center justify-center shrink-0">
              <ResilientImage
                src={BRAND_ICON_IMG}
                alt="ASTRAEON emblem"
                title="ASTRAEON"
                className="w-full h-full object-cover"
              />
            </span>
            <span className="font-display text-xs sm:text-sm md:text-base font-semibold tracking-[0.26em] sm:tracking-[0.38em] uppercase text-[#F5F6F8] group-hover:text-[#D6C2A3] transition-colors">
              ASTRAEON
            </span>
          </button>

          <nav
            aria-label="Concept store navigation"
            className="w-full sm:w-auto order-3 sm:order-2 flex items-center justify-between sm:justify-center gap-2 sm:gap-7 text-[10px] sm:text-xs font-medium tracking-[0.14em] sm:tracking-[0.16em] uppercase"
          >
            {(
              [
                ['master360', 'Nebula'],
                ['watches', 'Collections'],
                ['straps', 'Straps'],
                ['unboxing', 'Vault'],
                ['about', 'About'],
              ] as [StageMode, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setStageMode(key)}
                className={`py-1 sm:py-1.5 border-b transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  stageMode === key
                    ? 'text-[#F5F6F8] border-[#D6C2A3]'
                    : 'text-[#7F8694] border-transparent hover:text-[#F5F6F8]'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setShowReserve(true)}
            className="btn-raised-primary order-2 sm:order-3 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-md text-[10px] sm:text-xs font-semibold tracking-[0.16em] uppercase cursor-pointer tabular-nums whitespace-nowrap shrink-0"
          >
            Reserve
          </button>
        </div>
      </header>

      {/* MAIN ZERO-SCROLL CONCEPT STORE GALLERY */}
      <main className="relative z-10 flex-1 min-h-0 w-full overflow-hidden">
        {/* STAGE 0: FULL-BLEED PURPLE NEBULA 360° MASTER */}
        {stageMode === 'master360' && (
          <div className="relative h-full w-full overflow-hidden cursor-grab active:cursor-grabbing">
            {NEBULA_MASTER_ANGLES.map((angle, idx) => {
              const isActive = idx === masterAngleIndex;
              return (
                <div
                  key={angle.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? 'opacity-100 scale-100 z-10'
                      : 'opacity-0 scale-[1.018] z-0 pointer-events-none'
                  }`}
                >
                  <ResilientImage
                    src={angle.image}
                    alt={angle.alt}
                    title={angle.seoTitle}
                    label={angle.headline}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              );
            })}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#050608]/88 via-[#050608]/25 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#050608]/95 via-transparent to-[#050608]/35"
            />

            <button
              type="button"
              onClick={prevMasterAngle}
              aria-label="Previous angle"
              className="btn-raised hidden sm:inline-flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full text-[#F5F6F8] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextMasterAngle}
              aria-label="Next angle"
              className="btn-raised hidden sm:inline-flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full text-[#F5F6F8] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="relative z-20 h-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 pb-5 sm:pb-8 flex flex-col justify-end pointer-events-none">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-8">
                <div className="max-w-lg space-y-1.5 sm:space-y-2.5">
                  <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.26em] uppercase text-[#D6C2A3]">
                    {activeMasterAngle.kicker}
                  </p>
                  <div className="flex items-baseline gap-3">
                    <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.1em] uppercase text-[#F5F6F8] text-balance">
                      {activeMasterAngle.headline}
                    </h1>
                    <span className="text-xs sm:text-base font-medium tabular-nums text-[#D6C2A3]">
                      $9,650
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#B8BEC9] leading-relaxed">
                    {activeMasterAngle.emotionCopy}
                  </p>
                </div>

                <div className="pointer-events-auto dock-raised inline-flex items-center gap-1.5 p-1.5 rounded-lg self-start md:self-auto shrink-0">
                  {NEBULA_MASTER_ANGLES.map((angle, idx) => {
                    const selected = idx === masterAngleIndex;
                    return (
                      <button
                        key={angle.id}
                        type="button"
                        onClick={() => setMasterAngleIndex(idx)}
                        aria-pressed={selected}
                        className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-[10px] sm:text-[11px] font-display tracking-[0.14em] uppercase cursor-pointer whitespace-nowrap shrink-0 ${
                          selected
                            ? 'btn-raised-primary font-semibold'
                            : 'text-[#A0A7B4] hover:text-[#F5F6F8]'
                        }`}
                      >
                        {angle.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 1: FULL-BLEED 12 EDITIONS GALLERY */}
        {stageMode === 'watches' && (
          <div className="relative h-full w-full overflow-hidden">
            {WATCH_VARIANTS.map((variant, idx) => {
              const isVariantActive = idx === activeVariantIndex;
              const isFrontActive = isVariantActive && activeView === 'front';
              const isBackActive = isVariantActive && activeView === 'back';

              return (
                <div key={variant.id} className="contents">
                  <div
                    aria-hidden={!isFrontActive}
                    className={`absolute inset-0 transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isFrontActive
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-[1.018] z-0 pointer-events-none'
                    }`}
                  >
                    <ResilientImage
                      src={variant.frontImage}
                      alt={variant.frontAlt}
                      title={variant.seoTitle}
                      label={`${variant.name} Front`}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  <div
                    aria-hidden={!isBackActive}
                    className={`absolute inset-0 transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isBackActive
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-[1.018] z-0 pointer-events-none'
                    }`}
                  >
                    <ResilientImage
                      src={variant.backImage}
                      alt={variant.backAlt}
                      title={`${variant.seoTitle} Caseback`}
                      label={`${variant.name} Back`}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              );
            })}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#050608]/88 via-[#050608]/25 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#050608]/95 via-transparent to-[#050608]/35"
            />

            <button
              type="button"
              onClick={goPrevWatch}
              aria-label="Previous edition"
              className="btn-raised hidden sm:inline-flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full text-[#F5F6F8] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNextWatch}
              aria-label="Next edition"
              className="btn-raised hidden sm:inline-flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full text-[#F5F6F8] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="relative z-20 h-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 pb-4 sm:pb-6 flex flex-col justify-end gap-4 pointer-events-none">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-lg space-y-1.5 sm:space-y-2">
                  <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.24em] uppercase text-[#D6C2A3]">
                    {activeVariant.missionTag} · Unit {unitFormatted} of {activeVariant.serialTotal}
                  </p>
                  <div className="flex items-baseline gap-3">
                    <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.12em] uppercase text-[#F5F6F8]">
                      {activeVariant.name}
                    </h1>
                    <span className="text-xs sm:text-base font-medium tabular-nums text-[#D6C2A3]">
                      ${activeVariant.price.toLocaleString()}
                    </span>
                  </div>
                  <p className="hidden sm:block text-xs sm:text-sm text-[#B8BEC9] leading-relaxed">
                    {activeVariant.missionScription}
                  </p>
                </div>

                <div className="pointer-events-auto dock-raised inline-flex items-center gap-1 p-1 rounded-lg self-start md:self-auto">
                  <button
                    type="button"
                    onClick={() => setActiveView('front')}
                    aria-pressed={activeView === 'front'}
                    className={`px-3.5 py-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase rounded-md cursor-pointer whitespace-nowrap ${
                      activeView === 'front'
                        ? 'btn-raised-primary font-semibold'
                        : 'text-[#9BA1AE] hover:text-[#F5F6F8]'
                    }`}
                  >
                    Front
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('back')}
                    aria-pressed={activeView === 'back'}
                    className={`px-3.5 py-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase rounded-md cursor-pointer whitespace-nowrap ${
                      activeView === 'back'
                        ? 'btn-raised-primary font-semibold'
                        : 'text-[#9BA1AE] hover:text-[#F5F6F8]'
                    }`}
                  >
                    Caseback
                  </button>
                </div>
              </div>

              <div className="pointer-events-auto dock-raised rounded-lg px-2.5 sm:px-3.5 py-2 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2 md:gap-4">
                <div
                  role="tablist"
                  aria-label="Edition collections"
                  className="flex items-center justify-center md:justify-start gap-1.5 shrink-0"
                >
                  {SERIES_ORDER.map((seriesKey) => {
                    const meta = SERIES_META[seriesKey];
                    const isSeriesActive = activeSeries === seriesKey;
                    return (
                      <button
                        key={seriesKey}
                        type="button"
                        role="tab"
                        aria-selected={isSeriesActive}
                        onClick={() => selectSeries(seriesKey)}
                        className={`px-2.5 sm:px-3 py-1.5 rounded-md text-[10px] sm:text-[11px] font-display tracking-[0.14em] uppercase cursor-pointer whitespace-nowrap shrink-0 ${
                          isSeriesActive
                            ? 'btn-raised-active text-[#D6C2A3]'
                            : 'text-[#8A919F] hover:text-[#F5F6F8]'
                        }`}
                      >
                        {meta.shortLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="hidden md:block w-px h-5 bg-white/[0.08] shrink-0" />

                <div
                  data-no-swipe="true"
                  className="flex items-center justify-start md:justify-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar touch-pan-x flex-1"
                >
                  {visibleDockVariants.map((variant) => {
                    const selected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => selectVariantById(variant.id)}
                        aria-pressed={selected}
                        className={`flex items-center gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-md text-[10px] sm:text-[11px] font-display tracking-[0.12em] uppercase cursor-pointer whitespace-nowrap shrink-0 ${
                          selected
                            ? 'btn-raised-active text-[#F5F6F8]'
                            : 'btn-raised text-[#949BA8] hover:text-[#F5F6F8]'
                        }`}
                      >
                        <span
                          className={`w-3 h-3 rounded-[3px] border border-white/30 flex items-center justify-center shrink-0 ${variant.swatchClass}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${variant.accentDotClass}`} />
                        </span>
                        <span>{variant.name}</span>
                      </button>
                    );
                  })}
                </div>

                <span className="hidden xl:inline text-[11px] font-display tracking-[0.2em] uppercase text-[#8A919F] tabular-nums shrink-0 pl-2">
                  {String(activeVariantIndex + 1).padStart(2, '0')} / {WATCH_VARIANTS.length}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: FLUSH CLASP & FINE CHEVRON BANDS */}
        {stageMode === 'straps' && (
          <div className="h-full w-full max-w-[1600px] mx-auto px-3 sm:px-8 lg:px-12 py-2 sm:py-5 [@media(max-height:520px)]:py-2 flex flex-col justify-between gap-2 sm:gap-4">
            <div className="flex-1 min-h-0 grid grid-cols-1 landscape:grid-cols-12 lg:grid-cols-12 items-stretch gap-2.5 sm:gap-5 lg:gap-8">
              <div className="landscape:col-span-4 lg:col-span-5 relative h-24 sm:h-40 landscape:h-full lg:h-full rounded-lg overflow-hidden border border-white/[0.08] bg-[#07090D] shrink-0">
                <ResilientImage
                  src={INTERLOCK_BANNER_DATA.image}
                  alt={INTERLOCK_BANNER_DATA.alt}
                  title={INTERLOCK_BANNER_DATA.title}
                  label={INTERLOCK_BANNER_DATA.headline}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050608]/95 via-[#050608]/40 to-transparent flex flex-col justify-end p-3 sm:p-6 [@media(max-height:520px)]:p-3">
                  <p className="text-[9px] sm:text-[11px] tracking-[0.22em] uppercase text-[#D6C2A3]">
                    {INTERLOCK_BANNER_DATA.subhead}
                  </p>
                  <h1 className="font-display text-base sm:text-3xl [@media(max-height:520px)]:text-lg font-semibold tracking-[0.1em] uppercase text-[#F5F6F8] mt-0.5 sm:mt-1">
                    {INTERLOCK_BANNER_DATA.headline}
                  </h1>
                  <p className="hidden md:block [@media(max-height:520px)]:hidden text-xs sm:text-sm text-[#B8BEC9] leading-relaxed mt-1.5 max-w-md">
                    {INTERLOCK_BANNER_DATA.description}
                  </p>
                </div>
              </div>

              <div className="landscape:col-span-8 lg:col-span-7 flex-1 min-h-0 flex flex-col justify-center">
                <div className="grid grid-cols-3 [@media(orientation:landscape)_and_(max-height:520px)]:grid-cols-4 gap-1.5 sm:gap-2.5 lg:gap-3 [@media(max-height:520px)]:gap-1.5">
                  {WATCH_VARIANTS.map((variant) => {
                    const selected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => selectVariantById(variant.id)}
                        className={`text-left p-2 sm:p-3 lg:p-3.5 [@media(max-height:520px)]:p-1.5 rounded-lg flex flex-col justify-between gap-1.5 sm:gap-2 [@media(max-height:520px)]:gap-1 cursor-pointer ${
                          selected ? 'btn-raised-active' : 'btn-raised'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 text-[8px] sm:text-[10px] tracking-[0.12em] uppercase">
                          <span className="text-[#8E95A2] truncate">
                            {SERIES_META[variant.series].shortLabel}
                          </span>
                          <span className="text-[#D6C2A3] truncate">
                            {variant.grooveColorLabel}
                          </span>
                        </div>

                        <div className="relative h-5 sm:h-7 lg:h-8 [@media(max-height:520px)]:h-4 w-full rounded-[4px] overflow-hidden border border-white/15 flex items-center bg-[#06070A]">
                          <div
                            className="relative flex-1 h-full flex items-center justify-evenly px-1 sm:px-2.5 overflow-hidden"
                            style={{ backgroundColor: variant.strapOuterHex }}
                          >
                            {[0, 1, 2, 3, 4].map((slot) => (
                              <span
                                key={slot}
                                className="h-2.5 sm:h-4 [@media(max-height:520px)]:h-2 w-1 sm:w-1.5 -skew-x-24 rounded-[1px] border border-black/30"
                                style={{ backgroundColor: variant.strapCoreHex }}
                              />
                            ))}
                          </div>
                          <div className="w-4 sm:w-7 lg:w-8 h-full bg-gradient-to-b from-[#AEB5C2] via-[#7A818E] to-[#525763] border-l border-black/45 shrink-0" />
                        </div>

                        <div className="min-w-0">
                          <div className="font-display text-[9px] sm:text-xs [@media(max-height:520px)]:text-[10px] font-semibold tracking-[0.1em] uppercase text-[#F5F6F8] truncate">
                            {variant.name}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 3: FLIGHT VAULT & OWNERSHIP KEY EXPERIENCE */}
        {stageMode === 'unboxing' && (
          <div className="h-full w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-2 sm:py-5 [@media(max-height:520px)]:py-2 flex flex-col justify-center">
            <div className="flex-1 min-h-0 max-h-full grid grid-cols-1 landscape:grid-cols-12 lg:grid-cols-12 items-center gap-3 sm:gap-6 lg:gap-10">
              <div className="landscape:col-span-5 lg:col-span-7 relative h-36 sm:h-52 landscape:h-full lg:h-full max-h-[34dvh] landscape:max-h-[76dvh] lg:max-h-[72dvh] rounded-lg overflow-hidden border border-white/[0.08] bg-[#050608]">
                <ResilientImage
                  src={vaultMode === 'rf' ? RF_SYNC_VAULT_DATA.image : UNBOXING_KIT_DATA.image}
                  alt={vaultMode === 'rf' ? RF_SYNC_VAULT_DATA.alt : UNBOXING_KIT_DATA.alt}
                  title={vaultMode === 'rf' ? RF_SYNC_VAULT_DATA.title : UNBOXING_KIT_DATA.headline}
                  label={vaultMode === 'rf' ? RF_SYNC_VAULT_DATA.headline : UNBOXING_KIT_DATA.headline}
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050608]/80 via-transparent to-transparent"
                />
              </div>

              <div className="landscape:col-span-7 lg:col-span-5 space-y-2.5 sm:space-y-4 [@media(max-height:520px)]:space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[9px] sm:text-[11px] tracking-[0.22em] uppercase text-[#D6C2A3]">
                      {vaultMode === 'rf' ? RF_SYNC_VAULT_DATA.subhead : UNBOXING_KIT_DATA.subhead}
                    </p>
                    <h1 className="font-display text-lg sm:text-3xl [@media(max-height:520px)]:text-lg font-semibold tracking-[0.1em] uppercase text-[#F5F6F8] mt-0.5 sm:mt-1">
                      {vaultMode === 'rf' ? RF_SYNC_VAULT_DATA.headline : UNBOXING_KIT_DATA.headline}
                    </h1>
                  </div>

                  <div className="dock-raised inline-flex items-center gap-1 p-1 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setVaultMode('rf')}
                      className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md text-[9px] sm:text-[10px] font-display tracking-[0.12em] uppercase cursor-pointer whitespace-nowrap ${
                        vaultMode === 'rf'
                          ? 'btn-raised-primary font-semibold'
                          : 'text-[#9BA1AE] hover:text-[#F5F6F8]'
                      }`}
                    >
                      Ownership Key
                    </button>
                    <button
                      type="button"
                      onClick={() => setVaultMode('box')}
                      className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md text-[9px] sm:text-[10px] font-display tracking-[0.12em] uppercase cursor-pointer whitespace-nowrap ${
                        vaultMode === 'box'
                          ? 'btn-raised-primary font-semibold'
                          : 'text-[#9BA1AE] hover:text-[#F5F6F8]'
                      }`}
                    >
                      Flight Box
                    </button>
                  </div>
                </div>

                {vaultMode === 'rf' ? (
                  <div className="space-y-2.5 sm:space-y-3 [@media(max-height:520px)]:space-y-2 border-t border-white/[0.08] pt-2 sm:pt-3">
                    <p className="text-[11px] sm:text-sm [@media(max-height:520px)]:text-xs text-[#B8BEC9] leading-snug sm:leading-relaxed">
                      {RF_SYNC_VAULT_DATA.description}
                    </p>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="dock-raised rounded-lg p-2 sm:p-3 [@media(max-height:520px)]:p-1.5 space-y-0.5 sm:space-y-1">
                        <div className="flex items-center gap-1 text-[9px] sm:text-[10px] tracking-[0.12em] uppercase text-[#D6C2A3]">
                          <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                          <span className="truncate">{activeZone.label}</span>
                        </div>
                        <p className="font-display text-[11px] sm:text-sm font-semibold tabular-nums text-[#F5F6F8]">
                          {liveTimeStr}
                        </p>
                      </div>

                      <div className="dock-raised rounded-lg p-2 sm:p-3 [@media(max-height:520px)]:p-1.5 space-y-0.5 sm:space-y-1">
                        <div className="flex items-center gap-1 text-[9px] sm:text-[10px] tracking-[0.12em] uppercase text-[#D6C2A3]">
                          <BatteryCharging className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                          <span>Power</span>
                        </div>
                        <p className="font-display text-[11px] sm:text-sm font-semibold text-[#F5F6F8]">
                          {rfAuthenticated ? 'Charging' : 'Ready'}
                        </p>
                      </div>

                      <div className="dock-raised rounded-lg p-2 sm:p-3 [@media(max-height:520px)]:p-1.5 space-y-0.5 sm:space-y-1">
                        <div className="flex items-center gap-1 text-[9px] sm:text-[10px] tracking-[0.12em] uppercase text-[#D6C2A3]">
                          <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                          <span>Edition</span>
                        </div>
                        <p className="font-display text-[11px] sm:text-sm font-semibold tabular-nums text-[#F5F6F8]">
                          {unitFormatted} of {activeVariant.serialTotal}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={handleTriggerProximitySync}
                        className="btn-raised-primary px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-md text-[10px] sm:text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
                      >
                        <Smartphone className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {rfAuthenticated
                            ? `Authenticated · ${activeVariant.name} ${unitFormatted} of ${activeVariant.serialTotal}`
                            : 'Tap Near Phone · Sync & Authenticate'}
                        </span>
                      </button>

                      {rfAuthenticated && (
                        <span className="text-[10px] sm:text-[11px] text-[#D6C2A3] tracking-[0.1em] uppercase">
                          Time Synchronized · Charging Active
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 [@media(orientation:landscape)_and_(max-height:520px)]:grid-cols-2 gap-2 sm:gap-2.5 [@media(max-height:460px)]:gap-1.5 border-t border-white/[0.08] pt-2 sm:pt-3 [@media(max-height:460px)]:pt-1.5">
                    {UNBOXING_KIT_DATA.addons.map((addon) => (
                      <div key={addon.index} className="space-y-0.5 [@media(max-height:460px)]:space-y-0">
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] text-[#D6C2A3]">
                            {addon.index}
                          </span>
                          <h2 className="font-display text-[11px] sm:text-sm [@media(max-height:460px)]:text-[11px] font-medium tracking-wide text-[#F5F6F8] uppercase">
                            {addon.title}
                          </h2>
                        </div>
                        <p className="text-[10px] sm:text-xs [@media(max-height:460px)]:text-[9.5px] [@media(max-height:460px)]:leading-tight text-[#A5ACBA] leading-snug pl-5 sm:pl-6">
                          {addon.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STAGE 4: ABOUT & MAISON STORY (ZURICH · DUBAI · HOUSTON) */}
        {stageMode === 'about' && (
          <div className="relative h-full w-full overflow-hidden">
            <div className="absolute inset-0 z-10">
              <ResilientImage
                src={ABOUT_STORY_DATA.image}
                alt={ABOUT_STORY_DATA.alt}
                title={ABOUT_STORY_DATA.title}
                label={ABOUT_STORY_DATA.headline}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#050608]/92 via-[#050608]/45 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#050608]/95 via-transparent to-[#050608]/35"
            />

            <div className="relative z-20 h-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 pb-5 sm:pb-8 flex flex-col justify-end pointer-events-none">
              <div className="max-w-xl space-y-2.5 sm:space-y-3.5">
                <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.26em] uppercase text-[#D6C2A3]">
                  {ABOUT_STORY_DATA.kicker}
                </p>
                <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.1em] uppercase text-[#F5F6F8] text-balance">
                  {ABOUT_STORY_DATA.headline}
                </h1>
                <p className="text-xs sm:text-sm text-[#D1D5DF] leading-relaxed">
                  {ABOUT_STORY_DATA.story}
                </p>

                <div className="pt-2.5 border-t border-white/[0.12] grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-5">
                  {ABOUT_STORY_DATA.pillars.map((pillar) => (
                    <div key={pillar.label} className="space-y-0.5">
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#D6C2A3]">
                        {pillar.label}
                      </p>
                      <p className="text-xs text-[#F5F6F8] leading-snug">{pillar.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* PRIVATE ALLOCATION DIALOG */}
      {showReserve && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
          role="dialog"
          aria-modal="true"
          aria-label="Reserve ASTRAEON Edition"
          onClick={handleCloseReserve}
        >
          <div
            className="w-full max-w-lg dock-raised rounded-xl p-5 sm:p-6 space-y-4 shadow-2xl max-h-[92dvh] overflow-y-auto touch-pan-y"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-3.5">
              <div>
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#CBB799]">
                  {activeVariant.missionTag} · Unit {unitFormatted} of {activeVariant.serialTotal}
                </p>
                <h2 className="font-display text-xl font-semibold tracking-[0.14em] text-[#F5F6F8] uppercase mt-1">
                  ASTRAEON {activeVariant.name}
                </h2>
                <p className="text-sm font-medium tabular-nums text-[#D6C2A3] mt-1">
                  ${activeVariant.price.toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCloseReserve}
                aria-label="Close reservation dialog"
                className="btn-raised w-9 h-9 inline-flex items-center justify-center text-[#A5ACBA] hover:text-[#F5F6F8] rounded-md cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {confirmedRef ? (
              <div className="space-y-4 py-2">
                <div className="flex items-center gap-2.5 text-[#D6C2A3]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span className="font-display text-sm font-semibold tracking-[0.14em] uppercase">
                    Private Allocation Authenticated
                  </span>
                </div>
                <p className="text-sm text-[#9CA3B0]">{confirmedRef}</p>
                <button
                  type="button"
                  onClick={() => {
                    handleCloseReserve();
                    setFullName('');
                    setEmail('');
                    setAddress('');
                  }}
                  className="btn-raised-primary w-full py-3 font-display text-xs font-semibold tracking-[0.18em] uppercase rounded-md cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleReserveSubmit} className="space-y-3.5">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {WATCH_VARIANTS.map((variant) => {
                    const selected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => selectVariantById(variant.id)}
                        className={`py-2 px-2.5 font-display text-[10px] font-medium tracking-[0.1em] uppercase rounded-md cursor-pointer flex items-center gap-2 ${
                          selected
                            ? 'btn-raised-active text-[#F5F6F8] font-semibold'
                            : 'btn-raised text-[#8E95A2] hover:text-[#F5F6F8]'
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-xs border border-white/30 shrink-0 ${variant.swatchClass}`}
                        />
                        <span className="truncate">{variant.name}</span>
                      </button>
                    );
                  })}
                </div>

                <input
                  aria-label="Full Name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#050608] border border-white/[0.12] rounded-md text-[#F5F6F8] placeholder:text-[#636975] focus:outline-none focus:border-[#D6C2A3]"
                />
                <input
                  aria-label="Email Address"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#050608] border border-white/[0.12] rounded-md text-[#F5F6F8] placeholder:text-[#636975] focus:outline-none focus:border-[#D6C2A3]"
                />
                <input
                  aria-label="Delivery Address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Delivery Address"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#050608] border border-white/[0.12] rounded-md text-[#F5F6F8] placeholder:text-[#636975] focus:outline-none focus:border-[#D6C2A3]"
                />

                {formError && <p className="text-xs text-red-400">{formError}</p>}

                <button
                  type="submit"
                  className="btn-raised-primary w-full py-3.5 font-display text-xs font-semibold tracking-[0.18em] uppercase rounded-md cursor-pointer tabular-nums"
                >
                  Confirm {activeVariant.name} · ${activeVariant.price.toLocaleString()}
                </button>

                <div className="flex items-center gap-2 text-xs text-[#8E95A2]">
                  <ShieldCheck className="w-4 h-4 text-[#CBB799] shrink-0" />
                  <span>Zurich Atelier · Dubai Distribution · Global Private Delivery.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* SEMANTIC CRAWLER INDEX FOR ALL GALLERY VIEWS & STORY */}
      <section className="sr-only" aria-label="ASTRAEON Complete Collection">
        <h2>ASTRAEON Sovereign Collection</h2>
        {NEBULA_MASTER_ANGLES.map((angle) => (
          <article key={`seo-nebula-${angle.id}`}>
            <h3>{angle.seoTitle}</h3>
            <p>{angle.emotionCopy}</p>
            <img src={angle.image} alt={angle.alt} title={angle.seoTitle} />
          </article>
        ))}
        {WATCH_VARIANTS.map((variant) => (
          <article
            key={`seo-${variant.id}`}
            itemScope
            itemType="https://schema.org/Product"
          >
            <h3 itemProp="name">ASTRAEON {variant.name}</h3>
            <p itemProp="sku">{variant.reference}</p>
            <p itemProp="description">{variant.missionScription}</p>
            <img
              src={variant.frontImage}
              alt={variant.frontAlt}
              title={variant.seoTitle}
              itemProp="image"
            />
            <img
              src={variant.backImage}
              alt={variant.backAlt}
              title={`${variant.seoTitle} Caseback`}
              itemProp="image"
            />
          </article>
        ))}
        <article>
          <h3>{ABOUT_STORY_DATA.title}</h3>
          <p>{ABOUT_STORY_DATA.story}</p>
          <img
            src={ABOUT_STORY_DATA.image}
            alt={ABOUT_STORY_DATA.alt}
            title={ABOUT_STORY_DATA.title}
          />
        </article>
        <article>
          <h3>{INTERLOCK_BANNER_DATA.headline}</h3>
          <p>{INTERLOCK_BANNER_DATA.description}</p>
          <img
            src={INTERLOCK_BANNER_DATA.image}
            alt={INTERLOCK_BANNER_DATA.alt}
            title={INTERLOCK_BANNER_DATA.title}
          />
        </article>
        <article>
          <h3>{RF_SYNC_VAULT_DATA.headline}</h3>
          <p>{RF_SYNC_VAULT_DATA.description}</p>
          <img
            src={RF_SYNC_VAULT_DATA.image}
            alt={RF_SYNC_VAULT_DATA.alt}
            title={RF_SYNC_VAULT_DATA.title}
          />
        </article>
        <article>
          <h3>{UNBOXING_KIT_DATA.headline}</h3>
          <img
            src={UNBOXING_KIT_DATA.image}
            alt={UNBOXING_KIT_DATA.alt}
            title={UNBOXING_KIT_DATA.headline}
          />
        </article>
      </section>
    </div>
  );
}

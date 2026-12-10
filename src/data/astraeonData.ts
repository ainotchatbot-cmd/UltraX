import perigeeFrontImg from '../assets/images/perigee_v2_1796938753464.jpg';
import perigeeBackImg from '../assets/images/perigee_v2_back_1796940040954.jpg';

import apogeeClassicFrontImg from '../assets/images/apogee_v2_1796938752025.jpg';
import apogeeClassicBackImg from '../assets/images/apogee_v2_back_1796940041510.jpg';

import aphelionClassicFrontImg from '../assets/images/aphelion_v2_1796938753253.jpg';
import aphelionClassicBackImg from '../assets/images/aphelion_v2_back_v3.jpg';

import perihelionFrontImg from '../assets/images/perihelion_v2_1796938756010.jpg';
import perihelionBackImg from '../assets/images/perihelion_v2_back_1796940046980.jpg';

import nebulaFrontImg from '../assets/images/nebula_v2_front_clean_1796937261846.jpg';
import nebulaFlankImg from '../assets/images/nebula_v2_flank_1796937241488.jpg';
import nebulaBackImg from '../assets/images/nebula_v2_back_engraved_v3.jpg';
import nebulaBuckleImg from '../assets/images/nebula_v2_buckle_1796937242530.jpg';

import pearlMintFrontImg from '../assets/images/pearl_mint_v3_front.jpg';
import pearlMintBackImg from '../assets/images/pearl_mint_v2_back_v3.jpg';

import telemetryFrontImg from '../assets/images/telemetry_v2_1796938092790.jpg';
import telemetryBackImg from '../assets/images/telemetry_v4_back.jpg';

import solarFlareFrontImg from '../assets/images/solar_flare_v2_1796938755995.jpg';
import solarFlareBackImg from '../assets/images/solar_flare_v2_back_v3.jpg';

import fairwaySkyFrontImg from '../assets/images/fairway_sky_v2_1796938091089.jpg';
import fairwaySkyBackImg from '../assets/images/fairway_sky_v2_back_v3.jpg';

import duneTrooperFrontImg from '../assets/images/dune_trooper_v2_1796938090452.jpg';
import duneTrooperBackImg from '../assets/images/dune_trooper_v2_back_1796940042465.jpg';

import haloDropFrontImg from '../assets/images/halo_drop_v3_front.jpg';
import haloDropBackImg from '../assets/images/halo_drop_v3_back.jpg';

import crimsonMachFrontImg from '../assets/images/crimson_mach_v2_1796938090693.jpg';
import crimsonMachBackImg from '../assets/images/crimson_mach_v2_back_1796940044895.jpg';

import aboutDubaiMarinaImg from '../assets/images/about_dubai_marina_starship_1796940040693.jpg';
import rfIphoneVaultSyncImg from '../assets/images/rf_iphone_vault_sync_1796938094372.jpg';
import brandIconImg from '../assets/images/astraeon_brand_icon_badge_1796934404775.jpg';
import unboxingAppleKitImg from '../assets/images/astraeon_unboxing_apple_kit_1796932940561.jpg';

export type WatchView = 'front' | 'back';
export type EditionSeries = 'classic' | 'easter' | 'sport';
export type StageMode = 'master360' | 'watches' | 'straps' | 'unboxing' | 'about';
export type VaultMode = 'rf' | 'box';

export const BRAND_ICON_IMG = brandIconImg;

export interface MasterAngleSpec {
  id: string;
  angleDeg: string;
  shortLabel: string;
  kicker: string;
  headline: string;
  emotionCopy: string;
  image: string;
  alt: string;
  seoTitle: string;
}

export const NEBULA_MASTER_ANGLES: MasterAngleSpec[] = [
  {
    id: '000',
    angleDeg: '0°',
    shortLabel: 'Front',
    kicker: 'Emirates Hills · After Midnight',
    headline: 'Night Command',
    emotionCopy:
      'From evening G-Class runs across quiet dunes to harbor dawns above Monaco, an unmistakable white north horizon leads every hour.',
    image: nebulaFrontImg,
    alt: 'ASTRAEON Purple Nebula timepiece front view with white north marker, pink hands, and fine chevron dual-tone strap revealing violet-pink underneath',
    seoTitle: 'ASTRAEON NEBULA — Night Command Front View',
  },
  {
    id: '090',
    angleDeg: '90°',
    shortLabel: 'Profile',
    kicker: 'Open Air · Pure Velocity',
    headline: 'Quiet Horizon',
    emotionCopy:
      'Sculpted metal meets soft violet light—weightless poise made for open water, long desert skies, and unhurried days with family.',
    image: nebulaFlankImg,
    alt: 'ASTRAEON Purple Nebula side profile showing violet side channels, circular helium valve, and fine chevron elastomer strap cutouts',
    seoTitle: 'ASTRAEON NEBULA — Side Profile & Chevron Strap',
  },
  {
    id: '180',
    angleDeg: '180°',
    shortLabel: 'Caseback',
    kicker: 'Dubai Islands · Brushed Gold',
    headline: 'Sovereign Gold',
    emotionCopy:
      'Palm Jumeirah and The World sculpted in warm gold over obsidian night, balanced over twin wheels for Singapore, Dubai, Bahamas, and Cayman.',
    image: nebulaBackImg,
    alt: 'ASTRAEON Nebula engraved exhibition caseback featuring twin exposed balance wheels, brushed gold Dubai Palm Jumeirah and The World weights, and violet-pink chevron straps',
    seoTitle: 'ASTRAEON NEBULA — Dubai Islands Gold Rotor Caseback',
  },
  {
    id: '270',
    angleDeg: '270°',
    shortLabel: 'Clasp',
    kicker: 'Flush Silhouette',
    headline: 'Effortless Lock',
    emotionCopy:
      'A whisper-thin brushed clasp gliding cleanly into soft textured bands—silent confidence made for those who own their calendar.',
    image: nebulaBuckleImg,
    alt: 'ASTRAEON Purple Nebula low-profile brushed clasp fastened cleanly to fine chevron cutout band glowing violet-pink inside',
    seoTitle: 'ASTRAEON NEBULA — Flush Clasp & Chevron Band',
  },
];

export const SERIES_META: Record<
  EditionSeries,
  { id: EditionSeries; label: string; shortLabel: string; count: number }
> = {
  classic: { id: 'classic', label: 'Classic', shortLabel: 'Classic', count: 4 },
  easter: { id: 'easter', label: 'Sportive', shortLabel: 'Sportive', count: 4 },
  sport: { id: 'sport', label: 'Aero Sport', shortLabel: 'Sport', count: 4 },
};

export interface WatchVariant {
  id: string;
  series: EditionSeries;
  name: string;
  reference: string;
  serialTotal: number;
  defaultUnit: number;
  missionTag: string;
  missionScription: string;
  strapName: string;
  strapOuterHex: string;
  strapCoreHex: string;
  grooveColorLabel: string;
  buckleFinish: string;
  price: number;
  swatchClass: string;
  accentDotClass: string;
  frontImage: string;
  frontAlt: string;
  backImage: string;
  backAlt: string;
  seoTitle: string;
}

export const WATCH_VARIANTS: WatchVariant[] = [
  // 4 CLASSIC EDITIONS
  {
    id: 'perigee',
    series: 'classic',
    name: 'PERIGEE',
    reference: 'AST-01',
    serialTotal: 50,
    defaultUnit: 1,
    missionTag: 'Monaco · Late Harbor',
    missionScription:
      'Deep obsidian calm crafted for late yacht arrivals, open throttle, and unhurried coastal mornings.',
    strapName: 'Obsidian · Ice-Blue',
    strapOuterHex: '#181A1F',
    strapCoreHex: '#28C8DE',
    grooveColorLabel: 'Ice-Blue',
    buckleFinish: 'Obsidian Clasp',
    price: 9450,
    swatchClass: 'bg-gradient-to-br from-[#272A32] to-[#0B0C10]',
    accentDotClass: 'bg-[#28C8DE]',
    frontImage: perigeeFrontImg,
    frontAlt:
      'ASTRAEON Perigee watch in matte obsidian with ice-blue markers, crimson north bar, ice-blue crown and helium valve, and obsidian-ice-blue strap',
    backImage: perigeeBackImg,
    backAlt:
      'ASTRAEON Perigee engraved caseback in matte obsidian black with ice-blue crown, helium valve, obsidian-ice-blue strap, and brushed gold Dubai Islands weights',
    seoTitle: 'ASTRAEON PERIGEE — Obsidian & Ice-Blue',
  },
  {
    id: 'apogee',
    series: 'classic',
    name: 'APOGEE',
    reference: 'AST-02',
    serialTotal: 50,
    defaultUnit: 4,
    missionTag: 'Bahamas · Clear Waters',
    missionScription:
      'Sunlit ceramic white poised for oceanfront residences, salt breeze, and serene weekends at anchor.',
    strapName: 'Lunar White · Cobalt',
    strapOuterHex: '#EDEFF2',
    strapCoreHex: '#255BE3',
    grooveColorLabel: 'Cobalt',
    buckleFinish: 'Satin Clasp',
    price: 9650,
    swatchClass: 'bg-gradient-to-br from-[#F3F5F8] to-[#BDC5D1]',
    accentDotClass: 'bg-[#255BE3]',
    frontImage: apogeeClassicFrontImg,
    frontAlt:
      'ASTRAEON Apogee ceramic white watch with frosted indices, cobalt north bar, cobalt crown and helium valve, and white-cobalt strap',
    backImage: apogeeClassicBackImg,
    backAlt:
      'ASTRAEON Apogee engraved caseback in ceramic white with cobalt crown, helium valve, white-cobalt strap, and brushed gold Dubai Islands weights',
    seoTitle: 'ASTRAEON APOGEE — Lunar White & Cobalt',
  },
  {
    id: 'aphelion',
    series: 'classic',
    name: 'APHELION',
    reference: 'AST-03',
    serialTotal: 50,
    defaultUnit: 7,
    missionTag: 'Singapore · Cayman Trusts',
    missionScription:
      'Raw brushed warmth forged for family trusts, coastal estates, and quiet happiness carried across generations.',
    strapName: 'Slate · Warm Amber',
    strapOuterHex: '#4A505A',
    strapCoreHex: '#E09F3E',
    grooveColorLabel: 'Amber',
    buckleFinish: 'Brushed Satin Clasp',
    price: 9450,
    swatchClass: 'bg-gradient-to-br from-[#949AA4] to-[#4E545E]',
    accentDotClass: 'bg-[#E09F3E]',
    frontImage: aphelionClassicFrontImg,
    frontAlt:
      'ASTRAEON Aphelion raw brushed watch with amber-gold markers, crimson north bar, amber crown and helium valve, and slate-amber strap',
    backImage: aphelionClassicBackImg,
    backAlt:
      'ASTRAEON Aphelion engraved caseback in brushed slate with warm amber crown, helium valve, slate-amber strap, and brushed gold Dubai Islands weights',
    seoTitle: 'ASTRAEON APHELION — Raw Slate & Warm Amber',
  },
  {
    id: 'perihelion',
    series: 'classic',
    name: 'PERIHELION',
    reference: 'AST-04',
    serialTotal: 50,
    defaultUnit: 11,
    missionTag: 'Emirates · Liwa Brabus',
    missionScription:
      'Olive terrain and Martian brown tuned for G-Class dune runs, golden mirage evenings, and red horizons.',
    strapName: 'Martian Earth · Tiffany',
    strapOuterHex: '#5B3E2B',
    strapCoreHex: '#0ABAB5',
    grooveColorLabel: 'Tiffany',
    buckleFinish: 'Olive Satin Clasp',
    price: 9850,
    swatchClass: 'bg-gradient-to-br from-[#556347] to-[#5B3E2B]',
    accentDotClass: 'bg-[#0ABAB5]',
    frontImage: perihelionFrontImg,
    frontAlt:
      'ASTRAEON Perihelion desert olive and brown watch with tiffany markers, crimson north bar, tiffany crown and helium valve, and brown-tiffany strap',
    backImage: perihelionBackImg,
    backAlt:
      'ASTRAEON Perihelion engraved caseback in desert olive with tiffany crown, helium valve, brown-tiffany strap, and brushed gold Dubai Islands weights',
    seoTitle: 'ASTRAEON PERIHELION — Desert Olive, Brown & Tiffany',
  },

  // 4 SPORTIVE EDITIONS
  {
    id: 'nebula',
    series: 'easter',
    name: 'NEBULA',
    reference: 'AST-05',
    serialTotal: 50,
    defaultUnit: 1,
    missionTag: 'Dubai Islands · After Hours',
    missionScription:
      'Brushed gunmetal, pure white north light, brushed Dubai gold back, and fine violet-pink chevron channels.',
    strapName: 'Charcoal · Violet-Pink',
    strapOuterHex: '#474B54',
    strapCoreHex: '#D944E0',
    grooveColorLabel: 'Violet-Pink',
    buckleFinish: 'Stealth Gunmetal Clasp',
    price: 9650,
    swatchClass: 'bg-gradient-to-br from-[#7B43B8] to-[#D95AD8]',
    accentDotClass: 'bg-[#F8FBFF]',
    frontImage: nebulaFrontImg,
    frontAlt:
      'ASTRAEON Nebula gunmetal watch with white north bar, pink hands, violet-pink crown and helium valve, and charcoal-violet strap',
    backImage: nebulaBackImg,
    backAlt:
      'ASTRAEON Nebula engraved caseback in brushed gunmetal with violet-pink crown, helium valve, charcoal-violet strap, and brushed gold Dubai Islands weights',
    seoTitle: 'ASTRAEON NEBULA — Dubai Islands Gold & Violet-Pink',
  },
  {
    id: 'pearl-mint',
    series: 'easter',
    name: 'PEARL MINT',
    reference: 'AST-06',
    serialTotal: 50,
    defaultUnit: 9,
    missionTag: 'Nassau · Yacht Summer',
    missionScription:
      'Crisp pearl white paired with pink glow and mint tides—crafted for sun decks, family laughter, and bright days.',
    strapName: 'Pearl White · Mint',
    strapOuterHex: '#F0F2F5',
    strapCoreHex: '#0ABAB5',
    grooveColorLabel: 'Tiffany-Pink',
    buckleFinish: 'Pearl Ceramic Clasp',
    price: 9750,
    swatchClass: 'bg-gradient-to-br from-[#F3F5F8] to-[#0ABAB5]',
    accentDotClass: 'bg-[#FF74B8]',
    frontImage: pearlMintFrontImg,
    frontAlt:
      'ASTRAEON Pearl Mint white watch with pink hour markers, mint north bar, mint crown and helium valve, and white-mint strap',
    backImage: pearlMintBackImg,
    backAlt:
      'ASTRAEON Pearl Mint engraved caseback in pearl white with tiffany-mint crown, helium valve, white-mint strap, and brushed gold Dubai Islands weights',
    seoTitle: 'ASTRAEON PEARL MINT — Ceramic White & Tiffany-Pink',
  },
  {
    id: 'telemetry',
    series: 'easter',
    name: 'TELEMETRY',
    reference: 'AST-07',
    serialTotal: 50,
    defaultUnit: 14,
    missionTag: 'Monaco · Open Throttle',
    missionScription:
      'Crimson, solar gold, and electric ice-blue energy for young principals owning speed, altitude, and time.',
    strapName: 'Crimson · Ice-Blue',
    strapOuterHex: '#8A1C2A',
    strapCoreHex: '#28C8DE',
    grooveColorLabel: 'Ice & Gold',
    buckleFinish: 'Dark Satin Clasp',
    price: 9650,
    swatchClass: 'bg-gradient-to-br from-[#B52637] to-[#28C8DE]',
    accentDotClass: 'bg-[#F5D547]',
    frontImage: telemetryFrontImg,
    frontAlt:
      'ASTRAEON Telemetry crimson, gold, and ice-blue watch with gold crown, red helium valve, and crimson-ice strap',
    backImage: telemetryBackImg,
    backAlt:
      'ASTRAEON Telemetry engraved caseback in matte obsidian with solar gold crown, crimson helium valve, crimson-ice strap, and brushed gold Dubai Islands weights',
    seoTitle: 'ASTRAEON TELEMETRY — Crimson, Gold & Ice-Blue',
  },
  {
    id: 'solar-flare',
    series: 'easter',
    name: 'SOLAR FLARE',
    reference: 'AST-08',
    serialTotal: 50,
    defaultUnit: 21,
    missionTag: 'Liwa · Golden Hour',
    missionScription:
      'Warm tangerine fire across deep navy sky—built for open dune horsepower and effortless late afternoons.',
    strapName: 'Navy Slate · Tangerine',
    strapOuterHex: '#1D2B3D',
    strapCoreHex: '#EE621E',
    grooveColorLabel: 'Tangerine',
    buckleFinish: 'Dark Navy Clasp',
    price: 9750,
    swatchClass: 'bg-gradient-to-br from-[#EE621E] to-[#1A293D]',
    accentDotClass: 'bg-[#28C8DE]',
    frontImage: solarFlareFrontImg,
    frontAlt:
      'ASTRAEON Solar Flare navy watch with ice-cyan indices, radiant tangerine north bar, cyan crown, tangerine helium valve, and navy-orange strap',
    backImage: solarFlareBackImg,
    backAlt:
      'ASTRAEON Solar Flare engraved caseback in deep navy slate with ice-cyan crown, tangerine helium valve, navy-orange strap, and brushed gold Dubai Islands weights',
    seoTitle: 'ASTRAEON SOLAR FLARE — Deep Navy & Tangerine',
  },

  // 4 AERO SPORT EDITIONS
  {
    id: 'fairway-sky',
    series: 'sport',
    name: 'FAIRWAY SKY',
    reference: 'AST-09',
    serialTotal: 50,
    defaultUnit: 3,
    missionTag: 'Golf · Morning Fairways',
    missionScription:
      'Chalk off-white and sunlit sky blue calibrated for ocean links greens, unhurried rhythm, and coastal freedom.',
    strapName: 'Off-White · Sky-Blue',
    strapOuterHex: '#EFECE6',
    strapCoreHex: '#5CC4FF',
    grooveColorLabel: 'Sky-Blue',
    buckleFinish: 'Sand Satin Clasp',
    price: 9850,
    swatchClass: 'bg-gradient-to-br from-[#F3F1EB] to-[#68C8FF]',
    accentDotClass: 'bg-[#5CC4FF]',
    frontImage: fairwaySkyFrontImg,
    frontAlt:
      'ASTRAEON Fairway Sky off-white golf watch with cobalt north bar, sky-blue crown and helium valve, and white-sky strap',
    backImage: fairwaySkyBackImg,
    backAlt:
      'ASTRAEON Fairway Sky engraved caseback in off-white with sky-blue crown, helium valve, white-sky strap, and brushed gold Dubai Islands weights',
    seoTitle: 'ASTRAEON FAIRWAY SKY — Off-White & Sky-Blue',
  },
  {
    id: 'dune-trooper',
    series: 'sport',
    name: 'DUNE TROOPER',
    reference: 'AST-10',
    serialTotal: 50,
    defaultUnit: 8,
    missionTag: 'Desert Storm · Open Sand',
    missionScription:
      'Greenish-blue storm armor made for desert convoys, G-Class power, and clear campfires far from the city.',
    strapName: 'Desert Sage · Sea-Teal',
    strapOuterHex: '#4E6D68',
    strapCoreHex: '#1FD1BE',
    grooveColorLabel: 'Green-Blue',
    buckleFinish: 'Desert Sage Clasp',
    price: 9950,
    swatchClass: 'bg-gradient-to-br from-[#5B877E] to-[#1BB9B5]',
    accentDotClass: 'bg-[#1FD1BE]',
    frontImage: duneTrooperFrontImg,
    frontAlt:
      'ASTRAEON Dune Trooper greenish-blue desert sport watch with amber-red north bar, aqua-teal crown and helium valve, and sage-teal strap',
    backImage: duneTrooperBackImg,
    backAlt:
      'ASTRAEON Dune Trooper engraved caseback in desert sage green-blue with aqua-teal crown, helium valve, sage-teal strap, and brushed gold Dubai Islands weights',
    seoTitle: 'ASTRAEON DUNE TROOPER — Desert Sage & Teal',
  },
  {
    id: 'halo-drop',
    series: 'sport',
    name: 'HALO DROP',
    reference: 'AST-11',
    serialTotal: 50,
    defaultUnit: 16,
    missionTag: 'Skydiving · High Altitude',
    missionScription:
      'Stratospheric violet lit by a bright yellow horizon—built for freefall clarity above the Palm and fearless weekends.',
    strapName: 'Deep Plum · Lavender',
    strapOuterHex: '#4A2B7A',
    strapCoreHex: '#D86BFF',
    grooveColorLabel: 'Ultraviolet',
    buckleFinish: 'Violet Clasp',
    price: 9950,
    swatchClass: 'bg-gradient-to-br from-[#6438A8] to-[#D86BFF]',
    accentDotClass: 'bg-[#F5D547]',
    frontImage: haloDropFrontImg,
    frontAlt:
      'ASTRAEON Halo Drop violet skydiving watch with yellow north bar, silver crown, glowing violet helium valve, and plum-lavender strap',
    backImage: haloDropBackImg,
    backAlt:
      'ASTRAEON Halo Drop engraved caseback in deep plum violet with silver crown, ultraviolet helium valve, plum-lavender strap, and brushed gold Dubai Islands weights',
    seoTitle: 'ASTRAEON HALO DROP — Deep Violet & Lavender',
  },
  {
    id: 'crimson-mach',
    series: 'sport',
    name: 'CRIMSON MACH',
    reference: 'AST-12',
    serialTotal: 50,
    defaultUnit: 24,
    missionTag: 'Midnight Run · Cosmic Ruby',
    missionScription:
      'Translucent cosmic ruby illuminated by crisp white north—pure momentum tailored for desert highways after dusk.',
    strapName: 'Smoke · Cosmic Crimson',
    strapOuterHex: '#35181F',
    strapCoreHex: '#FF2E4C',
    grooveColorLabel: 'Cosmic Red',
    buckleFinish: 'Smoke Clasp',
    price: 10250,
    swatchClass: 'bg-gradient-to-br from-[#FF3B5C] to-[#5E1120]',
    accentDotClass: 'bg-[#F8FBFF]',
    frontImage: crimsonMachFrontImg,
    frontAlt:
      'ASTRAEON Crimson Mach translucent cosmic crimson watch with white north bar, crimson crown and helium valve, and smoked crimson strap',
    backImage: crimsonMachBackImg,
    backAlt:
      'ASTRAEON Crimson Mach engraved caseback in translucent smoked cosmic ruby with crimson crown, helium valve, smoked-red strap, and brushed gold Dubai Islands weights',
    seoTitle: 'ASTRAEON CRIMSON MACH — Translucent Cosmic Red',
  },
];

export const INTERLOCK_BANNER_DATA = {
  image: nebulaBuckleImg,
  alt: 'ASTRAEON sleek brushed clasp paired with fine-line chevron cutouts exposing vivid color beneath',
  title: 'ASTRAEON Flush Clasp & Chevron Straps',
  subhead: 'Dual-Layer Elastomer',
  headline: 'Silent Comfort',
  description:
    'Fine chevron channels breathe effortlessly against bare skin and reveal living color beneath, sealed by a flush-sculpted clasp.',
};

export const RF_SYNC_VAULT_DATA = {
  image: rfIphoneVaultSyncImg,
  alt: 'ASTRAEON watch beside a brushed ownership key card and phone displaying Unit 01 of 50 Authenticated, synchronized local time, and wireless power',
  title: 'ASTRAEON Ownership Key & Effortless Synchronization',
  subhead: 'Key · Power · Local Time',
  headline: 'Unit 01 of 50 Authenticated',
  description:
    'Rest your timepiece or brushed metal key near your phone to awaken quiet charge, set local city time, and verify one-of-fifty provenance.',
};

export const UNBOXING_KIT_DATA = {
  image: unboxingAppleKitImg,
  alt: 'ASTRAEON presentation vault illuminated softly around the timepiece, dual-tone bands, numbered ownership card, and fitted tool',
  headline: 'The Flight Vault',
  subhead: 'Private Arrival',
  addons: [
    {
      index: '01',
      title: 'Illuminated Cradle',
      detail: 'Soft ambient glow awakens the silhouette the moment the lid rises.',
    },
    {
      index: '02',
      title: 'Flight Alloy Box',
      detail: 'Finished for coastal safes, superyachts, and desert residences.',
    },
    {
      index: '03',
      title: 'Ownership Key',
      detail: 'Numbered card pairs near your phone to power, sync, and verify one of fifty.',
    },
    {
      index: '04',
      title: 'Effortless Strap Changes',
      detail: 'Two-tone chevron bands glide off and lock back on in seconds.',
    },
  ],
};

export const ABOUT_STORY_DATA = {
  image: aboutDubaiMarinaImg,
  alt: 'Smiling collector in sunglasses with a cocktail on a Dubai Marina hotel balcony overlooking a rooftop tennis court, matching violet supercar below, and SpaceX Starship launching across twilight sky',
  title: 'ASTRAEON Story — Zurich HQ, Dubai Maison & Houston Aerospace Materials',
  kicker: 'Zurich · Dubai · Houston',
  headline: 'Born Above Horizons',
  story:
    'Designed in Zurich, distributed from Dubai, and milled from space-grade titanium and aluminum sourced from Houston alongside SpaceX and Tesla orbital engineering—made for open calendars, coastal estates, and twilight launches over the Marina.',
  pillars: [
    { label: 'Headquarters', value: 'Zurich, Switzerland' },
    { label: 'Distribution', value: 'Dubai, United Arab Emirates' },
    { label: 'Materials', value: 'Houston, Texas · SpaceX & Tesla Grade Titanium / Aluminum' },
  ],
};

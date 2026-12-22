export type CargoMode = 'Reefer Cold-Chain' | 'FCL Ocean' | 'Expedited Air';

export type CorridorRegion = 'All' | 'Europe–West Africa' | 'Trans-Pacific' | 'Americas–Europe' | 'MENA–East Africa' | 'Intra-Asia';

export interface TelemetryReading {
  hour: string;
  temp: number;
  humidity: number;
}

export interface Corridor {
  id: string;
  code: string;
  pair: string;
  origin: string;
  originPort: string;
  destination: string;
  destinationPort: string;
  region: Exclude<CorridorRegion, 'All'>;
  modes: CargoMode[];
  transitDays: {
    'Reefer Cold-Chain': number;
    'FCL Ocean': number;
    'Expedited Air': number;
  };
  baseRateUsd: {
    'Reefer Cold-Chain': number;
    'FCL Ocean': number;
    'Expedited Air': number;
  };
  customsSlaHours: number;
  customsSlaLabel: string;
  tempRange: string;
  targetTempC: number;
  vesselFrequency: string;
  portDwell: 'Low Dwell' | 'Optimal' | 'Moderate' | 'Congested';
  portDwellHours: number;
  primaryCargo: string;
  carrierAlliance: string;
  customsCheckpoints: string[];
  thermalSeries: TelemetryReading[];
}

export interface LiveTelemetryUnit {
  containerId: string;
  vesselName: string;
  voyage: string;
  corridorPair: string;
  positionLabel: string;
  coordinates: string;
  setPointC: number;
  currentTempC: number;
  humidityPct: number;
  compressorState: string;
  powerSource: string;
  etaUtc: string;
  customsStatus: string;
  cargoClass: string;
  series: number[];
}

export interface DispatchSpecState {
  corridorId: string;
  corridorPair: string;
  mode: CargoMode;
  volume: number;
  volumeUnit: string;
  estimatedRateUsd: number;
  transitDays: number;
  customsSlaLabel: string;
  tempRange?: string;
  source: 'estimator' | 'corridors';
}

export interface SubmittedManifest {
  reference: string;
  submittedAt: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  corridorPair: string;
  mode: CargoMode;
  volumeLabel: string;
  targetTemp: string;
  cargoDescription: string;
  estimatedRateUsd: number | null;
  incoterms: string;
}

export const WHATSAPP_URL =
  'https://wa.me/2349072534867?text=Hi%20Tochukwu%2C%20I%20need%20a%20website%20built%20and%20wanted%20to%20reach%20out.';

export const MEDIA_ASSETS = {
  heroTerminal: '/src/assets/images/hero_reefer_terminal_1797889068435.jpg',
  reeferInterior: '/src/assets/images/reefer_iot_interior_1797889067333.jpg',
  customsApron: '/src/assets/images/customs_port_apron_1797889067215.jpg',
};

export const KPI_METRICS = [
  { value: '99.4%', label: 'Cold-Chain Integrity', detail: 'Rolling 12-month audited excursions below 0.6%' },
  { value: '< 14 hrs', label: 'Average Customs Clearance', detail: 'Pre-arrival manifest filing across bonded gateways' },
  { value: '42', label: 'Port Corridors', detail: 'Active weekly sailings & direct air charter lanes' },
  { value: '$2.4B', label: 'Insured Cargo Volume', detail: 'Annualized all-risk marine & pharma coverage' },
];

export const LIVE_TELEMETRY_UNITS: LiveTelemetryUnit[] = [
  {
    containerId: 'MEDU-849201',
    vesselName: 'MV Nordic Meridian',
    voyage: 'NM-418W',
    corridorPair: 'Lagos ↔ Rotterdam',
    positionLabel: 'Rotterdam Approach',
    coordinates: '51.9496° N, 3.8721° E',
    setPointC: -18.5,
    currentTempC: -18.4,
    humidityPct: 86,
    compressorState: 'Active · Low-Band Hold',
    powerSource: 'Vessel Shore Bus 440V',
    etaUtc: '14:20 UTC · Berth 4B',
    customsStatus: 'T1 Pre-Cleared',
    cargoClass: 'Deep-Frozen Seafood & Ag-Bio',
    series: [-18.5, -18.4, -18.5, -18.6, -18.5, -18.4, -18.4, -18.5, -18.3, -18.4, -18.4, -18.4],
  },
  {
    containerId: 'MEDU-610482',
    vesselName: 'MV Pacific Vector',
    voyage: 'PV-092E',
    corridorPair: 'Shenzhen ↔ Los Angeles',
    positionLabel: 'San Pedro Channel',
    coordinates: '33.6812° N, 118.2940° W',
    setPointC: 4.0,
    currentTempC: 4.1,
    humidityPct: 62,
    compressorState: 'Active · GDP Modulated',
    powerSource: 'Genset Backup Ready',
    etaUtc: '19:45 UTC · Pier 400',
    customsStatus: 'ACE Release Queued',
    cargoClass: 'Biologics & Active APIs (GDP)',
    series: [4.0, 4.0, 4.1, 4.0, 3.9, 4.0, 4.1, 4.2, 4.1, 4.0, 4.1, 4.1],
  },
  {
    containerId: 'MEDU-773190',
    vesselName: 'MV Atlantic Grid',
    voyage: 'AG-207N',
    corridorPair: 'Santos ↔ Antwerp',
    positionLabel: 'Scheldt Pilot Station',
    coordinates: '51.4418° N, 3.5625° E',
    setPointC: 1.5,
    currentTempC: 1.6,
    humidityPct: 91,
    compressorState: 'Active · CA Atmosphere',
    powerSource: 'Vessel Shore Bus 440V',
    etaUtc: '08:10 UTC · Deurganckdok',
    customsStatus: 'Phytosanitary Green Lane',
    cargoClass: 'Fresh Citrus & Specialty Perishables',
    series: [1.5, 1.4, 1.5, 1.6, 1.5, 1.5, 1.6, 1.6, 1.5, 1.6, 1.5, 1.6],
  },
];

export const ESTIMATOR_CORRIDOR_IDS = [
  'lagos-rotterdam',
  'shenzhen-los-angeles',
  'santos-antwerp',
  'jebel-ali-mombasa',
];

export const CORRIDORS: Corridor[] = [
  {
    id: 'lagos-rotterdam',
    code: 'COR-EUW-01',
    pair: 'Lagos ↔ Rotterdam',
    origin: 'Lagos',
    originPort: 'Apapa / Lekki Deep Sea (NGLOS)',
    destination: 'Rotterdam',
    destinationPort: 'Maasvlakte II (NLRTM)',
    region: 'Europe–West Africa',
    modes: ['Reefer Cold-Chain', 'FCL Ocean', 'Expedited Air'],
    transitDays: { 'Reefer Cold-Chain': 16, 'FCL Ocean': 19, 'Expedited Air': 2 },
    baseRateUsd: { 'Reefer Cold-Chain': 4850, 'FCL Ocean': 2940, 'Expedited Air': 1620 },
    customsSlaHours: 11,
    customsSlaLabel: '11 hrs',
    tempRange: '-25°C to +15°C',
    targetTempC: -18.4,
    vesselFrequency: '2x Weekly · Tue / Fri',
    portDwell: 'Optimal',
    portDwellHours: 18,
    primaryCargo: 'Frozen seafood, cocoa butter, medical vaccines',
    carrierAlliance: 'Meridian Atlantic Direct Loop',
    customsCheckpoints: [
      'Form M / PAAR pre-validation 72 hrs prior to berth',
      'Bonded cold-store transfer at Lekki Reefer Rack',
      'EU TRACES & T1 transit clearance prior to Maasvlakte discharge',
    ],
    thermalSeries: [
      { hour: '00h', temp: -18.5, humidity: 86 },
      { hour: '04h', temp: -18.4, humidity: 85 },
      { hour: '08h', temp: -18.6, humidity: 86 },
      { hour: '12h', temp: -18.4, humidity: 87 },
      { hour: '16h', temp: -18.3, humidity: 86 },
      { hour: '20h', temp: -18.4, humidity: 86 },
      { hour: '24h', temp: -18.5, humidity: 85 },
    ],
  },
  {
    id: 'shenzhen-los-angeles',
    code: 'COR-TPC-02',
    pair: 'Shenzhen ↔ Los Angeles',
    origin: 'Shenzhen',
    originPort: 'Yantian International (CNYTN)',
    destination: 'Los Angeles',
    destinationPort: 'San Pedro Pier 400 (USLAX)',
    region: 'Trans-Pacific',
    modes: ['Reefer Cold-Chain', 'FCL Ocean', 'Expedited Air'],
    transitDays: { 'Reefer Cold-Chain': 13, 'FCL Ocean': 15, 'Expedited Air': 2 },
    baseRateUsd: { 'Reefer Cold-Chain': 5420, 'FCL Ocean': 3280, 'Expedited Air': 1890 },
    customsSlaHours: 9,
    customsSlaLabel: '9 hrs',
    tempRange: '+2°C to +8°C (GDP)',
    targetTempC: 4.1,
    vesselFrequency: '3x Weekly · Mon / Wed / Sat',
    portDwell: 'Low Dwell',
    portDwellHours: 14,
    primaryCargo: 'Biologics, precision semiconductors, cold-pack diagnostics',
    carrierAlliance: 'Pacific Express Priority String',
    customsCheckpoints: [
      'ISF 10+2 electronic manifest filed 48 hrs pre-loading',
      'FDA / CBP Prior Notice cleared while vessel is mid-Pacific',
      'Direct rail-on-dock transfer with active shore power telemetry',
    ],
    thermalSeries: [
      { hour: '00h', temp: 4.0, humidity: 61 },
      { hour: '04h', temp: 4.1, humidity: 62 },
      { hour: '08h', temp: 4.0, humidity: 62 },
      { hour: '12h', temp: 3.9, humidity: 63 },
      { hour: '16h', temp: 4.1, humidity: 62 },
      { hour: '20h', temp: 4.2, humidity: 61 },
      { hour: '24h', temp: 4.1, humidity: 62 },
    ],
  },
  {
    id: 'santos-antwerp',
    code: 'COR-AME-03',
    pair: 'Santos ↔ Antwerp',
    origin: 'Santos',
    originPort: 'Terminal de Contêineres (BRSSZ)',
    destination: 'Antwerp',
    destinationPort: 'Deurganckdok (BEANR)',
    region: 'Americas–Europe',
    modes: ['Reefer Cold-Chain', 'FCL Ocean', 'Expedited Air'],
    transitDays: { 'Reefer Cold-Chain': 15, 'FCL Ocean': 18, 'Expedited Air': 3 },
    baseRateUsd: { 'Reefer Cold-Chain': 4690, 'FCL Ocean': 2810, 'Expedited Air': 1740 },
    customsSlaHours: 12,
    customsSlaLabel: '12 hrs',
    tempRange: '-1°C to +14°C (CA)',
    targetTempC: 1.6,
    vesselFrequency: '2x Weekly · Tue / Thu',
    portDwell: 'Optimal',
    portDwellHours: 19,
    primaryCargo: 'Fresh citrus, specialty coffee, chilled beef cuts',
    carrierAlliance: 'South Atlantic Controlled Atmosphere Loop',
    customsCheckpoints: [
      'MAPA phytosanitary e-certification linked to Bill of Lading',
      'Controlled O2 / CO2 atmosphere verified at mid-ocean ping',
      'FAVV priority inspection slot reserved at Antwerp quay',
    ],
    thermalSeries: [
      { hour: '00h', temp: 1.5, humidity: 90 },
      { hour: '04h', temp: 1.5, humidity: 91 },
      { hour: '08h', temp: 1.6, humidity: 91 },
      { hour: '12h', temp: 1.7, humidity: 90 },
      { hour: '16h', temp: 1.5, humidity: 91 },
      { hour: '20h', temp: 1.6, humidity: 92 },
      { hour: '24h', temp: 1.6, humidity: 91 },
    ],
  },
  {
    id: 'jebel-ali-mombasa',
    code: 'COR-MEA-04',
    pair: 'Jebel Ali ↔ Mombasa',
    origin: 'Jebel Ali',
    originPort: 'DP World Terminal 3 (AEJEA)',
    destination: 'Mombasa',
    destinationPort: 'Kilindini Harbor (KEMBA)',
    region: 'MENA–East Africa',
    modes: ['Reefer Cold-Chain', 'FCL Ocean', 'Expedited Air'],
    transitDays: { 'Reefer Cold-Chain': 8, 'FCL Ocean': 10, 'Expedited Air': 1 },
    baseRateUsd: { 'Reefer Cold-Chain': 3180, 'FCL Ocean': 1890, 'Expedited Air': 1290 },
    customsSlaHours: 13,
    customsSlaLabel: '13 hrs',
    tempRange: '-20°C to +18°C',
    targetTempC: -12.0,
    vesselFrequency: 'Weekly · Sunday Express',
    portDwell: 'Optimal',
    portDwellHours: 21,
    primaryCargo: 'Cold-chain pharmaceuticals, dairy, fresh horticulture',
    carrierAlliance: 'Indian Ocean Direct Feeder',
    customsCheckpoints: [
      'Dubai Trade bonded cross-dock verification',
      'KRA iCMS pre-arrival assessment completed in transit',
      'Direct refrigerated truck dispatch to Nairobi Inland Depot',
    ],
    thermalSeries: [
      { hour: '00h', temp: -12.1, humidity: 78 },
      { hour: '04h', temp: -12.0, humidity: 79 },
      { hour: '08h', temp: -11.9, humidity: 78 },
      { hour: '12h', temp: -12.0, humidity: 78 },
      { hour: '16h', temp: -12.1, humidity: 77 },
      { hour: '20h', temp: -12.0, humidity: 78 },
      { hour: '24h', temp: -12.0, humidity: 78 },
    ],
  },
  {
    id: 'hamburg-singapore',
    code: 'COR-EUAS-05',
    pair: 'Hamburg ↔ Singapore',
    origin: 'Hamburg',
    originPort: 'Altenwerder Automated (DEHAM)',
    destination: 'Singapore',
    destinationPort: 'Tuas Mega Port (SGSIN)',
    region: 'Intra-Asia',
    modes: ['Reefer Cold-Chain', 'FCL Ocean'],
    transitDays: { 'Reefer Cold-Chain': 22, 'FCL Ocean': 25, 'Expedited Air': 2 },
    baseRateUsd: { 'Reefer Cold-Chain': 5120, 'FCL Ocean': 3090, 'Expedited Air': 1950 },
    customsSlaHours: 8,
    customsSlaLabel: '8 hrs',
    tempRange: '+15°C to +25°C (CRT)',
    targetTempC: 18.2,
    vesselFrequency: '2x Weekly · Wed / Sun',
    portDwell: 'Low Dwell',
    portDwellHours: 12,
    primaryCargo: 'Controlled room-temp biologics, specialty reagents',
    carrierAlliance: 'Eurasia Core Loop',
    customsCheckpoints: [
      'ATLAS export release linked to German chamber certificate',
      'Dual-sensor Suez thermal corridor alert active',
      'Singapore TradeNet Permit issued prior to berthing',
    ],
    thermalSeries: [
      { hour: '00h', temp: 18.1, humidity: 54 },
      { hour: '04h', temp: 18.2, humidity: 55 },
      { hour: '08h', temp: 18.3, humidity: 54 },
      { hour: '12h', temp: 18.2, humidity: 53 },
      { hour: '16h', temp: 18.1, humidity: 54 },
      { hour: '20h', temp: 18.2, humidity: 54 },
      { hour: '24h', temp: 18.2, humidity: 55 },
    ],
  },
  {
    id: 'tema-london-gateway',
    code: 'COR-EUW-06',
    pair: 'Tema ↔ London Gateway',
    origin: 'Tema',
    originPort: 'MPS Terminal 3 (GHTEM)',
    destination: 'London Gateway',
    destinationPort: 'DP World Essex (GBLGP)',
    region: 'Europe–West Africa',
    modes: ['Reefer Cold-Chain', 'FCL Ocean'],
    transitDays: { 'Reefer Cold-Chain': 12, 'FCL Ocean': 14, 'Expedited Air': 2 },
    baseRateUsd: { 'Reefer Cold-Chain': 4240, 'FCL Ocean': 2610, 'Expedited Air': 1540 },
    customsSlaHours: 10,
    customsSlaLabel: '10 hrs',
    tempRange: '+8°C to +14°C',
    targetTempC: 11.4,
    vesselFrequency: 'Weekly · Thursday',
    portDwell: 'Moderate',
    portDwellHours: 27,
    primaryCargo: 'Fresh tropical produce, confectionery inputs',
    carrierAlliance: 'West Africa UK Express',
    customsCheckpoints: [
      'ICUMS customs declaration paired with phyto inspection',
      'Continuous satellite telemetry across Bay of Biscay',
      'HMRC CDS border clearance queued 24 hrs pre-arrival',
    ],
    thermalSeries: [
      { hour: '00h', temp: 11.3, humidity: 88 },
      { hour: '04h', temp: 11.4, humidity: 89 },
      { hour: '08h', temp: 11.5, humidity: 88 },
      { hour: '12h', temp: 11.4, humidity: 87 },
      { hour: '16h', temp: 11.3, humidity: 88 },
      { hour: '20h', temp: 11.4, humidity: 88 },
      { hour: '24h', temp: 11.4, humidity: 89 },
    ],
  },
  {
    id: 'busan-vancouver',
    code: 'COR-TPC-07',
    pair: 'Busan ↔ Vancouver',
    origin: 'Busan',
    originPort: 'New Port Terminal 2 (KRPUS)',
    destination: 'Vancouver',
    destinationPort: 'Deltaport Roberts Bank (CAVAN)',
    region: 'Trans-Pacific',
    modes: ['Reefer Cold-Chain', 'FCL Ocean', 'Expedited Air'],
    transitDays: { 'Reefer Cold-Chain': 11, 'FCL Ocean': 13, 'Expedited Air': 2 },
    baseRateUsd: { 'Reefer Cold-Chain': 4980, 'FCL Ocean': 3040, 'Expedited Air': 1810 },
    customsSlaHours: 10,
    customsSlaLabel: '10 hrs',
    tempRange: '-28°C to -18°C',
    targetTempC: -22.0,
    vesselFrequency: '2x Weekly · Mon / Thu',
    portDwell: 'Low Dwell',
    portDwellHours: 15,
    primaryCargo: 'Cryogenic bio-samples, ultra-low marine protein',
    carrierAlliance: 'North Pacific Reefer Express',
    customsCheckpoints: [
      'ACI eManifest marine filing completed pre-departure',
      'Automated cold-plug monitoring at Deltaport rail ramp',
      'CBSA Release on Minimum Documentation (RMD)',
    ],
    thermalSeries: [
      { hour: '00h', temp: -22.0, humidity: 74 },
      { hour: '04h', temp: -22.1, humidity: 74 },
      { hour: '08h', temp: -21.9, humidity: 73 },
      { hour: '12h', temp: -22.0, humidity: 74 },
      { hour: '16h', temp: -22.0, humidity: 75 },
      { hour: '20h', temp: -22.1, humidity: 74 },
      { hour: '24h', temp: -22.0, humidity: 74 },
    ],
  },
  {
    id: 'cape-town-rotterdam',
    code: 'COR-EUW-08',
    pair: 'Cape Town ↔ Rotterdam',
    origin: 'Cape Town',
    originPort: 'CT Container Terminal (ZACPT)',
    destination: 'Rotterdam',
    destinationPort: 'Delta Terminal (NLRTM)',
    region: 'Europe–West Africa',
    modes: ['Reefer Cold-Chain', 'FCL Ocean'],
    transitDays: { 'Reefer Cold-Chain': 17, 'FCL Ocean': 20, 'Expedited Air': 2 },
    baseRateUsd: { 'Reefer Cold-Chain': 4490, 'FCL Ocean': 2760, 'Expedited Air': 1680 },
    customsSlaHours: 11,
    customsSlaLabel: '11 hrs',
    tempRange: '-0.5°C to +4°C',
    targetTempC: 0.4,
    vesselFrequency: 'Weekly · Saturday',
    portDwell: 'Moderate',
    portDwellHours: 26,
    primaryCargo: 'Table grapes, stone fruit, vintage wine control',
    carrierAlliance: 'Southern Hemisphere Harvest Loop',
    customsCheckpoints: [
      'PPECB cold-treatment sterilization probe certification',
      'Dual-power genset transfer across harbor queue',
      'EU phytosanitary pre-clearance at Maasvlakte',
    ],
    thermalSeries: [
      { hour: '00h', temp: 0.4, humidity: 93 },
      { hour: '04h', temp: 0.5, humidity: 92 },
      { hour: '08h', temp: 0.3, humidity: 93 },
      { hour: '12h', temp: 0.4, humidity: 93 },
      { hour: '16h', temp: 0.4, humidity: 94 },
      { hour: '20h', temp: 0.5, humidity: 93 },
      { hour: '24h', temp: 0.4, humidity: 93 },
    ],
  },
];

export function estimateShipment(corridor: Corridor, mode: CargoMode, volume: number) {
  const unitLabel = mode === 'Expedited Air' ? 'Pallets' : 'Containers';
  const baseUnitRate = corridor.baseRateUsd[mode];
  // Volume discount tiers simulating enterprise B2B contract pricing
  const discountMultiplier =
    volume >= 16 ? 0.86 : volume >= 10 ? 0.9 : volume >= 5 ? 0.94 : 1.0;
  const securityAndTelemetryFee = mode === 'Reefer Cold-Chain' ? 280 * volume : mode === 'Expedited Air' ? 140 * volume : 95 * volume;
  const customsClearanceFee = 420 + (volume > 4 ? (volume - 4) * 65 : 0);
  const freightSubtotal = Math.round(baseUnitRate * volume * discountMultiplier);
  const totalRateUsd = freightSubtotal + securityAndTelemetryFee + customsClearanceFee;
  const transitDays = corridor.transitDays[mode];

  return {
    unitLabel,
    baseUnitRate,
    discountPct: Math.round((1 - discountMultiplier) * 100),
    freightSubtotal,
    securityAndTelemetryFee,
    customsClearanceFee,
    totalRateUsd,
    transitDays,
  };
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const CAPABILITY_SECTIONS = [
  {
    id: 'reefer-fleet',
    number: '01',
    title: 'Reefer Fleet & IoT Telemetry',
    subtitle: 'Active twin-sensor refrigeration assets engineered for deep-sea and intermodal continuity.',
    image: MEDIA_ASSETS.heroTerminal,
    imageAlt: 'Rows of white refrigerated reefer containers aligned at a deepwater terminal',
    imageCaption: 'High-density shore-power reefer yard with automated telemetry polling.',
    specs: [
      { metric: 'Fleet Composition', value: '6,840 Active 40’ High-Cube Reefers', standard: 'ISO 1496-2 Thermal' },
      { metric: 'Thermal Operating Band', value: '-35.0°C to +30.0°C (±0.2°C stability)', standard: 'Dual PT1000 Probes' },
      { metric: 'Satellite Polling Interval', value: 'Every 180 seconds (24/7 Watch)', standard: 'Iridium + LTE Mesh' },
      { metric: 'Backup Power Autonomy', value: '72-hour clip-on genset reserve', standard: 'TIER 4F Low-Emission' },
    ],
    accordions: [
      {
        title: 'Dual-Path Telemetry & Exception Escalation',
        body: 'Every Meridian reefer container transmits supply air, return air, evaporator coil, ambient humidity, and door-seal status over redundant cellular and satellite links. Any deviation exceeding ±0.8°C for longer than 9 minutes triggers an automated ticket to the nearest port engineering desk with remote set-point remediation.',
      },
      {
        title: 'Controlled Atmosphere (CA) & Humidity Regulation',
        body: 'For high-value fresh produce corridors such as Santos–Antwerp and Cape Town–Rotterdam, active nitrogen membrane units regulate O₂ down to 2% and CO₂ up to 8%, extending shelf stability by 14 to 22 days without chemical preservatives.',
      },
    ],
  },
  {
    id: 'gdp-pharma',
    number: '02',
    title: 'GDP Pharma & Perishables Cold-Chain',
    subtitle: 'Validated thermal lanes adhering to EU Good Distribution Practice and WHO TRS 961 standards.',
    image: MEDIA_ASSETS.reeferInterior,
    imageAlt: 'Interior of a stainless steel GDP pharmaceutical cold-chain container with organized white pallets',
    imageCaption: 'Validated stainless-steel GDP chamber with calibrated ribbed airflow floor.',
    specs: [
      { metric: 'Quality Certification', value: 'EU GDP 2013/C 343/01 & CEIV Pharma', standard: 'Annual Third-Party Audit' },
      { metric: 'Thermal Qualification', value: 'IQ / OQ / PQ Lane Validation Dossiers', standard: '2°C–8°C / 15°C–25°C' },
      { metric: 'Excursion Audit Rate', value: '0.58% across 41,200 annual shipments', standard: 'Zero Batch Loss Guarantee' },
      { metric: 'Packaging Integration', value: 'Active RKN / RAP & Passive VIP Crates', standard: '96–144 hr Holdover' },
    ],
    accordions: [
      {
        title: 'Chain-of-Custody Documentation & Audit Logs',
        body: 'Shippers receive cryptographically signed PDF calibration logs and raw CSV thermal traces upon delivery. Every probe carries an NIST-traceable annual calibration certificate attached directly to the shipment manifest inside the Dispatch Desk.',
      },
      {
        title: 'Cross-Dock Cold Rooms at Key Gateways',
        body: 'Dedicated temperature-segregated ante-rooms in Rotterdam, Los Angeles, Lagos (Lekki), Jebel Ali, and Singapore maintain continuous +2°C to +8°C dock-lock transitions during container stripping and customs inspection.',
      },
    ],
  },
  {
    id: 'bonded-customs',
    number: '03',
    title: 'Bonded Customs & Port Clearance',
    subtitle: 'Licensed brokerage teams filing electronic manifests 48–72 hours prior to vessel berthing.',
    image: MEDIA_ASSETS.customsApron,
    imageAlt: 'Aerial view of neatly aligned intermodal containers and rail yard at a modern port customs apron',
    imageCaption: 'Automated customs apron linking deepwater berths directly to intermodal rail.',
    specs: [
      { metric: 'Average Release Time', value: '13.4 hrs post-discharge across 42 ports', standard: 'Pre-Arrival Filing' },
      { metric: 'Authorized Operator Status', value: 'AEO-F (EU) · C-TPAT (US) · Fast Track', standard: 'Priority Green Lane' },
      { metric: 'HS Tariff Classification', value: '99.7% first-pass audit accuracy', standard: 'Licensed Brokers' },
      { metric: 'Bonded Warehousing', value: '148,000 m² Duty-Suspended Space', standard: 'ISO 28000 Security' },
    ],
    accordions: [
      {
        title: 'Pre-Arrival Electronic Clearance Architecture',
        body: 'Rather than reacting after vessel arrival, Meridian links commercial invoices, phytosanitary certificates, Form M/PAAR, ISF 10+2, and EUR.1 origin declarations directly to port single-window systems while cargo is still at sea.',
      },
      {
        title: 'Phytosanitary, FDA & NAFDAC Inspection Escorts',
        body: 'When regulatory agencies flag a container for physical examination, our on-quay brokers coordinate mobile refrigerated inspection bays so cargo remains plugged into shore power and never breaches its certified thermal envelope.',
      },
    ],
  },
];

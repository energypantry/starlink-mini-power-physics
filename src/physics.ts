export type CopperStandard = '20C_ASTM_B3' | '75C_NEC_CH9';

export type WireAwg = 20 | 18 | 16 | 14 | 12 | 10;

export type ContactPresetId = 'anderson' | 'clean_cig' | 'worn_cig';

export type PowerPathId = 'usb_c_pd' | 'direct_12v' | 'boost_24v' | 'ac_inverter';

export type VoltageVerdictStatus = 'PASS' | 'WARN' | 'FAIL';

export type PoePairMode = '2_pair' | '4_pair';

export interface CopperStandardMeta {
  readonly id: CopperStandard;
  readonly label: string;
  readonly shortLabel: string;
  readonly ambientLabel: string;
  readonly citation: string;
  readonly ohmPer1000Ft: Readonly<Record<WireAwg, number>>;
}

export interface ContactPreset {
  readonly id: ContactPresetId;
  readonly ohm: number;
  readonly label: string;
  readonly shortLabel: string;
  readonly sagBandNote: string;
}

export interface SourceVoltagePreset {
  readonly id: string;
  readonly voltage: number;
  readonly label: string;
  readonly shortLabel: string;
  readonly chemistryNote: string;
}

export interface LoadWattPreset {
  readonly id: string;
  readonly watts: number;
  readonly label: string;
  readonly shortLabel: string;
  readonly firmwareNote: string;
}

export interface VoltageDropInput {
  readonly vSrc: number;
  readonly dishW: number;
  readonly lengthFt: number;
  readonly awg: WireAwg;
  readonly contactOhm: number;
  readonly standard?: CopperStandard;
}

export interface VoltageDropResult {
  readonly vSrc: number;
  readonly dishW: number;
  readonly loopOhm: number;
  readonly wireOhm: number;
  readonly contactOhm: number;
  readonly discriminant: number;
  readonly collapsed: boolean;
  readonly vDish: number | null;
  readonly dropV: number | null;
  readonly currentA: number | null;
  readonly cableLossW: number | null;
  readonly sourceDrawW: number | null;
  readonly status: VoltageVerdictStatus;
  readonly verdictLabel:
    | 'PASS — IN SPEC'
    | 'OUT-OF-SPEC WARNING'
    | 'FAIL — BROWNOUT / REBOOT LOOP'
    | 'FAIL — BROWNOUT / COLLAPSE';
}

export interface MaxSafeFeetResult {
  readonly targetMinV: number;
  readonly maxFeet: number;
  readonly inSpec12VFeet: number;
  readonly brownout115VFeet: number;
  readonly collapseFeet: number;
  readonly maxLoopOhm: number;
}

export interface GaugeCurvePoint {
  readonly lengthFt: number;
  readonly result: VoltageDropResult;
}

export interface GaugeSweepSeries {
  readonly awg: WireAwg;
  readonly ohmPer1000Ft: number;
  readonly maxSafe: MaxSafeFeetResult;
  readonly points: readonly GaugeCurvePoint[];
}

export interface RuntimeCalculationInput {
  readonly capacityWh: number;
  readonly usablePct: number;
  readonly dishW: number;
  readonly path: PowerPathId;
  readonly acTareW?: number;
}

export interface RuntimeCalculationResult {
  readonly capacityWh: number;
  readonly usablePct: number;
  readonly usableWh: number;
  readonly dishW: number;
  readonly path: PowerPathId;
  readonly pathEfficiency: number;
  readonly acTareW: number;
  readonly batteryDrawW: number;
  readonly runtimeHours: number;
  readonly acInverterDrawW: number;
  readonly acInverterRuntimeHours: number;
  readonly acPenaltyPctVsPd: number;
}

export interface DischargeSeriesInput {
  readonly capacityWh: number;
  readonly usablePct: number;
  readonly dishW: number;
  readonly path: PowerPathId;
  readonly acTareW?: number;
  readonly bootSurgeW?: number;
  readonly solarPanelW?: number;
  readonly solarPeakHours?: number;
  readonly solarEfficiency?: number;
  readonly solarStartHour?: number;
  readonly solarDurationHours?: number;
}

export interface DischargeCurvePoint {
  readonly hour: number;
  readonly loadW: number;
  readonly batteryDrawW: number;
  readonly solarInputW: number;
  readonly netDrawW: number;
  readonly remainingWh: number;
  readonly remainingPct: number;
  readonly acBatteryDrawW: number;
  readonly acRemainingWh: number;
  readonly acRemainingPct: number;
}

export interface DischargeSeriesResult {
  readonly usableWh: number;
  readonly steadyBatteryDrawW: number;
  readonly bootBatteryDrawW: number;
  readonly acSteadyBatteryDrawW: number;
  readonly acBootBatteryDrawW: number;
  readonly steadyCutoffHours: number;
  readonly acCutoffHours: number;
  readonly totalSolarHarvestWh: number;
  readonly points: readonly DischargeCurvePoint[];
}

export interface PoeRunInput {
  readonly injectorV: number;
  readonly lengthFt: number;
  readonly pairMode: PoePairMode;
  readonly dishW: number;
  readonly routerW?: number;
  readonly contactOhm?: number;
  readonly injectorEfficiency?: number;
}

export interface PoeRunResult {
  readonly injectorV: number;
  readonly lengthFt: number;
  readonly pairMode: PoePairMode;
  readonly perPolarityOhmPer1000Ft: number;
  readonly totalLoopOhmPer1000Ft: number;
  readonly loopOhm: number;
  readonly discriminant: number;
  readonly collapsed: boolean;
  readonly exceedsStarlinkMaxV: boolean;
  readonly specCeilingV: number;
  readonly dishV: number | null;
  readonly dropV: number | null;
  readonly currentA: number | null;
  readonly cableLossW: number | null;
  readonly routerW: number;
  readonly poeRailPowerW: number | null;
  readonly directDcStationDrawW: number | null;
  readonly stationDrawW: number | null;
  readonly status: VoltageVerdictStatus;
  readonly verdictLabel: VoltageDropResult['verdictLabel'];
}

export const WIRE_AWG_LIST: readonly WireAwg[] = [20, 18, 16, 14, 12, 10];

export const COPPER_OHM_PER_1000FT: Readonly<
  Record<CopperStandard, Readonly<Record<WireAwg, number>>>
> = {
  '20C_ASTM_B3': {
    20: 10.15,
    18: 6.39,
    16: 4.02,
    14: 2.53,
    12: 1.59,
    10: 0.999,
  },
  '75C_NEC_CH9': {
    20: 12.61,
    18: 7.95,
    16: 4.99,
    14: 3.14,
    12: 1.98,
    10: 1.241,
  },
};

export const COPPER_STANDARDS: Readonly<Record<CopperStandard, CopperStandardMeta>> = {
  '20C_ASTM_B3': {
    id: '20C_ASTM_B3',
    label: '20°C (68°F) ASTM B3 Uncoated Copper',
    shortLabel: '20°C ASTM B3',
    ambientLabel: 'Standard lab baseline (68°F)',
    citation: 'ASTM B3 standard annealed uncoated copper DC resistance at 20°C.',
    ohmPer1000Ft: COPPER_OHM_PER_1000FT['20C_ASTM_B3'],
  },
  '75C_NEC_CH9': {
    id: '75C_NEC_CH9',
    label: '75°C (167°F) NEC Ch. 9 Table 8 Copper',
    shortLabel: '75°C NEC Ch. 9',
    ambientLabel: 'Hot engine bay / summer dashboard (167°F)',
    citation:
      'NEC Chapter 9 Table 8 stranded uncoated copper at 75°C (1.242x thermal/stranding factor over 20°C ASTM B3).',
    ohmPer1000Ft: COPPER_OHM_PER_1000FT['75C_NEC_CH9'],
  },
};

export const CONTACT_PRESETS: Readonly<Record<ContactPresetId, ContactPreset>> = {
  anderson: {
    id: 'anderson',
    ohm: 0.03,
    label: 'Fused Anderson Powerpole / Direct Busbar',
    shortLabel: 'Anderson / Busbar',
    sagBandNote: '0.02–0.04Ω low-loss terminal connection.',
  },
  clean_cig: {
    id: 'clean_cig',
    ohm: 0.15,
    label: 'Clean 12V Cigarette-Lighter Socket',
    shortLabel: 'Clean 12V Cig Socket',
    sagBandNote: '0.15Ω typical automotive spring-contact resistance.',
  },
  worn_cig: {
    id: 'worn_cig',
    ohm: 0.30,
    label: 'Worn / Vibrating 12V Cig Socket',
    shortLabel: 'Worn 12V Cig Socket',
    sagBandNote: '0.15–0.35Ω oxidized or loose plug contact; adds ~1.5V drop at 5A surge.',
  },
};

export const SOURCE_VOLTAGE_PRESETS: readonly SourceVoltagePreset[] = [
  {
    id: 'alternator_14_4',
    voltage: 14.4,
    label: '14.4V Vehicle Alternator Running',
    shortLabel: '14.4V Alternator',
    chemistryNote: 'Active engine-on charging rail.',
  },
  {
    id: 'lifepo4_13_2',
    voltage: 13.2,
    label: '13.2V LiFePO4 (50–90% SoC)',
    shortLabel: '13.2V LiFePO4',
    chemistryNote: 'Flat LiFePO4 plateau across most of the discharge cycle.',
  },
  {
    id: 'low_lfp_agm_12_6',
    voltage: 12.6,
    label: '12.6V Low LiFePO4 / Full AGM Resting',
    shortLabel: '12.6V Low LFP / AGM',
    chemistryNote: '15–20% SoC LiFePO4 knee or 100% charged resting AGM lead-acid.',
  },
  {
    id: 'agm_half_12_2',
    voltage: 12.2,
    label: '12.2V AGM (~50% SoC)',
    shortLabel: '12.2V AGM 50%',
    chemistryNote: 'Half-discharged lead-acid bank; minimal headroom above 12.0V spec.',
  },
  {
    id: 'boost_24_2',
    voltage: 24.2,
    label: '24.2V Step-Up Boost (Victron Orion-Tr 12/24-5)',
    shortLabel: '24.2V Boost',
    chemistryNote: 'Regulated 12V-to-24V isolated boost rail eliminates 12V cable collapse.',
  },
  {
    id: 'poe_48_0',
    voltage: 48.0,
    label: '48.0V Boost / Passive PoE Rail',
    shortLabel: '48.0V PoE Rail',
    chemistryNote: 'Starlink Mini maximum nominal input rail for long cable runs.',
  },
];

export const LOAD_WATT_PRESETS: readonly LoadWattPreset[] = [
  {
    id: 'bypass_14',
    watts: 14,
    label: '14W Bypass Mode Typical',
    shortLabel: '14W Bypass',
    firmwareNote:
      'Disabling internal Wi-Fi trims ~3W vs 17W typical, but re-enabling Wi-Fi requires a 3-second physical pinhole factory reset and external routers add 3–8W.',
  },
  {
    id: 'idle_15',
    watts: 15,
    label: '15W Firmware Idle (2025.12.28 / 2026.01.21)',
    shortLabel: '15W Idle',
    firmwareNote: 'Observed steady idle draw with no active downloads after Jan 2026 firmware.',
  },
  {
    id: 'typical_17',
    watts: 17,
    label: '17W Jan-2026 Typical Light Use',
    shortLabel: '17W Typical',
    firmwareNote: 'Post-Jan-2026 firmware steady field draw with built-in Wi-Fi active.',
  },
  {
    id: 'heavy_25',
    watts: 25,
    label: '25W Heavy Transfer / Spec Floor',
    shortLabel: '25W Heavy',
    firmwareNote: 'Sustained high-throughput traffic and official Starlink PDF lower steady band.',
  },
  {
    id: 'boot_50',
    watts: 50,
    label: '50W Startup & Satellite Search Surge',
    shortLabel: '50W Boot Surge',
    firmwareNote: 'Initialization & acquisition spike (36–50W) that trips weak 65W banks or thin 12V wires.',
  },
  {
    id: 'snow_60',
    watts: 60,
    label: '60W Snow Melt Ceiling',
    shortLabel: '60W Snow Melt',
    firmwareNote: 'Maximum heater load and official Starlink Mini DC input ceiling.',
  },
];

export const PATH_EFFICIENCIES: Readonly<
  Record<
    PowerPathId,
    {
      readonly id: PowerPathId;
      readonly label: string;
      readonly shortLabel: string;
      readonly efficiency: number;
      readonly defaultTareW: number;
      readonly description: string;
    }
  >
> = {
  usb_c_pd: {
    id: 'usb_c_pd',
    label: '100W USB-C PD (20V/5A)',
    shortLabel: 'USB-C PD 100W',
    efficiency: 0.89,
    defaultTareW: 0,
    description:
      '89% net DC-DC conversion; requires official 100W (20V/5A) PD + 5A E-Marker cable for third-party banks.',
  },
  direct_12v: {
    id: 'direct_12v',
    label: 'Direct 12V DC / Anderson',
    shortLabel: 'Direct 12V DC',
    efficiency: 0.90,
    defaultTareW: 0,
    description:
      '90% conversion via regulated 12V port or direct battery busbar; vulnerable to long-wire quadratic voltage sag.',
  },
  boost_24v: {
    id: 'boost_24v',
    label: '12V→24V Step-Up Boost (Orion-Tr)',
    shortLabel: '24V Step-Up',
    efficiency: 0.88,
    defaultTareW: 0,
    description:
      '88% isolated Victron Orion-Tr 12/24-5 boost conversion; stabilizes dish input at 24.2V across long runs.',
  },
  ac_inverter: {
    id: 'ac_inverter',
    label: 'AC Inverter + Wall Brick',
    shortLabel: 'AC Inverter',
    efficiency: 0.82,
    defaultTareW: 10,
    description:
      '82% AC inverter conversion plus 8–15W (10W default) continuous inverter idle tare penalty.',
  },
};

export const VOLTAGE_THRESHOLDS = {
  inSpecMinV: 12.0,
  brownoutCliffV: 11.5,
  empiricalRebootBandV: [11.2, 11.5] as const,
  starlinkMaxV: 48.0,
  usbCPdRequiredW: 100,
  usbCPdVoltageV: 20,
  usbCPdCurrentA: 5,
  officialCarAdapterExemptionW: 60,
  officialCarAdapterExemptionLengthM: 5,
  officialCarAdapterExemptionLengthFt: 16.4,
} as const;

export const POE_CONSTANTS = {
  cat6Awg: 23,
  conductorsPerCat6Cable: 8,
  singleConductorOhmPer1000Ft: 20.36,
  perPolarityOhmPer1000Ft: {
    fourPair: 5.09,
    twoPair: 10.18,
  },
  totalLoopOhmPer1000Ft: {
    fourPair: 10.18,
    twoPair: 20.36,
  },
  starlinkMaxV: 48,
  defaultBoostInjectorEfficiency: 0.88,
  supportedInjectorVoltages: [48, 56] as const,
} as const;

export const PHYSICS_CONSTANTS = {
  modelName: 'Starlink Mini Constant-Power Quadratic Ohm Solver & Runtime Engine',
  license: 'LicenseRef-MITNC-1.0',
  voltageThresholds: VOLTAGE_THRESHOLDS,
  copperStandards: COPPER_STANDARDS,
  copperOhmPer1000Ft: COPPER_OHM_PER_1000FT,
  contactPresets: CONTACT_PRESETS,
  sourceVoltagePresets: SOURCE_VOLTAGE_PRESETS,
  loadWattPresets: LOAD_WATT_PRESETS,
  pathEfficiencies: PATH_EFFICIENCIES,
  defaultAcTareW: 10,
  acTareRangeW: [8, 15] as const,
  chemistryDoD: {
    lifepo4: 0.90,
    lithium: 0.90,
    agm: 0.50,
  },
  poe: POE_CONSTANTS,
} as const;

interface LoopSolveCore {
  readonly discriminant: number;
  readonly collapsed: boolean;
  readonly vDish: number | null;
  readonly dropV: number | null;
  readonly currentA: number | null;
  readonly cableLossW: number | null;
  readonly sourceDrawW: number | null;
  readonly status: VoltageVerdictStatus;
  readonly verdictLabel: VoltageDropResult['verdictLabel'];
}

function classifyVoltage(vDish: number | null, collapsed: boolean): {
  status: VoltageVerdictStatus;
  verdictLabel: VoltageDropResult['verdictLabel'];
} {
  if (collapsed || vDish === null) {
    return {
      status: 'FAIL',
      verdictLabel: 'FAIL — BROWNOUT / COLLAPSE',
    };
  }
  if (vDish >= VOLTAGE_THRESHOLDS.inSpecMinV) {
    return {
      status: 'PASS',
      verdictLabel: 'PASS — IN SPEC',
    };
  }
  if (vDish >= VOLTAGE_THRESHOLDS.brownoutCliffV) {
    return {
      status: 'WARN',
      verdictLabel: 'OUT-OF-SPEC WARNING',
    };
  }
  return {
    status: 'FAIL',
    verdictLabel: 'FAIL — BROWNOUT / REBOOT LOOP',
  };
}

function solveLoopCore(vSrc: number, dishW: number, loopOhm: number): LoopSolveCore {
  const safeVSrc = Math.max(0, vSrc);
  const safeDishW = Math.max(0, dishW);
  const safeLoopOhm = Math.max(0, loopOhm);
  const discriminant = safeVSrc * safeVSrc - 4 * safeDishW * safeLoopOhm;

  if (discriminant < 0) {
    const verdict = classifyVoltage(null, true);
    return {
      discriminant,
      collapsed: true,
      vDish: null,
      dropV: null,
      currentA: null,
      cableLossW: null,
      sourceDrawW: null,
      ...verdict,
    };
  }

  const vDish =
    safeDishW === 0 ? safeVSrc : (safeVSrc + Math.sqrt(discriminant)) / 2;
  const dropV = safeVSrc - vDish;
  const currentA = vDish > 0 ? safeDishW / vDish : 0;
  const cableLossW = currentA * currentA * safeLoopOhm;
  const sourceDrawW = safeDishW + cableLossW;
  const verdict = classifyVoltage(vDish, false);

  return {
    discriminant,
    collapsed: false,
    vDish,
    dropV,
    currentA,
    cableLossW,
    sourceDrawW,
    ...verdict,
  };
}

export function solveConstantPowerVoltageDrop(
  input: VoltageDropInput,
): VoltageDropResult {
  const standard: CopperStandard = input.standard ?? '20C_ASTM_B3';
  const lengthFt = Math.max(0, input.lengthFt);
  const contactOhm = Math.max(0, input.contactOhm);
  const ohmPer1000Ft = COPPER_OHM_PER_1000FT[standard][input.awg];
  const wireOhm = 2 * lengthFt * (ohmPer1000Ft / 1000);
  const loopOhm = wireOhm + contactOhm;
  const core = solveLoopCore(input.vSrc, input.dishW, loopOhm);

  return {
    vSrc: input.vSrc,
    dishW: input.dishW,
    loopOhm,
    wireOhm,
    contactOhm,
    ...core,
  };
}

function maxLoopOhmForTarget(vSrc: number, dishW: number, targetMinV: number): number {
  if (dishW <= 0) {
    return Number.POSITIVE_INFINITY;
  }
  if (vSrc < targetMinV) {
    return 0;
  }
  const rCollapse = (vSrc * vSrc) / (4 * dishW);
  // Upper quadratic root decreases monotonically from vSrc down to vSrc / 2.
  // If targetMinV < vSrc / 2, the circuit collapses before reaching targetMinV.
  if (targetMinV < vSrc / 2) {
    return rCollapse;
  }
  return (targetMinV * (vSrc - targetMinV)) / dishW;
}

function loopOhmToWireFeet(
  maxLoopOhm: number,
  contactOhm: number,
  ohmPer1000Ft: number,
): number {
  if (!Number.isFinite(maxLoopOhm)) {
    return Number.POSITIVE_INFINITY;
  }
  const remainingWireOhm = maxLoopOhm - Math.max(0, contactOhm);
  if (remainingWireOhm <= 0) {
    return 0;
  }
  return (remainingWireOhm * 1000) / (2 * ohmPer1000Ft);
}

export function computeMaxSafeFeet(
  vSrc: number,
  dishW: number,
  awg: WireAwg,
  contactOhm: number,
  standard: CopperStandard = '20C_ASTM_B3',
  targetMinV: number = VOLTAGE_THRESHOLDS.inSpecMinV,
): MaxSafeFeetResult {
  const ohmPer1000Ft = COPPER_OHM_PER_1000FT[standard][awg];
  const safeContactOhm = Math.max(0, contactOhm);

  const targetLoopOhm = maxLoopOhmForTarget(vSrc, dishW, targetMinV);
  const inSpecLoopOhm = maxLoopOhmForTarget(
    vSrc,
    dishW,
    VOLTAGE_THRESHOLDS.inSpecMinV,
  );
  const brownoutLoopOhm = maxLoopOhmForTarget(
    vSrc,
    dishW,
    VOLTAGE_THRESHOLDS.brownoutCliffV,
  );
  const collapseLoopOhm = dishW <= 0 ? Number.POSITIVE_INFINITY : (vSrc * vSrc) / (4 * dishW);

  return {
    targetMinV,
    maxFeet: loopOhmToWireFeet(targetLoopOhm, safeContactOhm, ohmPer1000Ft),
    inSpec12VFeet: loopOhmToWireFeet(inSpecLoopOhm, safeContactOhm, ohmPer1000Ft),
    brownout115VFeet: loopOhmToWireFeet(brownoutLoopOhm, safeContactOhm, ohmPer1000Ft),
    collapseFeet: loopOhmToWireFeet(collapseLoopOhm, safeContactOhm, ohmPer1000Ft),
    maxLoopOhm: targetLoopOhm,
  };
}

export function buildAllGaugeVoltageDropCurves(
  vSrc: number,
  dishW: number,
  contactOhm: number,
  standard: CopperStandard = '20C_ASTM_B3',
  lengthsFt: readonly number[] = Array.from({ length: 21 }, (_, idx) => idx * 5),
): readonly GaugeSweepSeries[] {
  return WIRE_AWG_LIST.map((awg) => ({
    awg,
    ohmPer1000Ft: COPPER_OHM_PER_1000FT[standard][awg],
    maxSafe: computeMaxSafeFeet(vSrc, dishW, awg, contactOhm, standard),
    points: lengthsFt.map((lengthFt) => ({
      lengthFt,
      result: solveConstantPowerVoltageDrop({
        vSrc,
        dishW,
        lengthFt,
        awg,
        contactOhm,
        standard,
      }),
    })),
  }));
}

export function computePathDrawW(
  dishW: number,
  path: PowerPathId,
  acTareW: number = PHYSICS_CONSTANTS.defaultAcTareW,
): number {
  const safeDishW = Math.max(0, dishW);
  const eff = PATH_EFFICIENCIES[path].efficiency;
  if (path === 'ac_inverter') {
    return safeDishW / eff + Math.max(0, acTareW);
  }
  return safeDishW / eff;
}

export function computeBatteryRuntime(
  input: RuntimeCalculationInput,
): RuntimeCalculationResult {
  const acTareW = input.acTareW ?? PHYSICS_CONSTANTS.defaultAcTareW;
  const usableWh = Math.max(0, input.capacityWh) * Math.max(0, Math.min(1, input.usablePct));
  const pathEfficiency = PATH_EFFICIENCIES[input.path].efficiency;
  const batteryDrawW = computePathDrawW(input.dishW, input.path, acTareW);
  const runtimeHours = batteryDrawW > 0 ? usableWh / batteryDrawW : 0;

  const pdDrawW = computePathDrawW(input.dishW, 'usb_c_pd', acTareW);
  const pdRuntimeHours = pdDrawW > 0 ? usableWh / pdDrawW : 0;
  const acInverterDrawW = computePathDrawW(input.dishW, 'ac_inverter', acTareW);
  const acInverterRuntimeHours = acInverterDrawW > 0 ? usableWh / acInverterDrawW : 0;
  const acPenaltyPctVsPd =
    pdRuntimeHours > 0 ? (1 - acInverterRuntimeHours / pdRuntimeHours) * 100 : 0;

  return {
    capacityWh: input.capacityWh,
    usablePct: input.usablePct,
    usableWh,
    dishW: input.dishW,
    path: input.path,
    pathEfficiency,
    acTareW,
    batteryDrawW,
    runtimeHours,
    acInverterDrawW,
    acInverterRuntimeHours,
    acPenaltyPctVsPd,
  };
}

function buildSolarHarvestByHour(
  solarPanelW: number,
  solarPeakHours: number,
  solarEfficiency: number,
  solarStartHour: number,
  solarDurationHours: number,
): readonly number[] {
  const rawWeights: number[] = [];
  let weightSum = 0;

  for (let hour = 1; hour <= 24; hour += 1) {
    if (solarPanelW <= 0 || hour <= solarStartHour || hour > solarStartHour + solarDurationHours) {
      rawWeights.push(0);
      continue;
    }
    const midHour = hour - 0.5;
    const u = (midHour - solarStartHour) / solarDurationHours;
    if (u <= 0 || u >= 1) {
      rawWeights.push(0);
      continue;
    }
    const w = Math.sin(Math.PI * u);
    rawWeights.push(w);
    weightSum += w;
  }

  if (weightSum <= 0 || solarPanelW <= 0) {
    return rawWeights.map(() => 0);
  }

  const targetTotalHarvestWh = solarPanelW * solarPeakHours * solarEfficiency;
  return rawWeights.map((w) => (w / weightSum) * targetTotalHarvestWh);
}

export function build24hDischargeSeries(
  input: DischargeSeriesInput,
): DischargeSeriesResult {
  const acTareW = input.acTareW ?? PHYSICS_CONSTANTS.defaultAcTareW;
  const effectiveBootSurgeW = Math.max(input.bootSurgeW ?? 50, input.dishW);
  const solarPanelW = input.solarPanelW ?? 0;
  const solarPeakHours = input.solarPeakHours ?? 4.5;
  const solarEfficiency = input.solarEfficiency ?? 0.85;
  const solarStartHour = input.solarStartHour ?? 2;
  const solarDurationHours = input.solarDurationHours ?? 10;

  const usableWh = Math.max(0, input.capacityWh) * Math.max(0, Math.min(1, input.usablePct));
  const steadyBatteryDrawW = computePathDrawW(input.dishW, input.path, acTareW);
  const bootBatteryDrawW = computePathDrawW(effectiveBootSurgeW, input.path, acTareW);
  const acSteadyBatteryDrawW = computePathDrawW(input.dishW, 'ac_inverter', acTareW);
  const acBootBatteryDrawW = computePathDrawW(effectiveBootSurgeW, 'ac_inverter', acTareW);
  const solarByHour = buildSolarHarvestByHour(
    solarPanelW,
    solarPeakHours,
    solarEfficiency,
    solarStartHour,
    solarDurationHours,
  );

  const points: DischargeCurvePoint[] = [];
  let currentWh = usableWh;
  let currentAcWh = usableWh;
  let steadyCutoffHours = steadyBatteryDrawW > 0 ? usableWh / steadyBatteryDrawW : 24;
  let acCutoffHours = acSteadyBatteryDrawW > 0 ? usableWh / acSteadyBatteryDrawW : 24;
  let totalSolarHarvestWh = 0;
  let steadyCutoffFound = false;
  let acCutoffFound = false;

  for (let hour = 0; hour <= 24; hour += 1) {
    if (hour === 0) {
      points.push({
        hour: 0,
        loadW: effectiveBootSurgeW,
        batteryDrawW: bootBatteryDrawW,
        solarInputW: 0,
        netDrawW: bootBatteryDrawW,
        remainingWh: usableWh,
        remainingPct: usableWh > 0 ? 100 : 0,
        acBatteryDrawW: acBootBatteryDrawW,
        acRemainingWh: usableWh,
        acRemainingPct: usableWh > 0 ? 100 : 0,
      });
      continue;
    }

    const solarInputW = solarByHour[hour - 1] ?? 0;
    totalSolarHarvestWh += solarInputW;

    const netDrawW = steadyBatteryDrawW - solarInputW;
    const prevWh = currentWh;
    const nextWhRaw = prevWh - netDrawW;
    if (!steadyCutoffFound && prevWh > 0 && nextWhRaw <= 0) {
      const fraction = netDrawW > 0 ? prevWh / netDrawW : 1;
      steadyCutoffHours = hour - 1 + Math.max(0, Math.min(1, fraction));
      steadyCutoffFound = true;
    }
    currentWh = Math.max(0, Math.min(usableWh, nextWhRaw));

    const acNetDrawW = acSteadyBatteryDrawW - solarInputW;
    const prevAcWh = currentAcWh;
    const nextAcWhRaw = prevAcWh - acNetDrawW;
    if (!acCutoffFound && prevAcWh > 0 && nextAcWhRaw <= 0) {
      const fraction = acNetDrawW > 0 ? prevAcWh / acNetDrawW : 1;
      acCutoffHours = hour - 1 + Math.max(0, Math.min(1, fraction));
      acCutoffFound = true;
    }
    currentAcWh = Math.max(0, Math.min(usableWh, nextAcWhRaw));

    points.push({
      hour,
      loadW: input.dishW,
      batteryDrawW: steadyBatteryDrawW,
      solarInputW,
      netDrawW,
      remainingWh: currentWh,
      remainingPct: usableWh > 0 ? (currentWh / usableWh) * 100 : 0,
      acBatteryDrawW: acSteadyBatteryDrawW,
      acRemainingWh: currentAcWh,
      acRemainingPct: usableWh > 0 ? (currentAcWh / usableWh) * 100 : 0,
    });
  }

  return {
    usableWh,
    steadyBatteryDrawW,
    bootBatteryDrawW,
    acSteadyBatteryDrawW,
    acBootBatteryDrawW,
    steadyCutoffHours:
      solarPanelW === 0
        ? steadyBatteryDrawW > 0
          ? usableWh / steadyBatteryDrawW
          : 0
        : steadyCutoffFound
          ? steadyCutoffHours
          : Number.POSITIVE_INFINITY,
    acCutoffHours:
      solarPanelW === 0
        ? acSteadyBatteryDrawW > 0
          ? usableWh / acSteadyBatteryDrawW
          : 0
        : acCutoffFound
          ? acCutoffHours
          : Number.POSITIVE_INFINITY,
    totalSolarHarvestWh,
    points,
  };
}

export function solvePoeRun(input: PoeRunInput): PoeRunResult {
  const lengthFt = Math.max(0, input.lengthFt);
  const contactOhm = Math.max(0, input.contactOhm ?? 0);
  const routerW = Math.max(0, input.routerW ?? 0);
  const injectorEfficiency = input.injectorEfficiency ?? POE_CONSTANTS.defaultBoostInjectorEfficiency;
  const perPolarityOhmPer1000Ft =
    input.pairMode === '4_pair'
      ? POE_CONSTANTS.perPolarityOhmPer1000Ft.fourPair
      : POE_CONSTANTS.perPolarityOhmPer1000Ft.twoPair;
  const totalLoopOhmPer1000Ft =
    input.pairMode === '4_pair'
      ? POE_CONSTANTS.totalLoopOhmPer1000Ft.fourPair
      : POE_CONSTANTS.totalLoopOhmPer1000Ft.twoPair;

  // totalLoopOhmPer1000Ft already accounts for both positive and negative polarities round-trip.
  const loopOhm = lengthFt * (totalLoopOhmPer1000Ft / 1000) + contactOhm;
  const core = solveLoopCore(input.injectorV, input.dishW, loopOhm);
  const exceedsStarlinkMaxV =
    core.vDish !== null && core.vDish > POE_CONSTANTS.starlinkMaxV;
  const status: VoltageVerdictStatus = exceedsStarlinkMaxV ? 'WARN' : core.status;
  const verdictLabel: VoltageDropResult['verdictLabel'] = exceedsStarlinkMaxV
    ? 'OUT-OF-SPEC WARNING'
    : core.verdictLabel;
  const poeRailPowerW =
    core.cableLossW !== null ? input.dishW + core.cableLossW : null;
  const directDcStationDrawW =
    poeRailPowerW !== null ? poeRailPowerW + routerW : null;
  const stationDrawW =
    poeRailPowerW !== null && injectorEfficiency > 0
      ? poeRailPowerW / injectorEfficiency + routerW
      : null;

  return {
    injectorV: input.injectorV,
    lengthFt,
    pairMode: input.pairMode,
    perPolarityOhmPer1000Ft,
    totalLoopOhmPer1000Ft,
    loopOhm,
    discriminant: core.discriminant,
    collapsed: core.collapsed,
    exceedsStarlinkMaxV,
    specCeilingV: POE_CONSTANTS.starlinkMaxV,
    dishV: core.vDish,
    dropV: core.dropV,
    currentA: core.currentA,
    cableLossW: core.cableLossW,
    routerW,
    poeRailPowerW,
    directDcStationDrawW,
    stationDrawW,
    status,
    verdictLabel,
  };
}

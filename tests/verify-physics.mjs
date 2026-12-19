import assert from 'node:assert/strict';
import {
  CONTACT_PRESETS,
  computeBatteryRuntime,
  solveConstantPowerVoltageDrop,
  solvePoeRun,
} from '../src/physics.ts';

// 1. Constant-power quadratic collapse: 12.6V, 50ft 18 AWG, worn cig socket (0.30 ohm) @ 50W boot
const collapse = solveConstantPowerVoltageDrop({
  vSrc: 12.6,
  dishW: 50,
  lengthFt: 50,
  awg: 18,
  contactOhm: CONTACT_PRESETS.worn_cig.ohm,
  standard: '20C_ASTM_B3',
});
assert.equal(collapse.collapsed, true);
assert.equal(collapse.status, 'FAIL');
assert.ok(Math.abs(collapse.loopOhm - 0.939) < 0.001);
assert.ok(collapse.discriminant < 0);

// 2. 24.2V Victron Orion-Tr boost fix over same 50ft 18 AWG Anderson lead
const boost = solveConstantPowerVoltageDrop({
  vSrc: 24.2,
  dishW: 50,
  lengthFt: 50,
  awg: 18,
  contactOhm: CONTACT_PRESETS.anderson.ohm,
  standard: '20C_ASTM_B3',
});
assert.equal(boost.collapsed, false);
assert.equal(boost.status, 'PASS');
assert.ok(boost.vDish > 22.0);

// 3. 2026 firmware battery runtime: 288Wh LiFePO4 (90% DoD = 259.2Wh usable) USB-C PD (89%) vs AC Inverter (82% + 10W tare)
const pd17 = computeBatteryRuntime({ capacityWh: 288, usablePct: 0.9, dishW: 17, path: 'usb_c_pd' });
const ac17 = computeBatteryRuntime({ capacityWh: 288, usablePct: 0.9, dishW: 17, path: 'ac_inverter', acTareW: 10 });
assert.equal(pd17.runtimeHours.toFixed(1), '13.6');
assert.equal(ac17.runtimeHours.toFixed(1), '8.4');
assert.equal(ac17.batteryDrawW.toFixed(1), '30.7');

// 4. Cat6 23 AWG PoE @ 100ft: 4-Pair (10.18 ohm/kft loop = 1.018 ohm) vs 2-Pair (20.36 ohm/kft = 2.036 ohm)
const poe4 = solvePoeRun({ injectorV: 48, lengthFt: 100, pairMode: '4_pair', dishW: 50 });
const poe2 = solvePoeRun({ injectorV: 48, lengthFt: 100, pairMode: '2_pair', dishW: 50 });
assert.equal(poe4.loopOhm.toFixed(3), '1.018');
assert.equal(poe4.dishV.toFixed(2), '46.92');
assert.equal(poe2.loopOhm.toFixed(3), '2.036');
assert.equal(poe2.dishV.toFixed(2), '45.78');

console.log('All Starlink Mini physics tests PASSED:', {
  collapseLoopOhm: collapse.loopOhm.toFixed(3),
  collapseDiscriminant: collapse.discriminant.toFixed(2),
  boostDishV: boost.vDish.toFixed(2),
  pd17Hours: pd17.runtimeHours.toFixed(2),
  ac17Hours: ac17.runtimeHours.toFixed(2),
  poe4BootV: poe4.dishV.toFixed(2),
  poe2BootV: poe2.dishV.toFixed(2),
});

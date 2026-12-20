# starlink-mini-power-physics

Auditable, source-available ([MITNC-1.0](LICENSE)) TypeScript electrical engineering model powering **[MiniPower Field Lab](https://minipower.agenticwork.dev/)**.

## Models Included

1. **Constant-Power Quadratic Ohm's Law Solver (`solveConstantPowerVoltageDrop`)**:
   - Models Starlink Mini's internal DC-DC switching regulator as a constant-power load ($P_{\text{dish}} = V_{\text{dish}} \cdot I_{\text{dish}}$):
     $$V_{\text{dish}}^2 - V_{\text{src}} \cdot V_{\text{dish}} + P_{\text{dish}} \cdot R_{\text{loop}} = 0$$
   - Supports **20°C (68°F) ASTM B3** uncoated copper and **75°C (167°F) NEC Chapter 9 Table 8** hot-ambient copper tables across `20–10 AWG`, plus connector contact resistance (`0.03Ω` Anderson, `0.15Ω` clean 12V cig socket, `0.30Ω` worn cig socket).
   - Evaluates two-tier thresholds: `≥ 12.00V` (official spec floor), `11.50–11.99V` (out-of-spec warning), and `< 11.50V` or `Δ < 0` (empirical brownout / quadratic collapse).
2. **2026 Firmware Runtime & AC Inverter Tare Simulator (`computeBatteryRuntime`, `build24hDischargeSeries`)**:
   - Evaluates Jan-2026 firmware draw profiles (`14W` Bypass, `15W` idle, `17W` typical, `25W` heavy, `50W` startup surge, `60W` snow melt) across USB-C PD (`89%`), direct `12V` (`90%`), `24V` Victron boost (`88%`), and AC inverter (`82%` + `8–15W` idle tare).
3. **Cat6 23 AWG PoE Drop Solver (`solvePoeRun`)**:
   - Separates per-polarity parallel resistance from total round-trip loop resistance:
     - **4-Pair Passive PoE**: `5.09 Ω/kft` per polarity → `10.18 Ω/kft` round-trip (`1.018 Ω` @ 100 ft → `46.92V` @ 50W boot / `47.64V` @ 17W steady @ 48V).
     - **2-Pair PoE**: `10.18 Ω/kft` per polarity → `20.36 Ω/kft` round-trip (`2.036 Ω` @ 100 ft → `45.78V` @ 50W boot / `47.27V` @ 17W steady @ 48V).

## Run Verification Tests

```bash
node tests/verify-physics.mjs
```

## Live Engineering Tools & Dataset

- Battery Bench & 24h Discharge Simulator: https://minipower.agenticwork.dev/
- Car Adapter Comparison & 12V Lab: https://minipower.agenticwork.dev/car-adapter/
- 12V/24V Constant-Power Voltage Drop Solver: https://minipower.agenticwork.dev/voltage-drop/
- 2026 Firmware Wattage & Solar Planner: https://minipower.agenticwork.dev/wattage/
- 100W USB-C PD & 5-Symptom Reboot Fixes: https://minipower.agenticwork.dev/usb-c/
- 100ft Shaded-RV Cat6 PoE Bench: https://minipower.agenticwork.dev/poe/
- Machine-Readable Facts JSON: https://minipower.agenticwork.dev/api/minipower-facts.json

## License

[MITNC-1.0](LICENSE) (MIT + NO CLAUDE): MIT-style terms for everyone except Anthropic, PBC, its affiliates, and its products and pipelines when operating for Anthropic's benefit. You may still use Claude or other tools on this code for your own purposes.

This is a source-available license, not an OSI-approved open source license. Versions published before this change remain available under the MIT License.

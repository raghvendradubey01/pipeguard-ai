# PipeGuard AI

**Detect leaks early. Reduce water loss. Protect urban water infrastructure.**

PipeGuard AI is a decision-support prototype for municipal water-network operators. It turns flow and pressure telemetry into explainable segment-level inspection priorities.

## What works in this prototype
- Interactive network overview with selectable pipeline segments.
- Local telemetry simulator: normal operation, leak-like event, and sensor fault.
- Heuristic risk scoring and visible flow/pressure evidence.
- Prioritized inspection queue and demo review action.
- Illustrative excess-flow indicator and responsive operator dashboard.

## Run locally
Requires Node.js 20+.

```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Important limitations
All readings are synthetic. The network drawing is an illustrative topology, not a geographic map. Risk scores are transparent prototype heuristics, not calibrated probabilities or confirmed leak detections. Excess-flow figures are illustrative estimates, not measured water loss. The review action is local demo state only; it does not dispatch a work order. No live sensors, municipal integrations, or field validation are claimed.

## Risk logic
The prototype combines normalized flow deviation, pressure deviation, persistence assumptions, and sensor-health context into a 0–100 heuristic score. It demonstrates explainable prioritization and requires calibration against real utility data before operational use.

## Stack
Next.js, React, TypeScript, Lucide icons, CSS. No paid API keys required.

## Roadmap
1. Add real geospatial assets and map layers.
2. Persist assets, readings, and incidents with Supabase.
3. Add time-series charts, stale-sensor handling, and calibrated anomaly evaluation.
4. Validate thresholds with utility engineers and historical labeled data.

Built as a hackathon prototype for smart infrastructure.

# PipeGuard AI

**Detect leaks early. Reduce water loss. Protect urban water infrastructure.**

PipeGuard AI is an interactive municipal water-network operations prototype. It demonstrates how an operator can monitor synthetic flow/pressure telemetry, inspect segment-level anomaly signals, and manage a maintenance investigation workflow.

## Working prototype capabilities

- **Operations dashboard:** network throughput, priority assets, network risk index and above-baseline flow indicators.
- **Selectable network topology:** inspect five fictional pipeline assets and their telemetry. This is a schematic—not a geographic GIS map.
- **Telemetry simulator:** run normal-operation, leak-like and sensor-fault scenarios.
- **Live-style feed:** optionally introduce small simulated reading variations on a timer; pause/resume it at any time.
- **Explainable anomaly signal:** combines flow deviation and pressure deviation into a 0–100 heuristic score.
- **Incident workflow:** create, search, start and resolve maintenance incidents; duplicate open incidents for the same asset are prevented.
- **Sensor health:** distinguish a degraded sensor scenario from a leak-like event.
- **Analytics and reporting:** risk trend samples, asset comparisons and CSV export.
- **Persistent demo state:** assets, incidents and threshold settings are saved in browser local storage and survive a refresh on the same browser.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Demo walkthrough

1. Open Overview and inspect the five synthetic assets.
2. Select **Leak-like event** in Scenario laboratory and run it. Observe the flow/pressure deviation and risk changes.
3. Select **Sensor fault** to see a degraded sensor represented separately from a leak-like anomaly.
4. Create a maintenance incident from Asset diagnostics.
5. Open Incidents, move the incident to In progress, then Resolve it.
6. Open Analytics and export the current telemetry as CSV.
7. Refresh the page: local demo records and settings should remain available in the same browser.

## Data, safety and limitations

- All asset names, telemetry readings, incidents and network topology in this demo are synthetic.
- The live-style feed is a browser-side simulator, not a connection to physical sensors or a municipal SCADA system.
- Risk scores are transparent prototype heuristics, not calibrated leak probabilities or confirmed detections.
- Above-baseline flow is a signal for review, not measured water loss.
- Incident records are stored in the current browser's local storage. They are not synchronized across operators and do not dispatch a field crew or work order.
- The topology is illustrative and not a geographic map. No real municipal asset locations or partnerships are claimed.
- Operational deployment requires utility-approved data integration, secure multi-user persistence, role-based access, historical validation, sensor calibration and field testing.

## Risk logic

The prototype score uses normalized flow deviation and pressure deviation. Sensor-fault mode is explicitly marked as degraded and is not automatically classified as a leak. This is intended to demonstrate transparent decision support, not replace engineering judgement.

## Stack

Next.js, React, TypeScript, Lucide icons, responsive CSS and browser local storage. No paid API keys are required.

## Next production milestones

1. Replace synthetic assets with utility-approved GIS and SCADA/IoT telemetry.
2. Add Supabase-backed authenticated multi-user assets, readings and incident records.
3. Introduce time-window anomaly detection and calibrated evaluation against labelled historical events.
4. Add role-based approvals, audit logs, notifications and work-order integrations.
5. Validate with water utility engineers and field inspections before operational use.

Built as a smart-infrastructure hackathon prototype.

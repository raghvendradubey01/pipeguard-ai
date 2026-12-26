# Product scope

## User
Municipal water-network operator or maintenance planner.

## Core workflow
Review network health → select elevated-risk segment → inspect flow/pressure evidence → review limitations → record inspection status.

## MVP
- Segment overview and status.
- Normal, leak-like, and sensor-fault telemetry scenarios.
- Explainable heuristic risk score.
- Prioritized inspection queue.
- Explicit simulation and uncertainty disclosure.

## Out of scope
Live municipal connectivity, automated valve control, confirmed leak localization, engineering-certified failure prediction, and production multi-city deployment.

## Success criteria
Normal readings remain low risk; correlated sustained flow imbalance and pressure drop raise priority; sensor faults are not automatically classified as leaks; evidence and limitations are visible.

# Architecture

Browser UI (Next.js) → local deterministic simulator → telemetry feature calculation → heuristic risk score → operator prioritization.

The MVP intentionally keeps simulation and scoring in the client so it runs without API keys or infrastructure setup. A future backend can persist pipelines, sensors, readings, and incidents in Supabase/PostgreSQL.

## Safety and reliability principles
- An anomaly is evidence for investigation, not proof of a leak.
- Missing or faulty sensor data must be distinguished from network events.
- Scores must remain explainable and explicitly uncalibrated until validated.
- No automated physical control or valve actuation.

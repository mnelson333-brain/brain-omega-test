# Lab Results Intake API

Endpoint for the lab integration team. One record per blood draw.

## Ingest a result

`POST /api/lab-results`

Auth: send header `X-API-Key: <key>` (key = value of the `LAB_API_KEY` environment secret). An admin browser session also works.

Body (JSON, all fields required):

```json
{
  "patientId": "SM-1001",
  "patientName": "Sarah Mitchell",
  "collectedAt": "2026-04-15",
  "dha": 3.1,
  "epa": 1.1,
  "o3Index": 5.2,
  "aaEpa": 8.4,
  "o6O3": 5.9,
  "oleic": 22.0
}
```

- `collectedAt` — sample collection date, `YYYY-MM-DD`
- `dha`, `epa`, `o3Index`, `oleic` — percent of total RBC fatty acids
- `aaEpa` — AA:EPA ratio; `o6O3` — Omega-6:Omega-3 ratio

Returns `201` with the stored record, `401` on bad key, `400` on invalid data.

## Read results

`GET /api/lab-results?patientId=SM-1001` — all results for a patient, oldest first. Same auth as ingest: `X-API-Key` header or an admin session (the report page uses the viewer's admin session).

## Report rendering

The customer report picks the patient via URL: `.../Report?patient=<patientId>` (defaults to SM-1001). The latest result drives scores/statuses; the full history drives the trend charts. The Brain Omega Score is computed from the six markers using weights: DHA 56%, EPA 10%, Omega-3 Index 10%, AA:EPA 8%, Omega-6/Omega-3 8%, Oleic 8%.

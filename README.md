# Sentinel — Cybersecurity SLM Frontend

A standalone React + Vite frontend prototype for a cybersecurity code-review assistant.

## Requirements
- Node.js 20+ recommended
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Current status
This is a frontend-only prototype. It uses `src/services/analysisApi.js` to return a clearly labelled mock response. It does **not** connect to a model, execute uploaded code, or perform a real vulnerability scan.

## Planned backend integration
Keep the UI independent of model internals. Agree on an API contract with the backend collaborator, then replace the mock implementation in `src/services/analysisApi.js` with a `fetch()` call.

Suggested request:
```json
{
  "project_name": "Example Project",
  "files": [{"path": "database.py", "content": "..."}],
  "analysis_type": "security_review"
}
```

Suggested response:
```json
{
  "scan_id": "scan-001",
  "status": "completed",
  "findings": [{
    "id": "finding-001",
    "title": "Potential unsafe SQL query construction",
    "severity": "high",
    "confidence": 0.91,
    "file": "database.py",
    "line_start": 12,
    "line_end": 14,
    "description": "...",
    "evidence": "...",
    "impact": "...",
    "remediation": "..."
  }]
}
```

The exact schema should be agreed with the backend owner before integration. Treat model findings as hypotheses that require verification, not confirmed vulnerabilities.

## Suggested next milestones
1. Agree on API request/response schema.
2. Add project/file selection and multi-file input.
3. Add streaming responses and scan progress if supported by the backend.
4. Add scan history and finding review states.
5. Add report export.
6. Add authentication and server-side access controls before exposing it beyond local development.

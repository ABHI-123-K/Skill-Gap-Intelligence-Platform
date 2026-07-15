# Skill Gap Intelligence Platform

This repository implements the backend foundation for an AI-powered skill gap intelligence platform with only Layer 1 (Data Ingestion) and Layer 2 (Skill Extraction) functionality enabled.

## Purpose

The service exposes REST APIs for collecting candidate profile data from GitHub, resumes, LeetCode, Codeforces, and LinkedIn, then normalizes and extracts a canonical skill vector.

## Layers implemented

- Layer 1: Data ingestion and standardization
- Layer 2: Skill extraction and normalization

## Folder structure

- src/controllers: request handlers
- src/routes: API routing
- src/services/github: GitHub ingestion
- src/services/resume: resume parsing
- src/services/leetcode: LeetCode ingestion
- src/services/codeforces: Codeforces ingestion
- src/services/linkedin: LinkedIn manual submission
- src/services/groq: Groq extraction integration
- src/services/skills: skill normalization and deduplication
- src/taxonomy: canonical skill taxonomy
- src/utils: logging and normalization helpers

## API endpoints

- POST /api/github/fetch
- POST /api/resume/upload
- POST /api/leetcode/fetch
- POST /api/codeforces/fetch
- POST /api/linkedin/submit
- POST /api/skills/extract
- GET /api/skills/:userId

## Request and response shapes

### GitHub fetch
Request body:
```json
{
  "username": "octocat"
}
```

Response:
```json
{
  "github": {
    "profile": {}
  }
}
```

### Resume upload
Use multipart form-data with a field named file.

Response:
```json
{
  "resume": {
    "fileName": "cv.pdf",
    "mimeType": "application/pdf",
    "rawText": "...",
    "wordCount": 120
  }
}
```

### LinkedIn submit
Request body:
```json
{
  "summary": "Senior backend engineer with Python and Node.js experience"
}
```

### Skill extraction
Request body:
```json
{
  "userId": "user-123",
  "payload": {
    "github": {},
    "resume": {},
    "leetcode": {},
    "codeforces": {},
    "linkedin": {}
  }
}
```

Response:
```json
{
  "userId": "user-123",
  "extractedAt": "2026-07-15T00:00:00.000Z",
  "skills": [
    {
      "skill": "Python",
      "category": "Programming Language",
      "evidence_source": ["Resume", "GitHub"],
      "strength": 0.93,
      "recency": "2026-07-15"
    }
  ],
  "sourceSummary": {
    "github": true,
    "resume": true,
    "leetcode": true,
    "codeforces": true,
    "linkedin": true
  }
}
```

## Environment variables

Copy .env.example to .env and set:

- PORT
- GROQ_API_KEY
- GROQ_MODEL
- REQUEST_TIMEOUT_MS
- ENABLE_EXTERNAL_APIS

## Setup

```bash
npm install
npm run build
npm run dev
```

# API Reference

## Base URL

http://localhost:3000

## Endpoints

### POST /api/github/fetch
Collects GitHub profile and repository data for the provided username.

Request body:
```json
{ "username": "octocat" }
```

Response:
```json
{ "github": { "profile": {} } }
```

### POST /api/resume/upload
Accepts a PDF or DOCX file and extracts raw text.

Request: multipart form-data with file field.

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

### POST /api/leetcode/fetch
Returns a standardized LeetCode profile payload.

### POST /api/codeforces/fetch
Returns a standardized Codeforces payload.

### POST /api/linkedin/submit
Accepts a pasted LinkedIn profile summary.

### POST /api/skills/extract
Consumes the unified Layer 1 JSON structure and returns a normalized skill vector.

### GET /api/skills/:userId
Returns the stored skill vector metadata for the supplied user ID.

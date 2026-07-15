# Architecture

## Overview

The platform backend is organized into a layered architecture with clear separation between ingestion, extraction, and transport concerns.

## Layer 1: Data Ingestion

- GitHub ingestion via GitHub REST API
- Resume ingestion via PDF and DOCX parsing
- LeetCode and Codeforces ingestion via standardized service adapters
- LinkedIn ingestion via manual text submission only

All ingestion services return a consistent unified JSON object with top-level keys for github, resume, leetcode, codeforces, and linkedin.

## Layer 2: Skill Extraction

- Canonical skill taxonomy lookup
- Normalization and deduplication
- Optional Groq integration for stronger structured extraction
- Standardized skill objects with category, evidence source, strength, and recency

## Design principles

- SOLID principles
- Strong TypeScript typing
- Modular controllers/services/routes
- Centralized error handling
- Input validation with Zod

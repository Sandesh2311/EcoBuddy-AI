# Security Hardening Notes

## Overview
This document summarizes the security hardening improvements made to the AshX Carbon app.

## Input Validation
- User-provided chat prompts are sanitized before being sent to the Gemini API.
- Assessment form values are validated and clamped to expected numeric and enumerated ranges.
- Persisted state loaded from `localStorage` is sanitized before restoring application state.
- Chat input is capped in length and strips control characters to reduce injection and malformed input risk.

## AI Request Safety
- Gemini API requests now use a timeout wrapper to avoid hanging network calls.
- Requests are retried only on retryable HTTP status codes and network/timeouts.
- The app falls back gracefully when the Gemini API key is missing or unconfigured.
- API key retrieval is performed through safe environment checks without assuming global `process` availability.

## Error Handling
- The chat interface is wrapped in an `ErrorBoundary` to isolate runtime UI failures.
- Gemini service errors are surfaced clearly and do not break core app flow.
- Local state loading and updates include defensive guards against malformed persisted data.

## Threat Model
- Protects against malformed saved state and unexpected browser storage values.
- Limits AI prompt content size and removes invalid characters.
- Avoids exposing secrets in frontend code by relying on environment-based configuration.

## Notes
- Security hardening changes were applied without changing existing app functionality.
- Continued monitoring and testing are recommended for third-party AI integration and new input surfaces.

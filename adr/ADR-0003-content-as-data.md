# ADR-0003: Content Exists Independently From Presentation

## Status

Accepted

## Context

The archive should eventually support:

- Website
- Mobile applications
- Books
- APIs
- AI interfaces

The content cannot depend on a specific technology.

## Decision

All meaningful content will exist as structured data/files independent of presentation.

Markdown is the initial human-readable format.

## Consequences

Positive:

- Content portability
- Multiple future interfaces
- Easier migration

Negative:

- Requires a content processing layer
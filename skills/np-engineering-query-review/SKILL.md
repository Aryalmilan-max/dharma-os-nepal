---
name: np-engineering-query-review
description: "Review a database query and its evidence. Use when a team needs to improve a query without changing result meaning."
metadata:
  version: "0.4.0"
  license: MIT
---

# Review a database query and its evidence

## Before you start

Exact query/schema/version, representative permitted data and execution evidence

Confirm the location, systems, period and decision owner. Ask only for missing details that affect the decision. Redact personal data and use roles in place of names.

## Working record

Open the [blank CSV](assets/working-record.csv).

1. Confirm intended result semantics and access boundaries.
2. Inspect execution evidence and relevant indexes/constraints.
3. Compare correctness and performance in a safe test environment.

For each finding, record the source, page or row, date, place and limits. Keep the original units and BS or AD dates alongside any conversions.

## How to check the result

**An optimization cannot silently change result correctness or run unsafe writes in production.**

Mark missing evidence UNKNOWN and unclear interpretations REVIEW_REQUIRED. If the check is incomplete, explain what still needs testing. Return the CSV with a short note separating facts from assumptions. Give each next step an owner, due date and way to verify it.

## Sources

- [PostgreSQL EXPLAIN; applicable only to the actual database/version](https://www.postgresql.org/docs/current/using-explain.html) — PostgreSQL Global Development Group; CURATED_STARTING_POINT_REQUIRES_PASSAGE_AND_APPLICABILITY_REVIEW.

Read the relevant passage before citing it. Check product versions and current amendments. A manual cannot establish local demand or compliance in Nepal. Ask an authorized reviewer when needed.

## Permissions

Get approval before publishing, sending messages, submitting bids, committing prices or changing production. Use approved test environments for intrusive checks. Preserve existing work and document recovery steps. Keep secrets and private records out of public repositories.

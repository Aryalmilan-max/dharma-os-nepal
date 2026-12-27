---
name: np-engineering-restore-test
description: "Verify a representative backup restore. Use when a team needs evidence that selected data can actually be restored."
metadata:
  version: "0.4.0"
  license: MIT
---

# Verify a representative backup restore

## Before you start

Backup scope, authorized isolated environment, recovery target and integrity checks

Confirm the location, systems, period and decision owner. Ask only for missing details that affect the decision. Redact personal data and use roles in place of names.

## Working record

Open the [blank CSV](assets/working-record.csv).

1. Choose a representative permitted restore case.
2. Record timing and compare restored content with expected invariants.
3. Document losses, dependencies and retest actions.

For each finding, record the source, page or row, date, place and limits. Keep the original units and BS or AD dates alongside any conversions.

## How to check the result

**A backup job success or file presence is not accepted as proof of recoverability.**

Mark missing evidence UNKNOWN and unclear interpretations REVIEW_REQUIRED. If the check is incomplete, explain what still needs testing. Return the CSV with a short note separating facts from assumptions. Give each next step an owner, due date and way to verify it.

## Sources

- [PostgreSQL backup and restore; applicable only to PostgreSQL and the deployed version](https://www.postgresql.org/docs/current/backup.html) — PostgreSQL Global Development Group; CURATED_STARTING_POINT_REQUIRES_PASSAGE_AND_APPLICABILITY_REVIEW.

Read the relevant passage before citing it. Check product versions and current amendments. A manual cannot establish local demand or compliance in Nepal. Ask an authorized reviewer when needed.

## Permissions

Get approval before publishing, sending messages, submitting bids, committing prices or changing production. Use approved test environments for intrusive checks. Preserve existing work and document recovery steps. Keep secrets and private records out of public repositories.

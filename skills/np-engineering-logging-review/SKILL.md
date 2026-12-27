---
name: np-engineering-logging-review
description: "Review operational logging and sensitive-data exposure. Use when a team needs useful diagnostics without unnecessary data leakage."
metadata:
  version: "0.4.0"
  license: MIT
---

# Review operational logging and sensitive-data exposure

## Before you start

Current log fields, access/retention configuration and incident questions

Confirm the location, systems, period and decision owner. Ask only for missing details that affect the decision. Redact personal data and use roles in place of names.

## Working record

Open the [blank CSV](assets/working-record.csv).

1. Map each logged field to an operational purpose.
2. Identify secrets, identifiers and excessive retention/exposure.
3. Define redaction, access and diagnostic acceptance checks.

For each finding, record the source, page or row, date, place and limits. Keep the original units and BS or AD dates alongside any conversions.

## How to check the result

**Useful observability is not obtained by retaining credentials or unrestricted private payloads.**

Mark missing evidence UNKNOWN and unclear interpretations REVIEW_REQUIRED. If the check is incomplete, explain what still needs testing. Return the CSV with a short note separating facts from assumptions. Give each next step an owner, due date and way to verify it.

## Sources

Start with the documents for this case. No source has been selected in advance.

Read the relevant passage before citing it. Check product versions and current amendments. A manual cannot establish local demand or compliance in Nepal. Ask an authorized reviewer when needed.

## Permissions

Get approval before publishing, sending messages, submitting bids, committing prices or changing production. Use approved test environments for intrusive checks. Preserve existing work and document recovery steps. Keep secrets and private records out of public repositories.

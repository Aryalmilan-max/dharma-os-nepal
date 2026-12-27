---
name: np-engineering-privacy-design
description: "Review data exposure in a technical design. Use when a team needs to minimize data collection and unintended disclosure."
metadata:
  version: "0.4.0"
  license: MIT
---

# Review data exposure in a technical design

## Before you start

Data classes, purpose, flows, provider access and retention requirements

Confirm the location, systems, period and decision owner. Ask only for missing details that affect the decision. Redact personal data and use roles in place of names.

## Working record

Open the [blank CSV](assets/working-record.csv).

1. Trace sensitive data through collection, storage, logs and export.
2. Identify unnecessary fields and access paths.
3. Define evidence needed for minimization and applicable institutional review.

For each finding, record the source, page or row, date, place and limits. Keep the original units and BS or AD dates alongside any conversions.

## How to check the result

**The design review does not publish private records or claim legal compliance automatically.**

Mark missing evidence UNKNOWN and unclear interpretations REVIEW_REQUIRED. If the check is incomplete, explain what still needs testing. Return the CSV with a short note separating facts from assumptions. Give each next step an owner, due date and way to verify it.

## Sources

- [Web privacy guidance; does not establish Nepal legal compliance](https://developer.mozilla.org/en-US/docs/Web/Privacy) — Mozilla Contributors / MDN; CURATED_STARTING_POINT_REQUIRES_PASSAGE_AND_APPLICABILITY_REVIEW.

Read the relevant passage before citing it. Check product versions and current amendments. A manual cannot establish local demand or compliance in Nepal. Ask an authorized reviewer when needed.

## Permissions

Get approval before publishing, sending messages, submitting bids, committing prices or changing production. Use approved test environments for intrusive checks. Preserve existing work and document recovery steps. Keep secrets and private records out of public repositories.

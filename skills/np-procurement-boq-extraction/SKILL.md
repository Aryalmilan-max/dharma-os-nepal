---
name: np-procurement-boq-extraction
description: "Extract a technology BOQ with traceability. Use when a supplier needs a reliable item/quantity/specification working sheet."
metadata:
  version: "0.4.0"
  license: MIT
---

# Extract a technology BOQ with traceability

## Before you start

Original BOQ pages, schedules, units, specifications and amendments

Confirm the location, systems, period and decision owner. Ask only for missing details that affect the decision. Redact personal data and use roles in place of names.

## Working record

Open the [blank CSV](assets/working-record.csv).

1. Retain item numbering, raw descriptions, units and quantities.
2. Link technical requirements and commercial inclusions by clause.
3. Reconcile totals and flag OCR or ambiguous rows.

For each finding, record the source, page or row, date, place and limits. Keep the original units and BS or AD dates alongside any conversions.

## How to check the result

**No unreadable quantity, omitted row or OCR guess is silently accepted as verified.**

Mark missing evidence UNKNOWN and unclear interpretations REVIEW_REQUIRED. If the check is incomplete, explain what still needs testing. Return the CSV with a short note separating facts from assumptions. Give each next step an owner, due date and way to verify it.

## Sources

- [PPMO goods procurement documents; choose the applicable procedure and actual bid documents](https://ppmo.gov.np/category/1211/?page=1) — Public Procurement Monitoring Office; CURATED_STARTING_POINT_REQUIRES_PASSAGE_AND_APPLICABILITY_REVIEW.

Read the relevant passage before citing it. Check product versions and current amendments. A manual cannot establish local demand or compliance in Nepal. Ask an authorized reviewer when needed.

## Permissions

Get approval before publishing, sending messages, submitting bids, committing prices or changing production. Use approved test environments for intrusive checks. Preserve existing work and document recovery steps. Keep secrets and private records out of public repositories.

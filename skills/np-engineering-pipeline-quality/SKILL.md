---
name: np-engineering-pipeline-quality
description: "Review data-pipeline integrity. Use when a team needs to detect and explain broken or misleading data ingestion."
metadata:
  version: "0.4.0"
  license: MIT
---

# Review data-pipeline integrity

## Before you start

Source contract, transformation versions, reconciliation rules and job evidence

Confirm the location, systems, period and decision owner. Ask only for missing details that affect the decision. Redact personal data and use roles in place of names.

## Working record

Open the [blank CSV](assets/working-record.csv).

1. Trace ingestion through validation and transformation stages.
2. Test missing, duplicate, late and rejected records.
3. Preserve provenance and distinguish empty results from failed collection.

For each finding, record the source, page or row, date, place and limits. Keep the original units and BS or AD dates alongside any conversions.

## How to check the result

**A failed fetch or parser is not reported as evidence that no underlying records exist.**

Mark missing evidence UNKNOWN and unclear interpretations REVIEW_REQUIRED. If the check is incomplete, explain what still needs testing. Return the CSV with a short note separating facts from assumptions. Give each next step an owner, due date and way to verify it.

## Sources

Start with the documents for this case. No source has been selected in advance.

Read the relevant passage before citing it. Check product versions and current amendments. A manual cannot establish local demand or compliance in Nepal. Ask an authorized reviewer when needed.

## Permissions

Get approval before publishing, sending messages, submitting bids, committing prices or changing production. Use approved test environments for intrusive checks. Preserve existing work and document recovery steps. Keep secrets and private records out of public repositories.

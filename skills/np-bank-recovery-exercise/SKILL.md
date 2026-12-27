---
name: np-bank-recovery-exercise
description: "Plan a bank recovery exercise. Use when a bank needs to rehearse service recovery without disrupting live operations."
metadata:
  version: "0.4.0"
  license: MIT
---

# Plan a bank recovery exercise

## Before you start

Approved exercise scope, recovery targets, dependency map and restore evidence

Confirm the location, systems, period and decision owner. Ask only for missing details that affect the decision. Redact personal data and use roles in place of names.

## Working record

Open the [blank CSV](assets/working-record.csv).

1. Define the failure scenario, permitted environment and abort conditions.
2. Capture restore and reconciliation timestamps against agreed objectives.
3. Separate measured recovery from planned capability and assign remediation.

For each finding, record the source, page or row, date, place and limits. Keep the original units and BS or AD dates alongside any conversions.

## How to check the result

**The exercise has explicit authorization, safe boundaries and measured results rather than assumed recovery.**

Mark missing evidence UNKNOWN and unclear interpretations REVIEW_REQUIRED. If the check is incomplete, explain what still needs testing. Return the CSV with a short note separating facts from assumptions. Give each next step an owner, due date and way to verify it.

## Sources

- [NRB IT Guidelines 2012 (historical instrument; check current applicability and amendments)](https://www.nrb.org.np/bfr/it-guidelines-2012/) — Nepal Rastra Bank; CURATED_STARTING_POINT_REQUIRES_PASSAGE_AND_APPLICABILITY_REVIEW.

Read the relevant passage before citing it. Check product versions and current amendments. A manual cannot establish local demand or compliance in Nepal. Ask an authorized reviewer when needed.

## Permissions

Get approval before publishing, sending messages, submitting bids, committing prices or changing production. Use approved test environments for intrusive checks. Preserve existing work and document recovery steps. Keep secrets and private records out of public repositories.

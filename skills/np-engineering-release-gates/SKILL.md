---
name: np-engineering-release-gates
description: "Prepare a recoverable release checklist. Use when a team needs a reviewable release decision."
metadata:
  version: "0.4.0"
  license: MIT
---

# Prepare a recoverable release checklist

## Before you start

Exact change, test evidence, migration state, deployment target and rollback plan

Confirm the location, systems, period and decision owner. Ask only for missing details that affect the decision. Redact personal data and use roles in place of names.

## Working record

Open the [blank CSV](assets/working-record.csv).

1. Identify the target and current baseline before release.
2. Map change-specific tests and dependencies to evidence.
3. Record authorized go/no-go criteria and recovery verification.

For each finding, record the source, page or row, date, place and limits. Keep the original units and BS or AD dates alongside any conversions.

## How to check the result

**A local build or passing unit test is not reported as a deployed and verified release.**

Mark missing evidence UNKNOWN and unclear interpretations REVIEW_REQUIRED. If the check is incomplete, explain what still needs testing. Return the CSV with a short note separating facts from assumptions. Give each next step an owner, due date and way to verify it.

## Sources

Start with the documents for this case. No source has been selected in advance.

Read the relevant passage before citing it. Check product versions and current amendments. A manual cannot establish local demand or compliance in Nepal. Ask an authorized reviewer when needed.

## Permissions

Get approval before publishing, sending messages, submitting bids, committing prices or changing production. Use approved test environments for intrusive checks. Preserve existing work and document recovery steps. Keep secrets and private records out of public repositories.

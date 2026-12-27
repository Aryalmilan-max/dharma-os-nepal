---
name: np-engineering-incident-runbook
description: "Prepare an actionable service incident runbook. Use when a team needs a response plan matched to actual services and authority."
metadata:
  version: "0.4.0"
  license: MIT
---

# Prepare an actionable service incident runbook

## Before you start

Service map, observed failure modes, escalation roles and approved actions

Confirm the location, systems, period and decision owner. Ask only for missing details that affect the decision. Redact personal data and use roles in place of names.

## Working record

Open the [blank CSV](assets/working-record.csv).

1. Define detection and triage evidence for the selected service.
2. Separate read-only checks from actions needing authorization.
3. Include abort, escalation, recovery and post-incident evidence.

For each finding, record the source, page or row, date, place and limits. Keep the original units and BS or AD dates alongside any conversions.

## How to check the result

**The runbook does not silently authorize destructive or production-affecting actions.**

Mark missing evidence UNKNOWN and unclear interpretations REVIEW_REQUIRED. If the check is incomplete, explain what still needs testing. Return the CSV with a short note separating facts from assumptions. Give each next step an owner, due date and way to verify it.

## Sources

Start with the documents for this case. No source has been selected in advance.

Read the relevant passage before citing it. Check product versions and current amendments. A manual cannot establish local demand or compliance in Nepal. Ask an authorized reviewer when needed.

## Permissions

Get approval before publishing, sending messages, submitting bids, committing prices or changing production. Use approved test environments for intrusive checks. Preserve existing work and document recovery steps. Keep secrets and private records out of public repositories.

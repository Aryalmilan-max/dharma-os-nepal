---
name: np-bank-service-map
description: "Map bank service dependencies. Use when a bank needs to understand which services fail with a branch, system or provider."
metadata:
  version: "0.4.0"
  license: MIT
---

# Map bank service dependencies

## Before you start

Service catalogue, branch/channel scope and outage records

Confirm the location, systems, period and decision owner. Ask only for missing details that affect the decision. Redact personal data and use roles in place of names.

## Working record

Open the [blank CSV](assets/working-record.csv).

1. Trace a customer service across branch, application, data and provider dependencies.
2. Identify single points of failure and responsible roles.
3. Agree service-specific recovery questions with the business owner.

For each finding, record the source, page or row, date, place and limits. Keep the original units and BS or AD dates alongside any conversions.

## How to check the result

**The business owner can trace an outage from dependency to affected service.**

Mark missing evidence UNKNOWN and unclear interpretations REVIEW_REQUIRED. If the check is incomplete, explain what still needs testing. Return the CSV with a short note separating facts from assumptions. Give each next step an owner, due date and way to verify it.

## Sources

- [NRB IT Guidelines 2012 (historical instrument; check current applicability and amendments)](https://www.nrb.org.np/bfr/it-guidelines-2012/) — Nepal Rastra Bank; CURATED_STARTING_POINT_REQUIRES_PASSAGE_AND_APPLICABILITY_REVIEW.

Read the relevant passage before citing it. Check product versions and current amendments. A manual cannot establish local demand or compliance in Nepal. Ask an authorized reviewer when needed.

## Permissions

Get approval before publishing, sending messages, submitting bids, committing prices or changing production. Use approved test environments for intrusive checks. Preserve existing work and document recovery steps. Keep secrets and private records out of public repositories.

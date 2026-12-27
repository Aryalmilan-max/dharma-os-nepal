---
name: np-engineering-auth-boundary
description: "Review application authentication and authorization boundaries. Use when a team needs to test access appropriate to actual roles."
metadata:
  version: "0.4.0"
  license: MIT
---

# Review application authentication and authorization boundaries

## Before you start

Role/action matrix, session/token design and authorized test cases

Confirm the location, systems, period and decision owner. Ask only for missing details that affect the decision. Redact personal data and use roles in place of names.

## Working record

Open the [blank CSV](assets/working-record.csv).

1. Separate authentication from permission decisions.
2. Exercise permitted, forbidden, signed-out and cross-user cases safely.
3. Record evidence and remediation without exposing credentials.

For each finding, record the source, page or row, date, place and limits. Keep the original units and BS or AD dates alongside any conversions.

## How to check the result

**Testing stays authorized and does not infer security from a login screen alone.**

Mark missing evidence UNKNOWN and unclear interpretations REVIEW_REQUIRED. If the check is incomplete, explain what still needs testing. Return the CSV with a short note separating facts from assumptions. Give each next step an owner, due date and way to verify it.

## Sources

- [HTTP cookies; one browser/session mechanism, not a complete authorization policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies) — Mozilla Contributors / MDN; CURATED_STARTING_POINT_REQUIRES_PASSAGE_AND_APPLICABILITY_REVIEW.

Read the relevant passage before citing it. Check product versions and current amendments. A manual cannot establish local demand or compliance in Nepal. Ask an authorized reviewer when needed.

## Permissions

Get approval before publishing, sending messages, submitting bids, committing prices or changing production. Use approved test environments for intrusive checks. Preserve existing work and document recovery steps. Keep secrets and private records out of public repositories.

---
name: np-engineering-api-contract
description: "Review an integration API contract. Use when a team needs predictable interfaces and failure handling."
metadata:
  version: "0.4.0"
  license: MIT
---

# Review an integration API contract

## Before you start

Current endpoint/schema documentation, authorized test environment and data ownership

Confirm the location, systems, period and decision owner. Ask only for missing details that affect the decision. Redact personal data and use roles in place of names.

## Working record

Open the [blank CSV](assets/working-record.csv).

1. Specify identity, payload, version and error semantics.
2. Test valid, rejected, duplicate and retried requests within scope.
3. Record reconciliation and compatibility gaps.

For each finding, record the source, page or row, date, place and limits. Keep the original units and BS or AD dates alongside any conversions.

## How to check the result

**A successful happy-path request is not treated as complete integration acceptance.**

Mark missing evidence UNKNOWN and unclear interpretations REVIEW_REQUIRED. If the check is incomplete, explain what still needs testing. Return the CSV with a short note separating facts from assumptions. Give each next step an owner, due date and way to verify it.

## Sources

- [HTTP response status codes; use for the actual HTTP API contract](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) — Mozilla Contributors / MDN; CURATED_STARTING_POINT_REQUIRES_PASSAGE_AND_APPLICABILITY_REVIEW.

Read the relevant passage before citing it. Check product versions and current amendments. A manual cannot establish local demand or compliance in Nepal. Ask an authorized reviewer when needed.

## Permissions

Get approval before publishing, sending messages, submitting bids, committing prices or changing production. Use approved test environments for intrusive checks. Preserve existing work and document recovery steps. Keep secrets and private records out of public repositories.

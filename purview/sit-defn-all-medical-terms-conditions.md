---
source: https://learn.microsoft.com/purview/sit-defn-all-medical-terms-conditions
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "/YXtQJHE5Oo3v2uFY/zOvwF4WqM="
last_modified: Wed, 09 Dec 2026 11:58:22 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-all-medical-terms-conditions
sha256: 3512cc15b9afc6b586f2cc89172a0145354e8b367bdce8af1986be9e4a138610
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# All medical terms and conditions entity definition

All medical terms and conditions is a bundled named entity that detects medical terms and medical conditions. It detects English terms only. Use this SIT to detect all possible matches of medical terms and conditions.

Important

You must enable [Advanced classification scanning and protection](dlp-configure-endpoint-settings#advanced-classification-scanning-and-protection) if you want to use a bundled SIT in an endpoint DLP policy. This requirement is specific to the combination of bundled SITS and endpoint DLP policies. The advanced classification article gives you information about enabling advanced classification, and about configuring endpoints and the supported file types.

## Format

Dictionary

## Pattern

Dictionary

## Checksum

No

## Keyword Highlighting

Not supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Cloud Support

Cloud support is available for the following:

- Microsoft Commercial Cloud
- Microsoft Government Community Cloud
- Microsoft 365 Government Community Cloud High
- Microsoft 365 Department of Defense

## Description

This bundled named entity matches text that mentions medical conditions that are present in curated dictionaries. There's one curated dictionary per supported language. The dictionaries are from many international medical resources. The dictionaries include as many medical conditions as possible without risking a large number of false positives. Each entry contains the different forms that a single condition is commonly written in to ensure coverage, for example:

- *TB*
- *tuberculosis*
- *phthisis pulmonalis*

## Contains

This bundled named entity SIT contains these individual SITs.

- Blood test terms
- Types of medication
- Diseases
- Generic medication names
- Impairments listed in the U.S. Disability Evaluation Under Social Security
- Lab test terms
- Lifestyles that relate to medical conditions
- Medical specialties
- Surgical procedures
- Brand medication names

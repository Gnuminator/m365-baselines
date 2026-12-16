---
source: https://learn.microsoft.com/purview/sit-create-edm-sit-unified-ux-workflow
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "GhzXgU79r6zDr5WX4fMoK//Mpic="
last_modified: Wed, 09 Dec 2026 06:50:33 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-create-edm-sit-unified-ux-workflow
sha256: 5331bab14b2ac33fba25f35da61a35c77c3de7c7a712e66da89da0eab8e0b764
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create exact data match sensitive information type in the New Experience workflow

Creating and making an exact data match (EDM) based sensitive information type (SIT) available is a multi-phase process. EDM-based sensitive information types can be used in Microsoft Purview data loss prevention policies, eDiscovery, and certain content governance tasks. This article outlines the workflow and links to the procedures for each of the phases

## Applies to these EDM scenarios

This article covers the new experience. If you want to create an EDM SIT using the classic experience, see [Create EDM SIT classic experience](sit-create-edm-sit-classic-ux-workflow).

## Before you begin

Make sure you review:

- [Learn about EDM based SITs](sit-learn-about-exact-data-match-based-sits)
- [Get started with exact data match based sensitive information types (Overview)](sit-get-started-exact-data-match-based-sits-overview)

## Overview of the EDM workflow (New experience)

The following table summarizes the phases of the EDM workflow and the requirements for each phase.

| Phase | Requirements |
| --- | --- |
| [Phase 1: Export source data for exact data match based sensitive information type](sit-get-started-exact-data-match-export-data#export-source-data-for-exact-data-match-based-sensitive-information-types) | *Read* access to the sensitive data |
| [Phase 2:Create the sample file](sit-create-edm-sit-unified-ux-sample-file) | Knowledge of the data fields (the column headers in your source table) and the format of the data you will be looking for in each column. |
| [Phase 3: Create the EDM SIT](sit-create-edm-sit-unified-ux-schema-rule-package) | Access to the **Microsoft Purview portal** and permissions to create and edit EDM SITs |
| [Phase 4: Hash and upload the sensitive information source table for exact data match sensitive information types](sit-get-started-exact-data-match-hash-upload) | - Custom security group and user account - To **Hash and upload from one computer**: Local admin access to a computer with direct internet access and to host the EDM Upload Agent - To **Hash and upload from separate computers**: Local admin access to a computer with direct internet access to host the EDM Upload Agent for uploading your data and *Local Admin* access to a secure computer for hosting the EDM Upload Agent and for hashing the sensitive information source table. - *Read* access to the sensitive information source table file. |
| [Phase 5: Test an exact data match sensitive information type](sit-get-started-exact-data-match-test#test-an-exact-data-match-sensitive-information-type) | Access to the Microsoft Purview portal. |

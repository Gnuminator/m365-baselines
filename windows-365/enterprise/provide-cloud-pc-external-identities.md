---
source: https://learn.microsoft.com/windows-365/enterprise/provide-cloud-pc-external-identities
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "AKsWPnkkE7vGjwVyOPZwHy4C5Ms="
last_modified: Fri, 04 Dec 2026 07:09:23 GMT
learn_updated_at: 2025-11-24T21:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/provide-cloud-pc-external-identities
sha256: 1545ce6c8a0bfd81806a4bc4491258ad98e049ddfe6311058185a8d395ca28cf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Provision Cloud PCs for external identities

This article explains the process of providing Cloud PCs to external identities.

## Prerequisites

Before provisioning Cloud PCs, review the [requirements and limitations for external identities](identity-authentication#external-identity).

## Provision Cloud PCs for external identities

To provision Cloud PCs for external identities:

1. Follow the steps to [Configure single sign-on for Windows 365 using Microsoft Entra authentication](configure-single-sign-on) to:
    1. Ensure that single sign-on is enabled in your tenant.
    2. (Optional) Hide the consent prompt.
2. Follow the steps to [Create provisioning policies](create-provisioning-policy), with the following configurations:
    1. On the General page, select **Microsoft Entra Join** as the join type.
    2. On the General page, check the box to **Use Microsoft Entra single sign-on**.
    3. On the Image page, select an image running a supported OS (defined in the [requirements and limitations for external identities](identity-authentication#external-identity)).
    4. On the Assignments page, select a Microsoft Entra user group containing the external identities.

## Connect to Cloud PCs with an external identity

Follow the steps to [Manage user accounts in Windows App](/en-us/windows-app/user-account-settings-add-remove-manage) to sign in to a supported Windows App client with an external identity and connect to a Cloud PC.

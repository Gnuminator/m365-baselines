---
source: https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-troubleshoot
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "c+ec4GfFOjRy4l7IvkNKmU+omiU="
last_modified: Tue, 08 Dec 2026 08:35:32 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-troubleshoot
sha256: fd1a5b70a02a61e23fc0f14d691f5a89121d23736556d3e76b6bddb886a6de6c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot resource access denied in Privileged Identity Management - Microsoft Entra ID Governance

## Overview

If you're experiencing issues with Privileged Identity Management (PIM) in Microsoft Entra ID, the information included in this article can help you resolve these issues.

## Access to Azure resources denied

### Problem

As an active owner or user access administrator for an Azure resource, you're able to see your resource inside Privileged Identity Management but can't perform any actions such as making an eligible assignment or viewing a list of role assignments from the resource overview page. Any of these actions results in an authorization error.

### Cause

This issue can occur when the User Access Administrator role for the PIM service principal was accidentally removed from the subscription. For the Privileged Identity Management service to access Azure resources, the MS-PIM service principal should always have the [User Access Administrator role](/en-us/azure/role-based-access-control/built-in-roles#user-access-administrator) assigned.

### Resolution

Assign the User Access Administrator role to the Privileged Identity Management service principal name (MS–PIM) at the subscription level. This assignment allows the Privileged Identity Management service to access the Azure resources. Assign the role at a management group level or at the subscription level, depending on your requirements. For more information about service principals, see [Assign an application to a role](../../identity-platform/howto-create-service-principal-portal#assign-a-role-to-the-application).

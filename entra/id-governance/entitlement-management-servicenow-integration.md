---
source: https://learn.microsoft.com/entra/id-governance/entitlement-management-servicenow-integration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "rQeTHADJI78Du6gLMIarFpfxr7M="
last_modified: Sat, 05 Dec 2026 09:51:11 GMT
learn_updated_at: 2026-09-03T17:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-servicenow-integration
sha256: 7a3b76569e23774812189e605146e56b6aee665a292d239d8628557ef678c275
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra ID Entitlement Management integration with ServiceNow - Microsoft Entra ID Governance

## Overview

Microsoft Entra ID Entitlement Management integrates with ServiceNow, providing an alternative portal where users can request access packages, view request history, and approve or deny requests when they're designated as approvers.

Microsoft Entra ID Entitlement Management remains the system of record. Administrators create and manage catalogs, access packages, assignment policies, requestor eligibility, approvers, and assignments in Microsoft Entra ID Entitlement Management. ServiceNow provides the end-user request and approval experience.

| **Activity** | **Where it's performed** |
| --- | --- |
| Create and manage access packages, policies, and approvers | Microsoft Entra ID Entitlement Management |
| Request an access package | ServiceNow |
| View request status and history | ServiceNow |
| Approve or deny a request | ServiceNow |

## Licensing requirements

A Microsoft Entra ID P2 or Microsoft Entra Suite license is required to use this integration.

Note

Access packages and policies are created and managed in Microsoft Entra ID Entitlement Management, not in ServiceNow.

## Install and configure

Install the application from the [Microsoft Entra ID Governance - ServiceNow Store](https://store.servicenow.com/store/app/9c8ca6a087c80fd4a6c6fc48cebb3560).

For installation and configuration instructions, see the [Microsoft Entra ID Governance Integration with ServiceNow Installation Guide](https://store.servicenow.com/api/sn_store/v1/store/attachment/9837597d97428f503fa8b84bf253af41) under **Links and Documents** on the ServiceNow Store page.

## Available functionality in ServiceNow

In ServiceNow, open **Service Catalog** &gt; **Microsoft Entra ID Governance**. The **Access Package** and **Request History** options are available to requestors, while **Approvals** is available to designated approvers.

[![Screenshot of the Microsoft Entra ID Governance application in ServiceNow showing Access Package, Request History, and Approvals.](media/entitlement-management-servicenow-integration/servicenow-entra-id-governance-application.png)](media/entitlement-management-servicenow-integration/servicenow-entra-id-governance-application.png#lightbox)

*Figure 1. Microsoft Entra ID Governance application in ServiceNow.*

## Request an access package

Select **Access Package**, open the **Available** tab, choose an access package, provide the information required by its assignment policy, and submit the request. Use the **Active** and **Expired** tabs to view current and past access.

[![Screenshot of the Access Packages page in ServiceNow showing available packages that a user can request.](media/entitlement-management-servicenow-integration/servicenow-request-access-package.png)](media/entitlement-management-servicenow-integration/servicenow-request-access-package.png#lightbox)

*Figure 2. Access Packages page in ServiceNow.*

## View access package request history

Select **Request History** to view submitted requests and their current status. Select **View** to open additional request details.

[![Screenshot of the Request History page in ServiceNow showing a submitted access package request and its status.](media/entitlement-management-servicenow-integration/servicenow-request-history.png)](media/entitlement-management-servicenow-integration/servicenow-request-history.png#lightbox)

*Figure 3. Request History page in ServiceNow.*

## Approve or deny an access package request

Select **Approvals**, then select **Review** to open a request assigned to you. Review the details, and select **Approve** or **Deny**.

[![Screenshot of the Approvals page in ServiceNow showing an access package request assigned to an approver.](media/entitlement-management-servicenow-integration/servicenow-approvals.png)](media/entitlement-management-servicenow-integration/servicenow-approvals.png#lightbox)

*Figure 4. Approvals page in ServiceNow.*

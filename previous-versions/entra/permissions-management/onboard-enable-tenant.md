---
source: https://learn.microsoft.com/previous-versions/entra/permissions-management/onboard-enable-tenant
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "gBaOt5WM15lDdr0gPzDqXGbTlmk="
last_modified: Mon, 14 Dec 2026 08:51:53 GMT
learn_updated_at: 2025-11-03T17:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/entra/permissions-management/onboard-enable-tenant
sha256: 40eb5c6d038f1002047858accd6e68ff2c0737a9b06bd70354fb7c1b88e1a623
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable Microsoft Entra Permissions Management in your organization - Microsoft Entra Permissions Management

Note

Effective April 1, 2025, Microsoft Entra Permissions Management will no longer be available for purchase, and on November 1, 2025, we'll retire and discontinue support of this product. More information can be found [here](https://aka.ms/MEPMretire).

This article describes how to enable Microsoft Entra Permissions Management in your organization. Once you've enabled Permissions Management, you can connect it to your Amazon Web Services (AWS), Microsoft Azure, or Google Cloud Platform (GCP) platforms.

Note

To complete this task, you must have at least [*Billing Administrator*](https://go.microsoft.com/fwlink/?linkid=2248574) permissions. You can't enable Permissions Management as a user from another tenant who has signed in via B2B or via Azure Lighthouse.

[![Screenshot of the Microsoft Entra Permissions Management dashboard.](media/onboard-enable-tenant/dashboard.png)](media/onboard-enable-tenant/dashboard.png#lightbox)

## Prerequisites

To enable Permissions Management in your organization:

- You must have a Microsoft Entra tenant. If you don't already have one, [create a free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- You must be eligible for or have an active assignment to the *Permissions Management Administrator* role as a user in that tenant.

## How to enable Permissions Management on your Microsoft Entra tenant

1. In your browser:
    1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com/#home) as at least a [Billing Administrator](https://go.microsoft.com/fwlink/?linkid=2254515).
    2. If needed, activate the *Permissions Management Administrator* role in your Microsoft Entra tenant.
    3. Browse to **Entra ID**, then select **Go to Microsoft Entra ID**.
    4. In the Entra ID portal, select **Microsoft Entra Permissions Management**, then select the link to purchase a license or begin a trial.

## Activate a free trial or paid license

There are two ways to activate a trial or a full product license.

- The first way is to go to the [Microsoft 365 admin center](https://admin.microsoft.com).
    - Sign in as a *Global Administrator* for your tenant.
    - Go to Setup and sign up for a Microsoft Entra Permissions Management trial.
    - For self-service, Go to the [Microsoft 365 portal](https://aka.ms/TryPermissionsManagement) to sign up for a 45-day free trial or to purchase licenses.
- The second way is through Volume Licensing or Enterprise agreements.
    - If your organization falls under a volume license or enterprise agreement scenario, contact your Microsoft representative.

Permissions Management launches with the **Data Collectors** dashboard.

## Configure data collection settings

Use the **Data Collectors** dashboard in Permissions Management to configure data collection settings for your authorization system.

1. If the **Data Collectors** dashboard isn't displayed when Permissions Management launches:

    - In the Permissions Management home page, select **Settings** (the gear icon), then select the **Data Collectors** subtab.
2. Select the authorization system you want: **AWS**, **Azure**, or **GCP**.
3. For information on how to onboard an AWS account, Azure subscription, or GCP project into Permissions Management, select one of the following articles and follow the instructions:

    - [Onboard an AWS account](onboard-aws)
    - [Onboard an Azure subscription](onboard-azure)
    - [Onboard a GCP project](onboard-gcp)

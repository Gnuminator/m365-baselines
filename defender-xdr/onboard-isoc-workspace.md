---
source: https://learn.microsoft.com/defender-xdr/onboard-isoc-workspace
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "rxTLbuxn7VOPR1DihGryDq0uDY8="
last_modified: Fri, 04 Dec 2026 06:18:57 GMT
learn_updated_at: 2026-11-17T08:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/onboard-isoc-workspace
sha256: c71fc5242d02bca2d8649d68d44627f101d3481fcd695206a6bf0ea0dc8e70a6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create an ISOC workspace in the Microsoft Defender portal - Microsoft Defender XDR

Use this procedure to create an Integrated Security Operations Center (ISOC) workspace in the Microsoft Defender portal for capabilities that require a workspace.

Before you begin, review the eligibility and workspace requirements in [ISOC in Microsoft Defender](isoc-overview).

An ISOC workspace follows the same data residency and retention behavior as an Azure Log Analytics workspace. For more information, see:

- [Geographical availability and data residency in Microsoft Sentinel](/en-us/azure/sentinel/geographical-availability-data-residency#data-storage-location).
- [Manage data retention in a Log Analytics workspace](/en-us/azure/azure-monitor/logs/data-retention-configure#configure-the-default-analytics-retention-period-of-analytics-tables).

## Prerequisites

Before you begin, make sure the following requirements are met:

- Your tenant is [eligible for ISOC](isoc-overview).
- You have an active Azure subscription.
- You have the **Security Administrator** role in Microsoft Entra ID.
- You have one of the following permission configurations on the Azure subscription:
    - Unconditional **Owner**.
    - **User Access Administrator** and **Microsoft Sentinel Contributor**.

## Create an ISOC workspace

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com/).
2. Go to **Setup & configuration** &gt; **Settings** &gt; **Microsoft Sentinel** &gt; **SIEM workspaces**.
3. Select **+ Create workspace**.
4. In **Subscriptions**, select the Azure subscription where you want to create the workspace.

    [![Screenshot of the Set up your connected workspace dialog showing the subscription and workspace details for an ISOC workspace.](media/onboard-isoc-workspace/connect-microsoft-sentinel-to-defender.png)](media/onboard-isoc-workspace/connect-microsoft-sentinel-to-defender.png#lightbox)

    The portal checks whether you have the required permissions on the selected subscription.
5. After the permissions check succeeds, review the workspace details.

    The setup provides values for the resource group, workspace, and region.
6. To change the workspace configuration, select the edit icon next to **Workspace details**.
7. Update the resource group, workspace name, region, or tags as needed.
8. Select **Connect**.

The Defender portal creates the required Azure resources and connects the new workspace to the Defender portal.

Provisioning can take several minutes. During provisioning, the setup shows the following states:

- **Creating resources** - The required Azure resources are being deployed.
- **Connecting the workspace** - The newly created workspace is being connected to the Defender portal.

When provisioning is complete, a confirmation dialog appears and the workspace is listed on the **SIEM workspaces** page.

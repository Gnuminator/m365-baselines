---
source: https://learn.microsoft.com/entra/identity/role-based-access-control/prerequisites
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "S7TuZ34QdZ6sovS/MKh6Zc35hLI="
last_modified: Mon, 07 Dec 2026 08:45:30 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/prerequisites
sha256: c55a1aff272c488cd8a2779d234d038fabd6255329c71c8ff004e7b01be5fb58
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prerequisites to use PowerShell or Graph Explorer for Microsoft Entra roles - Microsoft Entra ID

If you want to manage Microsoft Entra roles using PowerShell or Graph Explorer, you must have the required prerequisites. This article lists the PowerShell and Graph Explorer prerequisites for different Microsoft Entra role features.

## Microsoft Graph PowerShell

To use PowerShell commands to do the following:

- Add users, groups, or devices to an administrative unit
- Create a new group in an administrative unit

You must have the Microsoft Graph PowerShell SDK installed:

- [Microsoft Graph PowerShell SDK](/en-us/powershell/microsoftgraph/installation)

## Graph Explorer

To manage Microsoft Entra roles using the [Microsoft Graph API](/en-us/graph/overview) and [Graph Explorer](/en-us/graph/graph-explorer/graph-explorer-overview), you must do the following:

1. If you don't have an Azure subscription, create a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn) before you begin.
2. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
3. Browse to **Entra ID** &gt; **Enterprise apps**.
4. In the applications list, find and select **Graph explorer**.
5. Select **Permissions**.
6. Select **Grant admin consent for Graph explorer**.

    ![Screenshot showing the &quot;Grant admin consent for Graph explorer&quot; link.](media/prerequisites/select-graph-explorer.png)
7. Use [Graph Explorer tool](https://aka.ms/ge).

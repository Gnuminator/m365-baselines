---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-pta-disable-do-not-configure
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "ptbtTotIO4YcQ3wzMW6a6MC/zZQ="
last_modified: Tue, 08 Dec 2026 13:40:32 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-pta-disable-do-not-configure
sha256: b1ba1b10e5cc1412b948741a75ce98a0249a819c86dd0fe0d3594adfdf896f3e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Disable pass-through authentication by using Microsoft Entra Connect or PowerShell - Microsoft Entra ID

In this article, you learn how to disable pass-through authentication by using Microsoft Entra Connect or PowerShell.

## Prerequisites

Before you begin, ensure that you have the following prerequisite.

- A Windows machine with pass-through authentication agent version 1.5.1742.0 or later installed. Any earlier version might not have the requisite cmdlets for completing this operation.

    If you don't already have an agent, you can install it.

    1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Hybrid Identity Administrator](../../role-based-access-control/permissions-reference#hybrid-identity-administrator).
    2. Download the latest Auth Agent.
    3. Install the feature by running either of the following commands.
        - `.\AADConnectAuthAgentSetup.exe`
        - `.\AADConnectAuthAgentSetup.exe ENVIRONMENTNAME=<identifier>`
            Important

            If you're using the Azure Government cloud, pass in the ENVIRONMENTNAME parameter with the following value:

            | Environment Name | Cloud |
            | --- | --- |
            | AzureUSGovernment | US Gov |
- An Azure Hybrid Identity Administrator account for running the PowerShell cmdlets.

## Use Microsoft Entra Connect

If you're using pass-through authentication with Microsoft Entra Connect, and it's set to **Do not configure**, you can disable the setting.

Note

If you already have password hash synchronization enabled, disabling pass-through authentication will result in a tenant fallback to password hash synchronization.

## Use PowerShell

In a PowerShell session, run the following cmdlets:

1. PS C:\Program Files\Microsoft Azure AD Connect Authentication Agent&gt; `Import-Module .\Modules\PassthroughAuthPSModule`
2. `Get-PassthroughAuthenticationEnablementStatus`
3. `Disable-PassthroughAuthentication`

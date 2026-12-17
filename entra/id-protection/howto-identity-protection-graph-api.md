---
source: https://learn.microsoft.com/entra/id-protection/howto-identity-protection-graph-api
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "JjBIxzcpE/o9pIOXCTXMlhcmwoc="
last_modified: Tue, 08 Dec 2026 14:24:52 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-graph-api
sha256: 2c1c05cf0983b3e37b67a7df654425472516b527b76e58597c4fc4c7cc3db825
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Graph PowerShell SDK and Microsoft Entra ID Protection - Microsoft Entra ID Protection

Microsoft Graph is the Microsoft unified API endpoint and the home of [Microsoft Entra ID Protection](overview-identity-protection) APIs. This article shows you how to use the [Microsoft Graph PowerShell SDK](/en-us/powershell/microsoftgraph/get-started) to manage risky users with PowerShell. Organizations that want to query the Microsoft Graph APIs directly can use the article, [Tutorial: Identify and remediate risks using Microsoft Graph APIs](/en-us/graph/tutorial-riskdetection-api) to begin that journey.

## Prerequisites

To use the PowerShell commands in this article, you need the following prerequisites:

- Microsoft Graph PowerShell SDK is installed.

    - For more information, see the article [Install the Microsoft Graph PowerShell SDK](/en-us/powershell/microsoftgraph/installation?view=graph-powershell-1.0&amp;preserve-view=true).
- [Security Administrator](../identity/role-based-access-control/permissions-reference#security-administrator) role.
- `IdentityRiskEvent.Read.All` and `IdentityRiskyUser.ReadWrite.All` delegated permissions are required.

    - To set the permissions to `IdentityRiskEvent.Read.All` and `IdentityRiskyUser.ReadWrite.All`, run:

    ```powershell
    Connect-MgGraph -Scopes "IdentityRiskEvent.Read.All","IdentityRiskyUser.ReadWrite.All"
    ```
- If you use app-only authentication, see [Use app-only authentication with the Microsoft Graph PowerShell SDK](/en-us/powershell/microsoftgraph/app-only?view=graph-powershell-1.0&amp;tabs=azure-portal&amp;preserve-view=true).

    - To register an application with the required application permissions, prepare a certificate and run:

    ```powershell
    Connect-MgGraph -ClientID YOUR_APP_ID -TenantId YOUR_TENANT_ID -CertificateName YOUR_CERT_SUBJECT ## Or -CertificateThumbprint instead of -CertificateName
    ```

## List risky detections using PowerShell

You can retrieve the risk detections by the properties of a risk detection in ID Protection.

```powershell
# List all anonymizedIPAddress risk detections
Get-MgRiskDetection -Filter "RiskType eq 'anonymizedIPAddress'" | Format-Table UserDisplayName, RiskType, RiskLevel, DetectedDateTime

# List all high risk detections for the user 'User01'
Get-MgRiskDetection -Filter "UserDisplayName eq 'User01' and RiskLevel eq 'high'" | Format-Table UserDisplayName, RiskType, RiskLevel, DetectedDateTime

```

## List risky users using PowerShell

You can retrieve the risky users and their risky histories in ID Protection.

```powershell
# List all high risk users
Get-MgRiskyUser -Filter "RiskLevel eq 'high'" | Format-Table UserDisplayName, RiskDetail, RiskLevel, RiskLastUpdatedDateTime

#  List history of a specific user with detailed risk detection
Get-MgRiskyUserHistory -RiskyUserId 00aa00aa-bb11-cc22-dd33-44ee44ee44ee | Format-Table RiskDetail, RiskLastUpdatedDateTime, @{N="RiskDetection";E={($_). Activity.RiskEventTypes}}, RiskState, UserDisplayName

```

## Confirm users compromised using PowerShell

You can confirm users compromised and flag them as high risky users in ID Protection.

```powershell
# Confirm Compromised on two users
Confirm-MgRiskyUserCompromised -UserIds "11bb11bb-cc22-dd33-ee44-55ff55ff55ff","22cc22cc-dd33-ee44-ff55-66aa66aa66aa"
```

## Dismiss risky users using PowerShell

You can bulk dismiss risky users in ID Protection.

```powershell
# Get a list of high risky users which are more than 90 days old
$riskyUsers= Get-MgRiskyUser -Filter "RiskLevel eq 'high'" | where RiskLastUpdatedDateTime -LT (Get-Date).AddDays(-90)
# bulk dismiss the risky users
Invoke-MgDismissRiskyUser -UserIds $riskyUsers.Id
```

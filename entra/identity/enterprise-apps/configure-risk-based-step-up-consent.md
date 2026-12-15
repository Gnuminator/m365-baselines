---
source: https://learn.microsoft.com/entra/identity/enterprise-apps/configure-risk-based-step-up-consent
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "0hZkSRf5/hKnu/+sNFzAKk+vCGY="
last_modified: Sat, 05 Dec 2026 09:08:38 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-risk-based-step-up-consent
sha256: 61a74e347e355de38a9b2e764b1447b84c83470837b354421051d802babf558c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure risk-based step-up consent - Microsoft Entra ID

In this article, you learn how to configure risk-based step-up consent in Microsoft Entra ID. Risk-based step-up consent helps reduce user exposure to malicious apps that make [illicit consent requests](/en-us/microsoft-365/security/office-365-security/detect-and-remediate-illicit-consent-grants).

For example, consent requests for newly registered multitenant apps that aren't [publisher verified](../../identity-platform/publisher-verification-overview) and require nonbasic permissions are considered risky. If a risky user consent request is detected, the request requires a "step-up" to admin consent instead. This step-up capability is enabled by default, but it results in a behavior change only when user consent is enabled.

When a risky consent request is detected, the consent prompt displays a message that indicates that admin approval is needed. If the [admin consent request workflow](configure-admin-consent-workflow) is enabled, the user can send the request to an admin for further review directly from the consent prompt. If the admin consent request workflow isn't enabled, the following message is displayed:

**AADSTS90094**: &lt;clientAppDisplayName&gt; needs permission to access resources in your organization that only an admin can grant. Request an admin to grant permission to this app before you can use it.

In this case, an audit event is also logged with a category of "ApplicationManagement," an activity type of "Consent to application," and a status reason of "Risky application detected."

## Prerequisites

To configure risk-based step-up consent, you need:

- A user account. If you don't already have one, you can [create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- A [Privileged Role Administrator](../role-based-access-control/permissions-reference#privileged-role-administrator).

## Disable or re-enable risk-based step-up consent

Use the [Microsoft Graph PowerShell beta module](/en-us/powershell/microsoftgraph/installation) to disable or enable the admin step-up when a risk is detected.

Important

Make sure you're using the Microsoft Graph PowerShell Beta cmdlets module.

1. Run the following command:

    ```powershell
    Install-Module Microsoft.Graph.Beta
    ```
2. Connect to Microsoft Graph PowerShell:

    ```powershell
    Connect-MgGraph -Scopes "Directory.ReadWrite.All"
    ```
3. Retrieve the current value for the **Consent Policy Settings** directory settings in your tenant. Doing so requires checking to see whether the directory settings for this feature are created. If they aren't created, use the values from the corresponding directory settings template.

    ```powershell
    $consentSettingsTemplateId = "dffd5d46-495d-40a9-8e21-954ff55e198a" # Consent Policy Settings
    $settings = Get-MgBetaDirectorySetting -All | Where-Object { $_.TemplateId -eq $consentSettingsTemplateId }
    if (-not $settings) {
        $params = @{
            TemplateId = $consentSettingsTemplateId
            Values = @(
                @{
                    Name = "BlockUserConsentForRiskyApps"
                    Value = "True"
                }
                @{
                    Name = "ConstrainGroupSpecificConsentToMembersOfGroupId"
                    Value = "<groupId>"
                }
                @{
                    Name = "EnableAdminConsentRequests"
                    Value = "True"
                }
                @{
                    Name = "EnableGroupSpecificConsent"
                    Value = "True"
                }
            )
        }
        $settings = New-MgBetaDirectorySetting -BodyParameter $params
    }
    $riskBasedConsentEnabledValue = $settings.Values | ? { $_.Name -eq "BlockUserConsentForRiskyApps" }
    ```
4. Check the value:

    ```powershell
    $riskBasedConsentEnabledValue
    ```

    Understand the settings value:

    | Setting | Type | Description |
    | --- | --- | --- |
    | BlockUserConsentForRiskyApps | Boolean | A flag indicating whether user consent is blocked when a risky request is detected. |
5. To change the value of `BlockUserConsentForRiskyApps`, use the [Update-MgBetaDirectorySetting](/en-us/powershell/module/microsoft.graph.beta.identity.directorymanagement/update-mgbetadirectorysetting) cmdlet.

    ```powershell
    $params = @{
        TemplateId = $consentSettingsTemplateId
        Values = @(
            @{
                Name = "BlockUserConsentForRiskyApps"
                Value = "False"
            }
            @{
                Name = "ConstrainGroupSpecificConsentToMembersOfGroupId"
                Value = "<groupId>"
            }
            @{
                Name = "EnableAdminConsentRequests"
                Value = "True"
            }
            @{
                Name = "EnableGroupSpecificConsent"
                Value = "True"
            }
        )
    }
    Update-MgBetaDirectorySetting -DirectorySettingId $settings.Id -BodyParameter $params
    ```

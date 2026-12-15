---
source: https://learn.microsoft.com/microsoftteams/teams-powershell-move-from-sfbo
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2ObDYgJcB39oUU2JsbHFXZsxZQ4="
last_modified: Fri, 04 Dec 2026 08:59:59 GMT
learn_updated_at: 2026-02-04T04:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-powershell-move-from-sfbo
sha256: 990cd57f8e54d9e3022a47cd73161a04a715ffd163214bda972a6005d52eedaf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Migrating from Skype for Business Online Connector to the Teams PowerShell module - Microsoft Teams

Teams PowerShell Module provides a complete set of cmdlets for managing Teams directly from the PowerShell command line. Administrators don't require Skype For Business Online Connector for their Teams administration.

Note

Teams administrator were notified through Message center post (MC244740, dated March 16, 2021; MC250940, dated April 16 2021) about this change.

## How to Migrate

Migrating from using Skype for Business Online Connector to Teams PowerShell module is easy and simple. The below steps explain how to do this migration.

1. Install the latest Teams PowerShell module. For steps, see [Install Microsoft Teams PowerShell](teams-powershell-install).
2. Uninstall Skype For Business Online Connector. To uninstall, in Control Panel, go to **Programs and Features**, select **Skype for Business Online, Windows PowerShell Module**, and then select **Uninstall**.
3. In your PowerShell scripts, change the module name that's referenced in `Import-Module` from

    `SkypeOnlineConnector` or `LyncOnlineConnector` to `MicrosoftTeams`.

    For example, change `Import-Module -Name SkypeOnlineConnector` to `Import-Module -Name MicrosoftTeams`.
4. When using Teams PowerShell Module 2.0 or later, update your scripts that refers `New-CsOnlineSession` to `Connect-MicrosoftTeams`. `Import-PsSession` is no longer required to establish a Skype for Business Online Remote PowerShell Session.

    ```powershell
       # When using the Skype for Business online connector

         # Establishing a session
         Import-Module SkypeOnlineConnector [LyncOnlineConnector]
         $credential = Get-Credential
         $SkypeSession = New-CsOnlineSession -Credential $credential
         Import-Session $SkypeSession

         # Example getting tenant details
         Get-csTenant

         # Disconnecting and closing the Session
         Get-PsSession $SkypeSession | Remove-PsSession

       # When using Teams PowerShell Module 2.0 or later

         # Establishing a session
         Import-Module MicrosoftTeams
         $credential = Get-Credential
         Connect-MicrosoftTeams -Credential $credential

         # Example getting tenant details
         Get-csTenant

         # Disconnecting and closing the Session
         Disconnect-MicrosoftTeams
    ```

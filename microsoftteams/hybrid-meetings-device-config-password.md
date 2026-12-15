---
source: https://learn.microsoft.com/microsoftteams/hybrid-meetings-device-config-password
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "7hiP52gcr06JdWKCs1m/siaoGt8="
last_modified: Fri, 04 Dec 2026 08:58:56 GMT
learn_updated_at: 2025-02-21T23:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/hybrid-meetings-device-config-password
sha256: 99f4ea5955d07d52fc066c502eee7b3f79676fb14f7b44171e85ac9315fad1f8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 5 - Turn off password expiration - Microsoft Teams

![IT Pro audience](media/hybrid-audience-itpro-small.png)

Based on organization policies, resource account passwords may be set to expire automatically after a period of time. If the resource account password expires, the Teams Rooms device with sign out and can't sign in again without manual intervention.

Note

Setting **Password never expires** is a requirement for shared Microsoft Teams devices. If your organization prohibits passwords that don't expire, you'll need to create an exception for Teams device resource accounts.

To turn off password expiration, follow the steps in one of the following tabs:

# [Microsoft Graph PowerShell](#tab/graph-powershell-password)
1. Connect to [Microsoft Graph PowerShell](/en-us/microsoft-365/enterprise/connect-to-microsoft-365-powershell):

    ```PowerShell
       Connect-MgGraph -Scopes "User.ReadWrite.All"
    ```
2. Set the password to never expire, this example sets the password for the account ConferenceRoom01@contoso.com to never expire.

    ```PowerShell
    Update-MgUser -UserId ConferenceRoom01@contoso.com -PasswordPolicies DisablePasswordExpiration
    ```

# [Active Directory (On-premises)](#tab/active-directory1-password)
1. Connect to [Active Directory PowerShell](/en-us/powershell/module/activedirectory):

    ```PowerShell
       Import-Module ActiveDirectory
    ```
2. Set the password to never expire, this example sets the password for the account ConferenceRoom01@contoso.com to never expire.

    ```PowerShell
    Set-ADUser -Identity ConferenceRoom01@contoso.com -PasswordNeverExpires $true
    ```

---

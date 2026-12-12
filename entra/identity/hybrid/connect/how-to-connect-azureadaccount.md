---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-azureadaccount
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "Vyk6qjCdf0ASWQYC7nWd26X2zoE="
last_modified: Sat, 05 Dec 2026 09:54:04 GMT
learn_updated_at: 2026-02-26T18:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-azureadaccount
sha256: a664bb6c9d964ca18d28140c5ba0083b32c90139d7fbd38ccb39b5178e49b276
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Change the Microsoft Entra Connector account password - Microsoft Entra ID

The Microsoft Entra Connector account is supposed to be service free. If you need to reset its credentials, then this topic is for you.

## Reset the credentials

If the Microsoft Entra Connector account cannot contact Microsoft Entra ID due to authentication problems, the password can be reset.

1. Sign in to the Microsoft Entra Connect Sync server and open PowerShell.
2. To provide the Microsoft Entra Global Administrator credentials, run `$credential = Get-Credential`.
3. Run the cmdlet `Add-ADSyncAADServiceAccount -AADCredential $credential`.

    If the cmdlet is successful, the PowerShell command prompt appears.

The cmdlet resets the password for the service account and updates it both in Microsoft Entra ID and the sync engine.

## Known issues these steps can solve

This section is a list of errors reported by customers that were fixed by a credentials reset on the Microsoft Entra Connector account.

Event 6900 The server encountered an unexpected error while processing a password change notification: AADSTS70002: Error validating credentials. AADSTS50054: Old password is used for authentication.

Event 659 Error while retrieving password policy sync configuration. Microsoft.IdentityModel.Clients.ActiveDirectory.AdalServiceException: AADSTS70002: Error validating credentials. AADSTS50054: Old password is used for authentication.

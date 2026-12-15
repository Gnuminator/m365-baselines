---
source: https://learn.microsoft.com/entra/identity/authentication/multi-factor-authentication-get-started-adfs
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GWKJBiGdIHzCOWt1m5O0ZLkqGtg="
last_modified: Sat, 05 Dec 2026 09:53:07 GMT
learn_updated_at: 2026-02-13T06:06:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/authentication/multi-factor-authentication-get-started-adfs
sha256: 9a7497c4f37721f5ba3a5e75fd0b321586928fb8b784ddc1b923565146e6850d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Two-step verification Microsoft Entra multifactor authentication and ADFS - Microsoft Entra ID

![Microsoft Entra multifactor authentication and ADFS getting started](media/multi-factor-authentication-get-started-adfs/adfs.png)

If your organization has federated your on-premises Active Directory with Microsoft Entra ID using AD FS, there are two options for using Microsoft Entra multifactor authentication.

- Secure cloud resources using Microsoft Entra multifactor authentication or Active Directory Federation Services
- Secure cloud and on-premises resources using Azure Multifactor Authentication Server

The following table summarizes the verification experience between securing resources with Microsoft Entra multifactor authentication and AD FS

| Verification Experience - Browser-based Apps | Verification Experience - Non-Browser-based Apps |
| --- | --- |
| Securing Microsoft Entra resources using Microsoft Entra multifactor authentication | - The first verification step is performed on-premises using AD FS.<br>- The second step is a phone-based method carried out using cloud authentication. |
| Securing Microsoft Entra resources using Active Directory Federation Services | - The first verification step is performed on-premises using AD FS.<br>- The second step is performed on-premises by honoring the claim. |

Caveats with app passwords for federated users:

- App passwords are verified using cloud authentication, so they bypass federation. Federation is only actively used when setting up an app password.
- On-premises Client Access Control settings aren't honored by app passwords.
- You lose on-premises authentication-logging capability for app passwords.
- Account disable/deletion may take up to three hours for directory sync, delaying disable/deletion of app passwords in the cloud identity.

For information on setting up either Microsoft Entra multifactor authentication or the Azure Multifactor Authentication Server with AD FS, see the following articles:

- [Secure cloud resources using Microsoft Entra multifactor authentication and AD FS](howto-mfa-adfs)
- [Secure cloud and on-premises resources using Azure Multifactor Authentication Server with Windows Server](howto-mfaserver-adfs-windows-server)
- [Secure cloud and on-premises resources using Azure Multifactor Authentication Server with AD FS 2.0](howto-mfaserver-adfs-2)

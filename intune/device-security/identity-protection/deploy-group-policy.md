---
source: https://learn.microsoft.com/intune/device-security/identity-protection/deploy-group-policy
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "KPV1R7OyqTv5T1fcx3/T+IwVNVQ="
last_modified: Fri, 04 Dec 2026 08:29:35 GMT
learn_updated_at: 2026-04-15T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-security/identity-protection/deploy-group-policy
sha256: eb69b10faba873823d07e578b3ff2887576aa38d89582de6a780c06736185433
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy policy for Windows Hello to groups of Windows devices - Microsoft Intune

Important

In July 2024, the following Intune profiles for identity protection and account protection were deprecated and replaced by a new consolidated profile named *Account protection*. This newer profile is found in the account protection policy node of endpoint security, and is the only profile template that remains available to create new policy instances for identity and account protection. The settings from this new profile are also available through the settings catalog.

Any instances of the following older profiles that you have created remain available to use and edit:

- *Identity protection* – previously available from *Devices* &gt; *Configuration* &gt; *Create* &gt; *New Policy* &gt; *Windows 10 and later* &gt; *Templates* &gt; *Identity Protection*
- *Account protection (Preview)* – previously available from *Endpoint Security* &gt; *Account protection* &gt; *Windows 10 and later* &gt; *Account protection ( Preview)*

Microsoft Intune supports use of *Account protection* profiles to manage Windows Hello for Business on your managed Windows devices. [Windows Hello for Business](/en-us/windows/security/identity-protection/hello-for-business/hello-overview) is a method for signing in to Windows devices by replacing passwords, smart cards, and virtual smart cards.

Applies to:

- Windows

When you use Intune Account protection profiles to manage Windows Hello for Business settings, you can:

- Enable Windows Hello for Business for devices and users
- Set device PIN requirements, including a minimum or maximum PIN length
- Allow gestures, such as a fingerprint, that users can (or can't use) to sign in to devices

In addition to Account protection profiles, Intune supports the following options to manage settings for Windows Hello for Business:

- [During device enrollment](configure-tenant-wide-policy): Configure tenant-wide policy that applies Windows Hello settings to devices at the time the device enrolls with Intune.
- [Security baselines](../security-baselines/overview): Some settings for Windows Hello can be managed through Intune's security baselines, like the baselines for *Microsoft Defender for Endpoint security* or *Security Baseline for Windows 10 and later*.
- [Settings catalog](../../device-configuration/settings-catalog/): The settings from endpoint security Account protection profiles are available in the Intune settings catalog.

Note

For customers looking to configure Windows Holographic for Business, please use [DeviceLock CSP](/en-us/windows/client-management/mdm/policy-csp-devicelock)

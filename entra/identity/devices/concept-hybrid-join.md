---
source: https://learn.microsoft.com/entra/identity/devices/concept-hybrid-join
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "OiUCQFzntsnpP3DIufLFyqxI+nI="
last_modified: Tue, 08 Dec 2026 09:08:11 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/devices/concept-hybrid-join
sha256: 502c87ce2fdfbdcd1dee0cca02a5ba01cdbe81132696b1fb5c69f17b97da8342
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What is a Microsoft Entra hybrid joined device? - Microsoft Entra ID

Organizations with existing Active Directory implementations can benefit from some of the functionality provided by Microsoft Entra ID by implementing Microsoft Entra hybrid joined devices. These devices are joined to your on-premises Active Directory and registered with Microsoft Entra ID.

Microsoft Entra hybrid joined devices require network line of sight to your on-premises domain controllers periodically. Without this connection, devices become unusable. If this requirement is a concern, consider [Microsoft Entra joining](concept-directory-join) your devices.

| Microsoft Entra hybrid join | Description |
| --- | --- |
| **Definition** | Joined to on-premises Microsoft Windows Server Active Directory and Microsoft Entra ID requiring organizational account to sign in to the device |
| **Primary audience** | Suitable for hybrid organizations with existing on-premises Microsoft Windows Server Active Directory infrastructure |
|  | Applicable to all users in an organization |
| **Device ownership** | Organization |
| **Operating Systems** | Windows 11 or Windows 10 except Home editions |
|  | Windows Server 2016, 2019, and 2022 |
| **Provisioning** | Windows 11, Windows 10, Windows Server 2016/2019/2022 |
|  | Domain join by IT and autojoin via Microsoft Entra Connect or AD FS config |
|  | Domain join by Windows Autopilot and autojoin via Microsoft Entra Connect or AD FS config |
| **Device sign in options** | Organizational accounts using: |
|  | Password |
|  | [Passwordless](../authentication/concept-authentication-passkeys-fido2) options like [Windows Hello for Business](/en-us/windows/security/identity-protection/hello-for-business/hello-planning-guide) and FIDO2.0 security keys. |
| **Device management** | [Group Policy](/en-us/mem/configmgr/comanage/faq#my-environment-has-too-many-group-policy-objects-and-legacy-authenticated-apps--do-i-have-to-use-hybrid-azure-ad-) |
|  | [Configuration Manager standalone or co-management with Microsoft Intune](/en-us/mem/configmgr/comanage/overview) |
| **Key capabilities** | single sign-on (SSO) to both cloud and on-premises resources |
|  | Conditional Access through Domain join or through Intune if co-managed |
|  | [Self-service Password Reset and Windows Hello PIN reset on lock screen](../authentication/howto-sspr-windows) |

When enabled, Microsoft Entra Cloud Sync can synchronize Active Directory computer objects to Microsoft Entra ID for Microsoft Entra hybrid join. It doesn't configure AD FS or other federation settings. For configuration steps, see [Configure device sync with Microsoft Entra Cloud Sync](../hybrid/cloud-sync/device-sync).

![Diagram showing Active Directory Domain Services sending device information to Microsoft Entra ID for hybrid join.](media/concept-hybrid-join/azure-ad-hybrid-joined-device.png)

## Scenarios

Use Microsoft Entra hybrid joined devices if:

- You want to continue to use [Group Policy](/en-us/mem/configmgr/comanage/faq#my-environment-has-too-many-group-policy-objects-and-legacy-authenticated-apps--do-i-have-to-use-hybrid-azure-ad-) to manage device configuration.
- You want to continue to use existing imaging solutions to deploy and configure devices.
- You have Win32 apps deployed to these devices that rely on Active Directory machine authentication.

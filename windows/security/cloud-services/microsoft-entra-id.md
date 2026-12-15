---
source: https://learn.microsoft.com/windows/security/cloud-services/microsoft-entra-id
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "PdYF0H99sRkXpCOZVqEKdawtr7c="
last_modified: Fri, 04 Dec 2026 09:58:31 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/cloud-services/microsoft-entra-id
sha256: 743bfdc58391dcc8f6f3d8d220a8f75e39e10bde6c216310a1fd335b1934828b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra ID

## Microsoft Entra ID at a glance

Microsoft Entra ID is a comprehensive cloud-based identity management solution that helps enable secure access to applications, networks, and other resources and guard against threats. Microsoft Entra ID can also be used with Windows Autopilot for zero-touch provisioning of devices preconfigured with corporate security policies.

Organizations can deploy Microsoft Entra ID joined devices to enable access to both cloud and on-premises apps and resources. Access to resources can be controlled based on the Microsoft Entra ID account and Conditional Access policies applied to the device. For the most seamless and streamlined end-to-end single sign-on (SSO) experience, we recommend users configure Windows Hello for Business during the out-of-box experience for easy passwordless sign-in to Entra ID.

Users wanting to connect to Microsoft Entra on their personal devices, can do so by adding their work or school account to Windows. This action registers the user's personal device with Microsoft Entra ID, allowing IT admins to support users in "bring your own device" (BYOD) scenarios. Credentials are authenticated and bound to the joined device, and can't be copied to another device without explicit reverification.

[![Screenshot of the Entra account registration page.](../images/feature-overviews/device-registration.png)](../images/feature-overviews/device-registration.png#lightbox)

To provide more security and control for IT and a seamless experience for users, Microsoft Entra ID works with apps and services, including on-premises software and thousands of software-as-a-service (SaaS) applications. Microsoft Entra ID protections include single sign-on, multifactor authentication, conditional access policies, identity protection, identity governance, and privileged identity management.

Windows 11 works with Microsoft Entra ID to provide secure access, identity management, and single sign-on to apps and services from anywhere. Windows has built-in settings to add work or school accounts by syncing the device configuration to an Active Directory domain or Microsoft Entra ID tenant.

![Screenshot of the add work or school account in Settings.](../images/feature-overviews/access-work-or-school.png)

When a device is Microsoft Entra ID joined and managed with Microsoft Intune^[\[3\]](../overview#references)^, it receives the following security benefits:

- Default managed user and device settings and policies
- Single sign-in to all Microsoft Online Services
- Single sign-on (SSO) to enterprise and SaaS applications
- Full suite of authentication management capabilities using Windows Hello for Business
- No use of consumer Microsoft account identity

Organizations and users can join or register their Windows devices with Microsoft Entra ID to get a seamless experience to both native and web applications. In addition, users can set up Windows Hello for Business or FIDO2 security keys with Microsoft Entra ID and benefit from greater security with passwordless authentication.

In combination with Microsoft Intune, Microsoft Entra ID offers powerful security control through Conditional Access to restrict access to organizational resources to healthy and compliant devices. Note that Microsoft Entra ID is only supported on Windows Pro and Enterprise editions.

Every Windows device has a built-in local administrator account that must be secured and protected to mitigate any Pass-the-Hash (PtH) and lateral traversal attacks. Many customers have been using our standalone, on-premises Windows Local Administrator Password Solution (LAPS) to manage their domain-joined Windows machines. We heard from many organizations that LAPS support was needed as they modernized their Windows environment to join directly to Microsoft Entra ID.

### Learn more

- [Microsoft Entra ID documentation](/en-us/entra/identity/)
- [Conditional Access overview](/en-us/entra/identity/conditional-access/overview)
- [Microsoft Entra plans and pricing](https://www.microsoft.com/security/business/microsoft-entra-pricing)
- [Windows Autopilot](windows-autopilot)
- [Microsoft Intune](microsoft-intune)
- [Windows Hello for Business](../identity-protection/hello-for-business/)
- [FIDO2 security keys](../identity-protection/fido2-security-keys)
- [Microsoft Entra joined devices](/en-us/entra/identity/devices/concept-directory-join)
- [Microsoft Entra registered devices](/en-us/entra/identity/devices/concept-device-registration)
- [PRT protection](/en-us/entra/identity/devices/concept-primary-refresh-token#how-is-the-prt-protected)
- [Token protection](/en-us/entra/identity/conditional-access/concept-token-protection)
- [Windows Local Administrator Password Solution (LAPS)](windows-laps)
- [Microsoft Entra Private Access](/en-us/entra/global-secure-access/concept-private-access)
- [Microsoft Entra Internet Access](/en-us/entra/global-secure-access/concept-internet-access)
- [Global Secure Access client for Windows](/en-us/entra/global-secure-access/how-to-install-windows-client)
- [Enterprise State Roaming](/en-us/entra/identity/devices/enterprise-state-roaming-enable)

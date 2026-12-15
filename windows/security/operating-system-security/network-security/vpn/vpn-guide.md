---
source: https://learn.microsoft.com/windows/security/operating-system-security/network-security/vpn/vpn-guide
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "k+hCaeEaPSRmZDMSh7CqOau5Ums="
last_modified: Sat, 05 Dec 2026 14:12:19 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/vpn/vpn-guide
sha256: 42d1cb91b94743d43449cff15c3aa3bc8d6f999c50a7ccb98976bc0f9dbf03a7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Virtual private network (VPN)

## Virtual private network (VPN) at a glance

Organizations rely on Windows to provide reliable, secure, and manageable virtual private network (VPN) solutions. The Windows VPN client platform includes built-in VPN protocols, configuration support, a common VPN user interface, and programming support for custom VPN protocols. You can find VPN apps in the Microsoft Store for both enterprise and consumer VPNs, including apps for the most popular enterprise VPN gateways.

In Windows 11, we integrated the most commonly used VPN controls right into the Windows 11 Quick Actions pane. From the Quick Actions pane, users can verify the status of their VPN, start and stop the connection, and easily open Settings for more controls.

The Windows VPN platform connects to Microsoft Entra ID^[\[3\]](../../../overview#references)^ and Conditional Access for single sign-on, including multifactor authentication (MFA) through Microsoft Entra ID. The VPN platform also supports classic domain-joined authentication. Microsoft Intune^[\3\]](../../../overview#references)^ and other device management solutions support it. The flexible VPN profile supports both built-in protocols and custom protocols. It can configure multiple authentication methods and can be automatically started as needed or manually started by the end user. It also supports split-tunnel VPN and exclusive VPN with exceptions for trusted external sites.

With Universal Windows Platform (UWP) VPN apps, end users never get stuck on an old version of their VPN client. The store automatically updates VPN apps as needed. Naturally, your IT admins control the updates.

The Windows VPN platform is tuned and hardened for cloud-based VPN providers like Azure VPN. Features like Microsoft Entra ID authentication, Windows user interface integration, plumbing IKE traffic selectors, and server support are all built into the Windows VPN platform. The integration into the Windows VPN platform leads to a simpler IT admin experience. User authentication is more consistent, and users can easily find and control their VPN.

**Learn more:**

- [Windows VPN technical guide](/en-us/windows/security/operating-system-security/network-security/vpn/vpn-guide)

## Virtual private network (VPN) in depth

This guide walks you through the decisions to make for Windows clients in your organization's VPN solution, and how to configure your devices. This guide references the [VPNv2 Configuration Service Provider (CSP)](/en-us/windows/client-management/mdm/vpnv2-csp) and provides mobile device management (MDM) configuration instructions using Microsoft Intune.

To create a Windows VPN device configuration profile see: [Windows device settings to add VPN connections using Intune](/en-us/mem/intune/configuration/vpn-settings-windows-10).

Note

This guide does not explain server deployment.

## Windows edition and licensing requirements

The following table lists the Windows editions that support Virtual private network (VPN):

| Windows Pro | Windows Enterprise | Windows Pro Education/SE | Windows Education |
| --- | --- | --- | --- |
| Yes | Yes | Yes | Yes |

Virtual private network (VPN) license entitlements are granted by the following licenses:

| Windows Pro/Pro Education/SE | Windows Enterprise E3 | Windows Enterprise E5 | Windows Education A3 | Windows Education A5 |
| --- | --- | --- | --- | --- |
| Yes | Yes | Yes | Yes | Yes |

For more information about Windows licensing, see [Windows licensing overview](/en-us/windows/whats-new/windows-licensing).

## In this guide

| Article | Description |
| --- | --- |
| [VPN connection types](vpn-connection-type) | Select a VPN client and tunneling protocol |
| [VPN routing decisions](vpn-routing) | Choose between split tunnel and force tunnel configuration |
| [VPN authentication options](vpn-authentication) | Select a method for Extensible Authentication Protocol (EAP) authentication. |
| [VPN and conditional access](vpn-conditional-access) | Use Microsoft Entra policy evaluation to set access policies for VPN connections. |
| [VPN name resolution](vpn-name-resolution) | Decide how name resolution should work |
| [VPN auto-triggered profile options](vpn-auto-trigger-profile) | Set a VPN profile to connect automatically by app or by name, to be "always on", and to not trigger VPN on trusted networks |
| [VPN security features](vpn-security-features) | Configure traffic filtering, connect a VPN profile to Windows Information Protection (WIP), and more |
| [VPN profile options](vpn-profile-options) | Combine settings into single VPN profile using XML |

## Learn more

- [Create VPN profiles to connect to VPN servers in Intune](/en-us/mem/intune/configuration/vpn-settings-configure)

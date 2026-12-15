---
source: https://learn.microsoft.com/windows/security/operating-system-security/network-security/vpn/vpn-connection-type
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "99qmjD2JzGHPYKlmuHjFRD1nKyw="
last_modified: Fri, 04 Dec 2026 02:43:41 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/vpn/vpn-connection-type
sha256: db4ce355d0cf9b98d798532d5503f5b17f8b756c6307214c600336853d1bc6f0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# VPN connection types

VPNs are point-to-point connections across a private or public network, like the Internet. A VPN client uses special TCP/IP or UDP-based protocols, called *tunneling protocols*, to make a virtual call to a virtual port on a VPN server. In a typical VPN deployment, a client initiates a virtual point-to-point connection to a remote access server over the Internet. The remote access server answers the call, authenticates the caller, and transfers data between the VPN client and the organization's private network.

There are many options for VPN clients. In Windows, the built-in plug-in and the Universal Windows Platform (UWP) VPN plug-in platform are built on top of the Windows VPN platform. This article focuses on the Windows VPN platform clients and the features that can be configured.

![VPN connection types.](images/vpn-connection.png)

## Built-in VPN client

Tunneling protocols:

- [Internet Key Exchange version 2 (IKEv2)](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/ff687731%28v=ws.10%29): configure the IPsec/IKE tunnel cryptographic properties using the **Cryptography Suite** setting in the [VPNv2 Configuration Service Provider (CSP)](/en-us/windows/client-management/mdm/vpnv2-csp).
- [L2TP](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/ff687761%28v=ws.10%29): L2TP with pre-shared key (PSK) authentication can be configured using the **L2tpPsk** setting in the [VPNv2 CSP](/en-us/windows/client-management/mdm/vpnv2-csp).
- [PPTP](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/ff687676%28v=ws.10%29)
- [SSTP](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/ff687819%28v=ws.10%29): SSTP can't be configured using MDM, but it's one of the protocols attempted in the **Automatic** option

    Note

    When a VPN plug-in is used, the adapter will be listed as an SSTP adapter, even though the VPN protocol used is the plug-in's protocol.
- Automatic: the **Automatic** option means that the device tries each of the built-in tunneling protocols until one succeeds. It attempts from most secure to least secure. Configure **Automatic** for the **NativeProtocolType** setting in the [VPNv2 CSP](/en-us/windows/client-management/mdm/vpnv2-csp).

## Universal Windows Platform VPN plug-in

Using the UWP platform, non-Microsoft VPN providers can create app-containerized plug-ins using WinRT APIs, eliminating the complexity and problems often associated with writing to system-level drivers.

There are many Universal Windows Platform VPN applications, such as Pulse Secure, Cisco AnyConnect, F5 Access, SonicWall Mobile Connect, and Check Point Capsule. If you want to use a UWP VPN plug-in, work with your vendor for any custom settings needed to configure your VPN solution.

## Configure connection type

See [VPN profile options](vpn-profile-options) and [VPNv2 CSP](/en-us/windows/client-management/mdm/vpnv2-csp) for XML configuration.

The following image shows connection options in a VPN Profile configuration policy using Microsoft Intune:

![Available connection types.](images/vpn-connection-intune.png)

In Intune, you can also include custom XML for non-Microsoft plug-in profiles:

![Custom XML.](images/vpn-custom-xml-intune.png)

---
source: https://learn.microsoft.com/windows/security/operating-system-security/network-security/zero-trust-dns/considerations-zero-trust-dns
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "B5uF8Xsz5kNGkJPpg2RDpnim3ss="
last_modified: Sat, 05 Dec 2026 17:28:57 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/zero-trust-dns/considerations-zero-trust-dns
sha256: e727aa6505798a44fe9197d81d9079587eed0f0f524a02c1d08a9f223edc55d4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Considerations for running Zero Trust DNS

This article outlines the main technologies and solutions that may be impacted when Zero Trust DNS (ZTDNS) is deployed in an enterprise environment, along with recommended mitigations and workarounds.

## Overview

Zero Trust DNS is a powerful Windows feature that enables administrators to lock down outbound IP-based traffic to endpoints resolved by a Protective DNS server. However, ZTDNS breaks certain networking features and protocols by design, as it blocks all outbound traffic that can't be associated with a domain name resolved by trusted DNS servers.

## Technologies impacted by ZTDNS deployment

### Printing services

**Impact**: ZTDNS blocks traditional network printer discovery that uses multicast DNS (mDNS).

**Mitigation**:

- Use [Microsoft Universal Print](https://www.microsoft.com/en-us/microsoft-365/windows/universal-print) for secure printer management.
- Universal Print resolves endpoints through ZTDNS instead of being discovered by using mDNS. For more information, see [Universal Print endpoints](/en-us/universal-print/fundamentals/universal-print-faqs#what-are-the-set-of-endpoints-that-universal-print-uses-).

### File sharing

**Impact**:

- ZTDNS might block discovering file shares over local network.

**Mitigation**:

- Configure Protective DNS servers to also serve as local network DNS servers for internal file shares.
- Ensure file sharing solutions use DNS-discoverable endpoints.
- Migrate to cloud-based file hosting solutions like [SharePoint](https://www.microsoft.com/microsoft-365/sharepoint/collaboration/), [OneDrive for Business](https://www.microsoft.com/microsoft-365/onedrive/onedrive-for-business), or [Azure Files](https://azure.microsoft.com/products/storage/files/).

### Peer-to-peer sharing and Windows Update

**Impact**:

- Blocks local network peer-to-peer sharing between devices.
- Increases traffic to Windows Update services since it blocks peer-to-peer sharing of downloaded updates between devices on the same network.

**Mitigation**:

- Deploy [Microsoft Connected Cache (MCC)](/en-us/windows/deployment/do/mcc-ent-edu-overview) for enterprises or [Windows Server Update Services (WSUS)](/en-us/windows-server/administration/windows-server-update-services/get-started/windows-server-update-services-wsus) to reduce traffic to Windows Update services.

### Media streaming and casting

**Impact**:

- Blocks local network media discovery for streaming and casting.

**Mitigation**:

- Migrate to cloud-based media services where possible.
- Consider physical display connections instead of wireless casting.

### Teleconferencing and video communication

**Impact**:

- Blocks WebRTC traffic. Teleconferencing applications like Teams use WebRTC, which discovers IP addresses through STUN and TURN, bypassing DNS.

**Mitigation**:

- Configure IP address exceptions for vendor-documented IP ranges.

    `netsh ztdns add exception name=AppWebRTC description="App WebRTC ranges" subnets=<vendor-provided-ranges>`
- Add exceptions for IP ranges documented for [Microsoft 365 services](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges?view=o365-worldwide&amp;preserve-view=true) including Teams.

### Applications with hard-coded IP addresses

**Impact**:

- The policy blocks applications that use hard-coded IP addresses or non-DNS discovery mechanisms.

**Mitigation**:

- Use audit mode first to identify affected applications.
- Create targeted IP exceptions only when necessary.
- Work with application vendors to support DNS-based discovery.
- Consider application modernization or replacement where feasible.

### Network access through captive portals

**Impact**:

- Users can't access captive portal gated networks.

**Reasoning**:

- ZTDNS currently doesn't support this scenario.
- Captive portals rely on plain-text DNS query interception to redirect clients to a captive portal page. When ZTDNS is enabled, no plain-text DNS traffic is emitted.

### Browser DNS clients

**Impact**:

- Browsers with built-in encrypted DNS clients, such as Edge and Chrome, might not resolve names or send traffic.

**Mitigation**:

- Set browser management policies to turn off built-in DNS clients:
    - [Microsoft Edge BuiltInDnsClientEnabled policy](/en-us/deployedge/microsoft-edge-policies#builtindnsclientenabled)
    - [Chrome BuiltInDnsClientEnabled policy](https://chromeenterprise.google/policies/#BuiltInDnsClientEnabled)
- Make sure browsers and other custom applications use the Windows system DNS resolver.

## Technologies that can bypass ZTDNS

### VPN and SASE/SSE tunnels

**Behavior**:

- VPN and SASE/SSE solutions work when the gateway is resolved by a trusted DNS server or when the IP is manually permitted.
- All tunneled traffic appears associated with the gateway's domain name or exception, not the actual destination.

**Considerations**:

- Maintain domain name auditing at tunnel exit nodes.
- Implement similar lockdown functionality at the tunnel endpoint.
- Ensure tunnel gateways are properly configured in ZTDNS exceptions.

### Virtualization and stack bypass technologies

**Behavior**:

- Virtual machines with their own networking stacks bypass ZTDNS since their traffic isn't routed through host TCP/IP stack.
- Any technology bypassing Windows Filtering Platform like Express Data Path (XDP) and Data Plane Development Kit (DPDK) also bypass ZTDNS enforcement.

**Considerations**:

- Plan separate network security controls for virtualized environments.
- Inventory applications using stack bypass technologies and implement alternative security controls for these applications.

## Conclusion

While ZTDNS provides powerful security capabilities aligned with Zero Trust principles, successful deployment requires careful planning and consideration of the technologies in your environment. Use audit mode extensively, plan appropriate mitigations, and consider modernizing applications that rely on insecure networking protocols to maximize the security benefits of ZTDNS deployment.

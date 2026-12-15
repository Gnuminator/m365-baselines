---
source: https://learn.microsoft.com/windows/security/operating-system-security/network-security/vpn/vpn-name-resolution
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "sNpn5vPh75vnPnGpdF2umbsneco="
last_modified: Fri, 04 Dec 2026 09:59:09 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/vpn/vpn-name-resolution
sha256: 981f57eb821db7be1df70d0f9b4504ca92dd8024ff6570392021a9afd02682a5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# VPN name resolution

When the VPN client establishes a connection, it receives an IP address and, optionally, the IP address of one or more DNS servers.

The name resolution setting in the VPN profile determines how name resolution works on the system when the VPN connection is established:

1. The network stack looks at the Name Resolution Policy table (NRPT) for any matches, and tries a resolution if a match is found
2. If no match is found, the DNS suffix on the most preferred interface based on the interface metric is appended to the name (if a short name is used). A DNS query is sent to the preferred interface
3. If the query times out, the DNS suffix search list is used in order and DNS queries are sent on all interfaces

## Name Resolution Policy table (NRPT)

The NRPT is a table of namespaces that determines the DNS client's behavior when issuing name resolution queries and processing responses. It's the first place that the stack will look after the DNSCache.

There are three types of name matches that can set up for NRPT:

- Fully qualified domain name (FQDN) that can be used for direct matching to a name
- Suffix match results in either a comparison of suffixes (for FQDN resolution) or the appending of the suffix (if using short name)
- Any resolution should attempt to first resolve with the proxy server/DNS server with this entry

NRPT is set using the `VPNv2/<ProfileName>/DomainNameInformationList` node of the [VPNv2 CSP](/en-us/windows/client-management/mdm/vpnv2-csp). You can use the same node to configure a Web proxy server or DNS.

To learn more about NRPT, see [Introduction to the NRPT](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/ee649207%28v=ws.10%29).

## DNS suffix

The DNS suffix setting is used to configure the primary DNS suffix for the VPN interface and the suffix search list after the VPN connection is established.

Primary DNS suffix is set using the `VPNv2/<ProfileName>/DnsSuffix` node.

[Learn more about primaryDNS suffix](/en-us/previous-versions/windows/it-pro/windows-2000-server/cc959611%28v=technet.10%29)

## Persistent name resolution rules

You can configure *persistent* name resolution rules. Name resolution for the specified items is done over the VPN.

Persistent name resolution is set using the `VPNv2/<ProfileName>/DomainNameInformationList/<dniRowId>/Persistent` node.

## Configure name resolution

See [VPN profile options](vpn-profile-options) and [VPNv2 CSP](/en-us/windows/client-management/mdm/vpnv2-csp) for XML configuration.

The following image shows name resolution options in a VPN Profile configuration policy using Microsoft Intune.

[![Creation of VPN profile in Intune: DNS options.](images/vpn-name-intune.png)](images/vpn-name-intune.png#lightbox)

The fields in **Add or edit DNS rule** in the Intune profile correspond to the XML settings shown in the following table.

| Field | XML |
| --- | --- |
| **Name** | **VPNv2/*ProfileName*/DomainNameInformationList/*dniRowId*/DomainName** |
| **Servers (comma separated)** | **VPNv2/*ProfileName*/DomainNameInformationList/*dniRowId*/DnsServers** |
| **Proxy server** | **VPNv2/*ProfileName*/DomainNameInformationList/*dniRowId*/WebServers** |

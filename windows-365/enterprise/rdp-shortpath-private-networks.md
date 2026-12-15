---
source: https://learn.microsoft.com/windows-365/enterprise/rdp-shortpath-private-networks
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "cfQ3WAueJvwnNGsLffYmlzTKbRQ="
last_modified: Fri, 04 Dec 2026 02:48:37 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/rdp-shortpath-private-networks
sha256: 74558b80ac7667adca5855b06607c275f7eafe723f72462bfd5e6763d38a068a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use DS Shortpath for private networks with Windows 365 Cloud PCs.

You can use Direct Stream (DS) Shortpath for private networks with your Windows 365 Cloud PCs.

## Requirements

To use DS Shortpath for private networks with Windows 365, you must meet these requirements:

- Cloud PCs provisioned on the customer's private network. Private networks are supported with [Azure network connections](deployment-options). Microsoft hosted networks aren't supported.
- Cloud PC
- Enable a UDP listener on the UDP port 3390.
- Direct line-of-sight connectivity between the client and the Cloud PC. This means that the client can connect directly to the Cloud PC on port 3390 (default):

    - Without being blocked by firewalls (including the Windows Firewall) or Network Security Group.
    - Using a managed network such as:
    - [ExpressRoute private peering](/en-us/azure/expressroute/expressroute-circuit-peerings).
    - Site-to-site or Point-to-site VPN (IPsec), like [Azure VPN Gateway](/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways).

If you're using other VPN types to connect to Azure, a UDP-based VPN provides better performance. While most TCP-based VPN solutions support nested UDP, they add inherited overhead of TCP congestion control, which slows down DS performance.

## Enable DS Shortpath for private networks

To [configure and enable DS Shortpath for private networks, visit the Azure Virtual Desktop documentation page](/en-us/azure/virtual-desktop/configure-rdp-shortpath?tabs=managed-networks) and follow the instructions.

## DS Shortpath benefits

The default connectivity to a Windows 365 Cloud PC is through a TCP connection that traverses a gateway using the [reverse connect](/en-us/azure/virtual-desktop/network-connectivity) transport. The reverse transport means that there’s no need for inbound connectivity to the Cloud PC to connect DS traffic.

DS Shortpath builds on the TCP connection and provides, when possible, another direct connection between the Remote Desktop client and the Windows 365 Cloud PC. This connection uses UDP as the underlying transport protocol. This UDP connection is a direct connection over the network that is managed by the customer.

![Diagram of RDP Shortpath process.](media/rdp-shortpath-private-networks/private-rdp-diagram.png)

A. After authentication, a WebSocket reverse connect using TCP is established over port 443.

B. UDP over private network using port 3390. If UDP connection is established successfully, the DS session switches to this path.

For more information about DS Shortpath benefits, see [Key benefits](/en-us/azure/virtual-desktop/shortpath-public#key-benefits).

## DS Shortpath connection process

When you use DS Shortpath, the connection with the Cloud PC proceeds as follows:

1. The DS connection establishes a TCP-based connection using the reverse connect transport through the Gateway (in the same way as it does for connectivity without DS Shortpath).
2. The Cloud PC sends the list of its IPv4 and IPv6 addresses to the client.
3. The client starts the background thread to establish a parallel UDP-based transport directly to one of the Cloud PC's IP addresses.
4. While the client is probing the provided IP addresses, it continues to establish the initial connection over the reverse connect transport to ensure there's no delay in the user connection.
5. If the client has a direct connection to the Cloud PC, the client establishes a secure connection using TLS over reliable UDP.
6. After establishing the DS Shortpath transport, all Dynamic Virtual Channels (DVCs), including remote graphics, input, and device redirection, are moved to the new transport. However, if a firewall or network topology prevents the client from establishing direct UDP connectivity, DS continues with a reverse connect transport.

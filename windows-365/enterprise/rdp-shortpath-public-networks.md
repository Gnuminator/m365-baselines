---
source: https://learn.microsoft.com/windows-365/enterprise/rdp-shortpath-public-networks
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "6tL75xtslYln6LTcGLQZzzRzle4="
last_modified: Fri, 04 Dec 2026 07:09:37 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/rdp-shortpath-public-networks
sha256: 844b00dbfce03c824cd479603ffe5437a1e0d14f467c25985e5151626d24a394
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use DS Shortpath for public networks with Windows 365 Cloud PCs.

You can now use Direct Stream (DS) Shortpath for public networks with your Windows 365 Cloud PCs. DS Shortpath for public networks can provide another connection path for improved Cloud PC connectivity, especially in suboptimal network conditions.

## Availability

| Environment | DS Shortpath using STUN | DS Shortpath using TURN |
| --- | --- | --- |
| Azure public cloud | Generally available | Generally available |
| Azure Government | Generally available | Generally available |

## Requirements

To use DS Shortpath for public networks with Windows 365, you must meet these requirements:

- Cloud PC (session host)
    - UDP outbound to all public IP space (because, in most cases, it’s not possible to know the source IP address of the connecting PC).
    - STUN server IP ranges on UDP port 3478.
- Client PC Network
    - UDP outbound:
        - To the public IP addresses assigned to Network Address Translation (NAT) gateway or the Azure Firewall in an Azure Hosted Network Scenario.
        - For a Microsoft Hosted network scenario, all public IP spaces.

## Required network endpoints

The required network endpoints vary by cloud environment. Select your environment to view the applicable IP ranges and port requirements.

# [Azure cloud](#tab/azure)
| # | DS method | FQDN | IP address | Protocol/port | Description |
| --- | --- | --- | --- | --- | --- |
| 1 | TCP-based DS | `*.wvd.microsoft.com` | `40.64.144.0/20` | TCP 443 | TCP-based DS connection. The initial connection to every session host or Cloud PC uses this connection. |
| 2 | UDP-based DS via TURN | N/A | `51.5.0.0/16` | UDP 3478 | Relayed UDP-based DS connection using TURN servers. This method works when direct connectivity isn't possible. |
| 3 | UDP-based DS using STUN | N/A | `51.5.0.0/16` | UDP 1024-65535 Default: 49152-65535 | Direct one-to-one UDP connection between the user device and the session host or Cloud PC. |

# [Azure for US Government](#tab/azure-government)
| # | DS method | FQDN | IP address | Protocol/port | Description |
| --- | --- | --- | --- | --- | --- |
| 1 | TCP-based DS | N/A | `20.159.80.0/24` | TCP 443 | TCP-based DS connection. The initial connection to every session host or Cloud PC uses this connection. |
| 2 | UDP-based DS via TURN | N/A | `20.140.236.0/22` | UDP 3478 | Relayed UDP-based DS connection using TURN servers. |
| 3 | UDP-based DS using STUN | N/A | `20.140.236.0/22` | UDP 1024-65535 Default: 49152-65535 | Direct one-to-one UDP connection between the user device and the session host. |

## Enable DS Shortpath for public networks

To enable DS Shortpath for public networks, visit the following Azure Virtual Desktop documentation page and follow the instructions:

[Enable DS Shortpath for public networks](/en-us/azure/virtual-desktop/rdp-shortpath?tabs=public-networks).

## Verify UDP connectivity

UDP connectivity can be checked within the “Connection Information” section of a Remote session. For more information, see [Verify DS Shortpath is working](/en-us/azure/virtual-desktop/configure-rdp-shortpath?tabs=public-networks#verify-rdp-shortpath-is-working).

## DS Shortpath benefits

The default connectivity to a Windows 365 Cloud PC is through a TCP connection that traverses a gateway using the [reverse connect](/en-us/azure/virtual-desktop/network-connectivity) transport. The reverse transport means that there’s no need for inbound connectivity to the Cloud PC (session host) to connect DS traffic.

DS Shortpath enhances the TCP connection by providing an additional direct or relay-based connection between the Remote Desktop client and the Windows 365 Cloud PC using UDP. This improves connection reliability, reduces latency, and increases available bandwidth.

![Diagram of RDP Shortpath process](media/rdp-shortpath-public-networks/rdp-shortpath-diagram.png)

For more information about DS Shortpath benefits, see [Key benefits](/en-us/azure/virtual-desktop/rdp-shortpath?tabs=public-networks#key-benefits).

## DS Shortpath connection process

When you use DS Shortpath, the connection with the Cloud PC proceeds as follows:

1. The DS connection establishes a TCP-based connection using the reverse connect transport through the Gateway (in the same way as it does for connectivity without DS Shortpath).
2. If DS Shortpath is enabled on the Cloud PC (session host), the service creates a UDP socket on all viable network interfaces.
3. To test connectivity, the service attempts to connect to a Windows 365 STUN server on the public internet through UDP port 3478. This step also establishes the external IP address of the NAT router.
4. The Cloud PC's candidate table lists the public IP and listener port that it has reachable connectivity on. This information is provided to the connecting client through the established TCP session.
5. The client sends its list of reachable public IP addresses/ports to the Cloud PC.
6. Both parties attempt a connection at the same time. Because both are creating outbound connections, it often allows connectivity to be established through firewalls because no inbound initiated connectivity occurs. If this connection is not established, then an indirect UDP connection is attempted using relay.
7. If connectivity is successful, the service evaluates if the connection is the fastest path. If it is, all dynamic virtual channels (such as graphics, input, device redirection, and more) switch to the new transport flow.

## Indirect UDP connection using TURN

By default, Indirect UDP connections using TURN is turned on for everyone. You can turn off UDP connections for public (and private) DS Shortpath as described in [POlicy CSP - ADMX_TerminalServer](/en-us/windows/client-management/mdm/policy-csp-admx-terminalserver#admx-terminalserver-ts_select_transport) and set **ADMX\_TerminalServer/TS\_SELECT\_TRANSPORT** to **Use only TCP**.

## Known issues

The DS Shortpath for public networks may not work with Cloud PCs where:

- Double NAT is in place. For example, if the traffic is routed through a Secure Web Gateway (SWG) or proxy where the connection uses a NAT twice (first, on egress from Azure and, second, from the VPN/SWG endpoint.)
- The connection is routed through an internet proxy or other inspection device.
- Any network that restricts UDP access or limits access to specific ports or IP ranges.
- Carrier Grade NAT (CGN) is used. Where the network shares a public IP address with other networks.
- TURN‑based connections are **susceptible to connection drops during TURN relay updates**. These updates typically occur during planned maintenance windows but may occasionally occur outside the planned window due to urgent Azure infrastructure fixes. **In all of the above scenarios, the client automatically reconnects within a few seconds.**

For more technical details on these scenarios, see [How DS Shortpath works](/en-us/azure/virtual-desktop/rdp-shortpath?tabs=public-networks#how-rdp-shortpath-works).

---

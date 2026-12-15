---
source: https://learn.microsoft.com/windows-365/enterprise/rdp-multipath
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MPHahfwDqU6x7huTKwrA3dDfGWo="
last_modified: Fri, 04 Dec 2026 08:55:05 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/rdp-multipath
sha256: 8ebcc8f4001c1763d3af7f7648f3bd76f6b51447b769d6c2c637e778362f4098
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use DS Multipath with Windows 365

## Overview

Direct Stream (DS) Multipath improves session resiliency by establishing multiple transport paths between the Windows App and your Cloud PC. By continuously monitoring these paths and automatically transitioning traffic when network conditions change, DS Multipath helps reduce session interruptions and maintain a more reliable remote desktop experience.

DS Multipath provides the following benefits:

- **Improved session resiliency** – Multiple transport paths help maintain connectivity during transient network issues and reduce the likelihood of session interruptions
- **Automatic path selection and failover** – DS Multipath continuously evaluates available transport paths and automatically uses the most reliable path.
- **Support for UDP and TCP connectivity scenarios** – Users can benefit from DS Multipath across a variety of network environments, including networks where UDP connectivity is restricted.
- **Seamless integration** – No additional configuration is required beyond ensuring your environment meets the prerequisites and is configured to use DS Shortpath.

DS Multipath automatically maintains multiple transport paths between the Windows App and your Cloud PC. If the active transport path becomes unavailable or degraded, traffic can transition to an alternate path to help maintain session continuity. If all transport paths are lost, such as during a local network outage, the connection attempts to recover once network connectivity is restored.

Important

- If all paths fail example due to a local network outage, the system attempts to reconnect once connectivity is restored.

### How does this work?

The following diagram illustrates how DS Multipath works with Windows 365 cloud PC. In this user scenario, the primary active transport path is UDP via STUN, supplemented by redundant UDP connections through a TURN server.

When UDP‑based DS Shortpath connectivity is available, UDP remains the preferred transport protocol for optimal performance and reliability. In addition to maintaining redundant UDP paths, Windows 365 Cloud PC can establish redundant TCP standby transport paths to improve overall session resiliency.\

![RDP Multipath with Redundant UDP and Websocket network paths](media/rdp-multipath/rdp-multipath-with-redundant-udp-and-websocket-network-paths.png)

### Availability

DS Multipath is available for Windows 365 across the following Azure environments:

| Environment | Redundant UDP transport paths | Redundant TCP transport paths |
| --- | --- | --- |
| Azure public cloud | Generally available | Generally available |
| Azure Government | Generally available | Generally available |

### Requirements

DS Multipath works automatically when the following prerequisites are met:

- Microsoft recommends configuring DS Shortpath as the primary transport protocol to maximize the resiliency benefits of DS Multipath. For more information, see [Configure DS Shortpath](/en-us/azure/virtual-desktop/rdp-shortpath?tabs=public-networks).
- Windows App for Windows:

    - Connections must be from a local Windows device using [Windows App, version 2.0.559.0](/en-us/windows-app/whats-new?tabs=windows) or later, which is the minimum supported version for DS Multipath. This version enables DS Multipath with multiple UDP transport paths.
    - To take advantage of the latest DS Multipath enhancements, including support for **multiple UDP transport paths and redundant TCP transport paths**, connections must use [Windows App Version 2.0.1069.0](/en-us/windows-app/whats-new?tabs=windows) or later
- Windows App for macOS Beta: DS Multipath with multiple UDP transport paths is supported with Windows App for macOS [Beta version 11.3.8 (3048)](https://install.appcenter.ms/orgs/rdmacios-k2vy/apps/microsoft-remote-desktop-for-mac/distribution_groups/udp%20test).
- Other platforms aren't currently supported.

Important

Microsoft recommends using **Windows App version 2.0.1069.0 or later and configuring DS Shortpath** as the primary transport protocol for the best DS Multipath experience. With Windows App version 2.0.559.0 or later, users benefit from DS Multipath with multiple UDP transport paths. With Windows App version 2.0.1069.0 or later, users gain the additional resiliency benefits of redundant TCP transport paths. If UDP connectivity is unavailable or restricted by network policy, DS Multipath can continue to provide resiliency through redundant TCP transport paths.

### Required network endpoints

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

### Port scaling considerations

When using DS Shortpath and DS Multipath, customers should plan firewall and network capacity with **per‑user port scaling** in mind.

Each active user session can establish **up to five outbound transport paths**:

- **Up to three UDP ports** for UDP‑based DS Shortpath and Multipath connections (for example, primary and redundant UDP paths discovered through STUN or TURN).
- **Up to two TCP ports** for TCP‑based DS connections over Reverse Connect, including redundant TCP transport paths when available.

Ensure that firewall rules, NAT capacity, and port exhaustion limits are configured to accommodate the expected number of concurrent user sessions and their associated transport paths at scale.

Note

UDP-based connectivity remains the preferred transport protocol for optimal performance and reliability. In environments where UDP connectivity is restricted or unavailable due to firewall or proxy requirements, Windows 365 Cloud PCs connections rely on TCP-based transport over port 443.

### Verify DS Multipath connectivity

Users can check the connection status of a remote session from the connection bar, which shows DS Multipath is enabled, as shown in the following example screenshot:

![A screenshot of connection information showing that RDP Multipath is enabled.](media/rdp-multipath/multipath-connection-bar.png)

---

---
source: https://learn.microsoft.com/windows/deployment/do/delivery-optimization-configure
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "XCyM75aqsT/RSj0ltPJHVWayZpc="
last_modified: Wed, 09 Dec 2026 00:50:29 GMT
learn_updated_at: 2026-12-09T00:49:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/delivery-optimization-configure
sha256: e5546c1f0006f41bda8c7f2e8b00a11c822a07acd060b2d1a95cd5c58eae2d5d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Delivery Optimization for Windows

This article outlines key configuration considerations for optimizing Delivery Optimization (DO) in your environment. While Delivery Optimization has specific technical requirements, how those requirements are implemented depends on your organization’s infrastructure and business needs.

## Delivery Optimization set up considerations

Use this checklist to guide your configuration decisions across key areas of Delivery Optimization.

1. Prerequisites to allow Delivery Optimization communication
2. Evaluate Delivery Optimization policies based on the following items:

    - Network topology
    - Organization size
    - System resources
    - Improve peer-to-peer (P2P) efficiencies
3. Using Microsoft Connected Cache
4. Choose where to set Delivery Optimization policies

## 1. Prerequisites to allow Delivery Optimization communication

[![Screenshot of the considerations to allow Delivery Optimization communication.](images/do-setup-allow-communication.png)](images/do-setup-allow-communication.png#lightbox)

Delivery Optimization (DO) is used to download Microsoft content from different sources (HTTP source, peers, and/or dedicated cache solution). It requires communication between the DO client and services to find the best and most reliable sources of content. For this technology to work, the DO client running on the Windows device must be able to reach the DO cloud service.

Find out more about the requirements for Firewall, Proxy, and Port settings to enable Delivery Optimization communication.

### Firewall

Allow the following hostnames through your firewall to support Delivery Optimization communication:

**For communication between clients and the Delivery Optimization cloud service**:

- `*.do.dsp.mp.microsoft.com`

**For Delivery Optimization metadata**:

- `*.dl.delivery.mp.microsoft.com`
- `*.windowsupdate.com`

**For group peers across multiple NATs (Teredo)**:

- `win1910.ipv6.microsoft.com`

For more information, see [Endpoints for Delivery Optimization and Microsoft Connected Cache](delivery-optimization-endpoints) for a list of all content endpoints needed.

### Proxy

Delivery Optimization supports proxy configurations; however, certain requirements must be met for P2P functionality and optimal performance. See [Using a proxy with Delivery Optimization](delivery-optimization-proxy) for detailed configuration guidance.

### Ports

Delivery Optimization requires the following ports to be open for inbound and outbound traffic through your firewall.

| Port | Protocol | Function |
| --- | --- | --- |
| 7680 | TCP/IP | Peer-to-peer content sharing between devices on the network. |
| 3544 | UDP | Teredo NAT traversal to discover and connect to peers across NATs. Required when using DownloadMode Group (2) or Internet (3). See the [Teredo documentation](/en-us/windows/win32/teredo/required-firewall-exceptions-for-teredo) for firewall configuration details. |
| 443 | HTTPS / TLS 1.2 | Communication between the Delivery Optimization client and cloud service for HTTPS content. |
| 67 | UDP | DHCP client — inbound responses for DHCP-based groups and/or cache server discovery. |
| 68 | UDP | DHCP client — outbound responses for DHCP-based groups and/or cache server discovery. |

Note

Port 7680 is automatically registered and opened by the Delivery Optimization service. If you block port 7680, peer-to-peer functionality is disabled. However, devices can still download content using HTTP over port 80 or HTTPS over port 443.

## 2. Evaluate Delivery Optimization policies

There are a range of [Delivery Optimization settings](waas-delivery-optimization-reference) available to meet the needs of your environment. To fully leverage Delivery Optimization, you should focus on key areas to determine the most suitable settings for your unique environment.

### 2a. Network topology

[![Screenshot of Delivery Optimization network topology considerations.](images/do-setup-network-topology.png)](images/do-setup-network-topology.png#lightbox)

Peer groups can be defined in Delivery Optimization using a combination of settings such as [DODownloadMode](waas-delivery-optimization-reference#download-mode), [DOGroupID](waas-delivery-optimization-reference#group-id), [DOGroupIDSource](waas-delivery-optimization-reference#select-the-source-of-group-ids), and [DORestrictPeerSelection](waas-delivery-optimization-reference#select-a-method-to-restrict-peer-selection). *The combination of settings used depends on your desired peer group(s) and your network topology.*

#### Peering setup options

Delivery Optimization can use P2P to help improve bandwidth efficiencies. The section outlines the different options available to define peer groups for your environment.

##### Local area network (LAN)

To define a peer group limited to your LAN, choose [DODownloadMode](waas-delivery-optimization-reference#download-mode) (1), LAN-mode. This download mode setting includes any devices that share the same public IP address when they connect to the Internet (behind the same NAT) in a single peer group.

Note

Consider using Group download mode and/or limiting peer selection to the subnet if your network topology is a Hub and Spoke.

##### Wide area network (WAN)

To achieve peer groups across NATs within the same site, over the WAN, or to have more control in your local environment, use download mode '2', Group-mode. Group download mode allows you to define a unique GUID Group ID or use existing logical groupings (for example, AD Site) in your enterprise with the [DOGroupIDSource](waas-delivery-optimization-reference#select-the-source-of-group-ids) setting to identify a peer group.

In Group download mode (2), Delivery Optimization first looks for peers on the LAN and then in the group. Bytes downloaded from LAN peers are reported as LAN bytes, not group bytes, regardless of the configured download mode.

##### GroupIDSource default behavior

There are several options for identifying your Group ID using the [DOGroupIDSource](waas-delivery-optimization-reference#select-the-source-of-group-ids). The default behavior, when the [DOGroupID](waas-delivery-optimization-reference#group-id) or [DOGroupIDSource](waas-delivery-optimization-reference#select-the-source-of-group-ids) policies aren't set, is to determine the Group ID using AD Site (1), Authenticated domain SID (2), or Microsoft Entra tenant ID (5). [Learn more](waas-delivery-optimization-reference#select-the-source-of-group-ids) about all DOGroupIDSource available options.

Note

If your peer group spans across NATs, the Teredo service is used on port 3544.

For Configuration Manager users, we recommend leveraging existing [boundary groups](/en-us/mem/configmgr/core/plan-design/hierarchy/fundamental-concepts-for-content-management#delivery-optimization) to define the peer groups.

##### Restrict peer selection

If your environment requires a more granular approach, you can use the restrict peer discovery setting alongside the download mode to achieve more control. For example, if you have several different subnets behind the same NAT but want to limit your peer groups to a single subnet, choose [DODownloadMode](waas-delivery-optimization-reference#download-mode) (1) and [DORestrictPeerSelection](waas-delivery-optimization-reference#select-a-method-to-restrict-peer-selection) (Subnet). This setting can be used with any of the peer-related download modes (1, 2, or 3).

#### Non-peering options

There are two valid download modes that don't use P2P functionality to deliver content; download modes (0) and (99). Download mode (0) uses additional metadata provided by the Delivery Optimization services for a peerless, reliable, and efficient download experience. Download mode (99) will provide a reliable download experience over HTTP from the download's original source or Microsoft, with no other checks.

#### Peering with VPN

By default, if Delivery Optimization detects a VPN, peering isn't used. To change this behavior, use the [DOAllowVPNPeerCaching](waas-delivery-optimization-reference#enable-peer-caching-while-the-device-connects-via-vpn) policy. The Delivery Optimization client looks in the network adapter's 'Description' and 'FriendlyName' strings to determine VPN usage. To allow greater flexibility for VPN identification, use the [DOVpnKeywords](waas-delivery-optimization-reference#vpn-keywords) to add descriptors for a particular VPN you use in your organization.

Note

The default keyword list is "VPN", "Secure", and "Virtual Private Network". For example, "MYVPN" matches the "VPN" keyword and would be detected as a VPN connection.

### 2b. Organization size

[![Screenshot of optimizing P2P usage for your organization.](images/do-setup-org-size.png)](images/do-setup-org-size.png#lightbox)

Delivery Optimization is designed to perform best in a large-scale environment with many devices. Depending on the size of the environment, you should evaluate the value of the [DOMinFileSizeToCache](waas-delivery-optimization-reference#minimum-peer-caching-content-file-size) to optimize peering.

#### Minimum file size to cache

Content peering has a limited number of slots available at any given time. By default, only content files that are 50 MB or larger can be used for peering. In an environment with more than 30 devices, change the [DOMinFileSizeToCache](waas-delivery-optimization-reference#minimum-peer-caching-content-file-size) to a lower value (10 MB), to have more content available for peering, which can be distributed among many devices. For an even larger number of devices (&gt;100), you can raise this setting to (1 MB).

#### Mobile devices

By default, P2P capabilities aren't enabled for devices using a battery. If there are many mobile devices in your environment, consider enabling the [DOMinBatteryPercentageAllowedToUpload](waas-delivery-optimization-reference#allow-uploads-while-the-device-is-on-battery-while-under-set-battery-level) policy to 60%, to use peering while on battery.

### 2c. System resources

[![Screenshot of Delivery Optimization system resources considerations.](images/do-setup-system-resources.png)](images/do-setup-system-resources.png#lightbox)

There are some Delivery Optimization configurations that can make an impact when various system resources are available.

#### Disk size

Alter the minimum disk size (default is 32 GB) a device must have to use peering with the [DOMinDiskSizeAllowedToPeer](waas-delivery-optimization-reference#minimum-disk-size-allowed-to-use-peer-caching) setting.

#### Optimize cache size

You can also manage the amount of space the Delivery Optimization cache uses with the following settings: [DOMaxCacheSize](waas-delivery-optimization-reference#max-cache-size) (default is 20%) and [DOAbsoluteMaxCacheSize](waas-delivery-optimization-reference#absolute-max-cache-size) (default isn't configured).

#### RAM size

Control the minimum amount of RAM (inclusive) allowed to use peer caching (default is 4 GB), with [DOMinRAMAllowedToPeer](waas-delivery-optimization-reference#minimum-ram-inclusive-allowed-to-use-peer-caching).

#### Large number of devices with idle system resources

In an environment with devices that are plugged in and have ample free disk space try increasing the content expiration interval of [DOMaxCacheAge](waas-delivery-optimization-reference#max-cache-age) to seven or more (up to 30 days). You can take advantage of these devices, using them as excellent upload sources to upload more content over a longer period.

### 2d. Improve P2P efficiency

[![Screenshot of Delivery Optimization improve efficiency considerations.](images/do-setup-improve-efficiency.png)](images/do-setup-improve-efficiency.png#lightbox)

Looking to improve P2P efficiency? Some of the most powerful settings you can change that could have a significant impact within your environment include:

- Help optimize peer connection over HTTP connections using the [DOMinBackgroundQoS](waas-delivery-optimization-reference#minimum-background-qos) policy. A good value for the [DOMinBackgroundQoS](waas-delivery-optimization-reference#minimum-background-qos) policy is something lower than the average download speed seen in your network. For example, if your average speed is 1000 KB/s, set this policy to 500 KB/s.
- Improve chances of downloading from peers and/or cache server by delaying the time DO attempts to make connections before falling back to the HTTP source. The set of delay-related policies include:

    - [DODelayBackgroundDownloadFromHttp](waas-delivery-optimization-reference#delay-background-download-from-http-in-secs)
    - [DODelayForegroundDownloadFromHttp](waas-delivery-optimization-reference#delay-foreground-download-from-http-in-secs)

    To improve efficiencies from peers or a dedicated cache server, a good starting point is 60 seconds for background settings and 30 seconds for foreground settings.

Note

Not all content types are eligible for P2P. Refer to the [complete list](waas-delivery-optimization#types-of-download-content-supported-by-delivery-optimization) to learn more.

#### Bandwidth throttling options

To protect network stability, regardless of P2P settings, consider these policies.

To manage network usage as a percentage or absolute value, use these policies:

- [DOPercentageMaxBackgroundBandwidth](waas-delivery-optimization-reference#maximum-background-download-bandwidth)
- [DOPercentageMaxForegroundBandwidth](waas-delivery-optimization-reference#maximum-foreground-download-bandwidth)
- [DOMaxBackgroundDownloadBandwidth](waas-delivery-optimization-reference#maximum-background-download-bandwidth-in-kbs)
- [DOMaxForegroundDownloadBandwidth](waas-delivery-optimization-reference#maximum-foreground-download-bandwidth-in-kbs)

To reduce disruptions by throttling differently at different times of day, use these policies:

- [DOSetHoursToLimitBackgroundDownloadBandwidth](waas-delivery-optimization-reference#set-business-hours-to-limit-background-download-bandwidth)
- [DOSetHoursToLimitForegroundDownloadBandwidth](waas-delivery-optimization-reference#set-business-hours-to-limit-foreground-download-bandwidth).

Note

The absolute policies are recommended in low bandwidth environments.

## 3. Using Connected Cache

[![Screenshot of Delivery Optimization options when using Connected Cache.](images/do-setup-connected-cache.png)](images/do-setup-connected-cache.png#lightbox)

Note

When multiple Connected Cache servers are configured, the Delivery Optimization client connects to them in the order they appear in the list. If you’ve enabled delay settings for cache server fallback, the fallback-to-HTTP source delay applies to each new file download. This delay is not tied to any specific cache server.

- [DOCacheHost](waas-delivery-optimization-reference#cache-server-hostname) is the list of cache host server names, separated with commas.
- [DOCacheHostSource](waas-delivery-optimization-reference#cache-server-hostname-source) can be used to dynamically discover cache host servers on the network, using DHCP.
- [DelayCacheServerFallbackBackground](waas-delivery-optimization-reference#delay-background-download-cache-server-fallback-in-secs) and [DelayCacheServerFallbackForeground](waas-delivery-optimization-reference#delay-foreground-download-cache-server-fallback-in-secs) are the delay policies to help improve chances of pulling content from the network cache host servers. (See recommended values in Improve P2P efficiency section above).
- [DODisallowCacheServerDownloadsOnVPN](waas-delivery-optimization-reference#disallow-cache-server-downloads-on-vpn) allows control of the cache host server to supply content, when device is on a VPN connection.

### Connected Cache fallback timing

When Delivery Optimization is configured to use peers and Microsoft Connected Cache, the client connects to both in parallel. If content can't be obtained from Connected Cache or peers, Delivery Optimization falls back to the HTTP source. The delay policies control how long the client waits before falling back.

- **Without delay policies**: The client falls back to the HTTP source immediately after the first cache server connection failure.
- **With delay policies**: The client continues to cycle through the configured cache servers for the duration of the configured delay period. Once the delay period expires, the client falls back to the HTTP source.

Important

When both HTTP delay policies (`DODelayBackgroundDownloadFromHTTP` / `DODelayForegroundDownloadFromHTTP`) and cache server delay policies (`DODelayCacheServerFallbackBackground` / `DODelayCacheServerFallbackForeground`) are configured, both timers start from the beginning of the download (they are **not** additive). For example, if the HTTP delay is 60 seconds and the cache server delay is 60 seconds, fallback from MCC to the HTTP source is immediate once the HTTP delay expires because 60 seconds has already passed. To use both delays effectively, set the cache server delay to a value **higher** than the HTTP delay.

### DHCP Option 235 and off-site devices

When you use [DOCacheHostSource](waas-delivery-optimization-reference#cache-server-hostname-source) with DHCP Option 235 for dynamic Connected Cache discovery, be aware of the following off-site scenarios:

- **Device is off-site** (home network, public Wi-Fi): DHCP Option 235 isn't available. Delivery Optimization falls back to the HTTP source. This is expected behavior.
- **VPN connections**: DHCP Option 235 might not be available if the VPN tunnel doesn't forward DHCP broadcasts. Some ZTNA agents can also intercept DHCP responses.
- **Device sleep/wake**: On the next config refresh after waking, the client queries DHCP again. If DHCP Option 235 is unavailable, HTTP source fallback applies.

For environments where devices frequently move between on-site and off-site, configure **both** `DOCacheHost` (static) and `DOCacheHostSource` to provide a static fallback when DHCP is unavailable.

Note

If the [LocalPolicyMerge](/en-us/windows/security/operating-system-security/network-security/windows-firewall/rules#local-policy-merge-and-application-rules) setting is disabled (common in security baselines), the DHCP client might be prevented from retrieving Option 235. This is especially common in Windows Autopilot provisioning scenarios. In this case, use `DOCacheHost` policy instead of DHCP-based discovery.

## 4. Choose where to set Delivery Optimization policies

[![Screenshot of different product areas where you find Delivery Optimization.](images/do-setup-presence.png)](images/do-setup-presence.png#lightbox)

### Group Policies

Use Group Policy to manage Delivery Optimization settings here,

`Computer Configuration\Administrative Templates\Windows Components\Delivery Optimization`

### MDM Policies

Use MDM to manage Delivery Optimization settings here,

`.Vendor/MSFT/Policy/Config/DeliveryOptimization/`

Delivery Optimization is integrated with both Microsoft Endpoint Manager and Configuration Manager.

- [Microsoft Endpoint Manager (MEM)](/en-us/mem/intune/configuration/delivery-optimization-windows)
- [Microsoft Endpoint Configuration Manager (MECM)](/en-us/mem/configmgr/sum/deploy-use/optimize-windows-10-update-delivery)

## Summary of basic configuration recommendations

| Use case | Policy | Recommended value |
| --- | --- | --- |
| Use P2P | DownloadMode | 1 or 2 |
| Don't use P2P | DownloadMode | 0 |
| Number of devices in the organization | MinFileSizeToCache | 1 MB for peer group &gt; 100 devices |
| Idle system resources | MaxCacheAge | 7 days (604800 seconds) |
| Improve P2P efficiency | MinBackgroundQoS and DelayBackgroundDownloadFromHttp / DelayForegroundDownloadFromHttp | 500 KB/s and 60/30 seconds |
| Using Connected Cache | DelayCacheServerFallbackBackground / DelayCacheServerFallbackForeground | 60/30 seconds |

### Enterprise using Intune

For a straightforward overview of configuring Delivery Optimization in Intune, check out this [enterprise-focused guide](https://regale.cloud/Microsoft/play/3944/delivery-optimization?cid=intune-home#/0/0) with helpful recommendations.

## Monitor Delivery Optimization

Whether you opt for the default Delivery Optimization configurations or tailor them to suit your environment, you want to track the outcomes to see how they improve your efficiency. The following options are available to monitor Delivery Optimization:

- On clients, review the activity monitor, which displays a breakdown of downloads by source, average speed, and upload stats for the current month
    - **Windows 11**: Settings &gt; Windows Update &gt; Advanced Options &gt; Delivery Optimization &gt; Activity Monitor
    - **Windows 10**: Settings &gt; Update & Security &gt; Delivery Optimization &gt; Activity Monitor
- Windows Update for Business reports offers a Delivery Optimization report. For more information, see [Monitor Delivery Optimization](waas-delivery-optimization-monitor).

## Troubleshoot Delivery Optimization

There could be many different reasons why Delivery Optimization isn't working in your environment. [Learn more](delivery-optimization-troubleshoot) about the DO Troubleshooter and common problems and solutions to help improve the experience of using Delivery Optimization.

## Test Delivery Optimization

[Learn more](delivery-optimization-test) about guidance on basic testing scenarios to see how Delivery Optimization works.

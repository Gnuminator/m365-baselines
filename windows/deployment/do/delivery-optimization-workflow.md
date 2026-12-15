---
source: https://learn.microsoft.com/windows/deployment/do/delivery-optimization-workflow
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NMKWYo0tx/oqm/wHOxr3g0ocI1A="
last_modified: Wed, 09 Dec 2026 01:11:10 GMT
learn_updated_at: 2026-12-09T00:49:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/delivery-optimization-workflow
sha256: cd1a705e318dbd61d5eaf70c8cc6c580139cc739b8ad4f213663d250f1664e81
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How Delivery Optimization works

Delivery Optimization is a cloud-managed solution that coordinates downloads from multiple sources: the original HTTP source (CDN), [Microsoft Connected Cache](/en-us/windows/deployment/do/waas-microsoft-connected-cache), and peer-to-peer (P2P) devices. This article explains how these sources work together, including peer discovery, content exchange, security, and client-service communication.

## Overview

Delivery Optimization uses a cloud-coordinated, multi-source download model. The Delivery Optimization client can download content in parallel from the original HTTP source (CDN), Microsoft Connected Cache servers, and eligible peers. Every piece received from a peer is cryptographically verified before use.

Peer-to-peer is enabled by default in Windows client using LAN download mode (Download Mode 1). In this mode, peer activity is restricted to the local network only, and devices don't attempt to download from or upload to internet peers. Not all content types support peer-to-peer. For a full list, see [Types of download content supported by Delivery Optimization](waas-delivery-optimization#types-of-download-content-supported-by-delivery-optimization).

Key principles:

- **Cloud-coordinated**: The Delivery Optimization cloud service matches peers. Devices don't discover each other directly, except through local peer discovery on Windows 11.
- **Peer-untrusted**: Content received from peers is never trusted until each piece is hash-verified against known-good metadata.
- **CDN fallback always available**: Peer-to-peer is an optimization layer. The HTTP source (CDN) is always available as a fallback.
- **P2P uses a custom protocol**: Peer-to-peer transfers use a Delivery Optimization binary protocol over TCP (port 7680), not SMB, UNC paths, or file shares.

## How we help keep your data safe

Delivery Optimization can't be used to download or send personal content. Delivery Optimization doesn't access personal files or folders, and it doesn't change any files on the device.

Delivery Optimization downloads the same updates and apps that you would get through [Windows Update](../update/windows-update-security), Microsoft Store apps, and other Microsoft updates using the same security measures. To make sure you're getting authentic updates, Delivery Optimization gets information securely from Microsoft to check the authenticity of each part of an update or app that it downloads from other PCs. The authenticity of the downloads is checked again before installing it.

## Peer discovery

When a download begins, the Delivery Optimization client contacts the Delivery Optimization cloud service to find other devices that have the same content.

### How devices register with the Delivery Optimization cloud service

The client registers with the Delivery Optimization cloud service, reporting the following information:

- Content identifiers, such as the content URL
- A randomly generated GUID that uniquely identifies the device
- The device's private/internal IP address and subnet mask
- Group ID string, if Group download mode is configured and a Group ID is set
- A profile bit mask for additional device attributes, such as platform (PC/Server), SKU (Desktop/Enterprise), and whether the device is a VM
- Download attributes such as priority, bytes downloaded and uploaded, and transfer speeds

The client registers itself periodically with the service while the content remains active in the Delivery Optimization cache.

### How peers are matched

The Delivery Optimization cloud service matches peers based on:

1. **ContentID**: Only devices downloading or caching the same content are candidates.
2. **GroupID**: Peers must belong to the same group (determined by Download Mode and group policy settings).
3. **External IP and geo-location**: Used to collocate nearby devices.

The **Discovery** service directs the client to a nearby **Array** service instance. The Array service is the core peer-matching component: it maintains a registry of which devices have which content and returns a list of matched peers.

### How peer groups are formed

How the peer group is determined depends on the configured [Download Mode](waas-delivery-optimization-reference#download-mode):

| Download Mode | Value | Peer group scope |
| --- | --- | --- |
| HTTP Only | 0 | No peer-to-peer. The Delivery Optimization cloud service is still used for metadata. |
| LAN (default) | 1 | Devices that share the same public IP address (behind the same NAT). |
| Group | 2 | Devices that share the same GroupID. Can span NAT boundaries using Teredo. |
| Internet | 3 | All peers, including internet peers. Uses Teredo for NAT traversal. |
| Simple | 99 | No peer-to-peer and no Delivery Optimization cloud service contact. For air-gapped environments. |

In Group download mode (2), Delivery Optimization first looks for peers on the LAN and then in the group. Bytes downloaded from LAN peers are reported as LAN bytes, not group bytes, regardless of the configured download mode.

For details on how the group ID is determined and fallback behavior, see [DOGroupID](waas-delivery-optimization-reference#group-id) and [DOGroupIDSource](waas-delivery-optimization-reference#select-the-source-of-group-ids).

For more information on configuring peer groups, see [Delivery Optimization configuration considerations](delivery-optimization-configure).

### Local peer discovery (Windows 11)

On Windows 11, Delivery Optimization also supports DNS-SD (mDNS) for local peer discovery using the local networking stack alongside the Delivery Optimization cloud service. Local peer discovery works even when a VPN connection is active. To enable this feature, configure the [Select a method to restrict peer selection](waas-delivery-optimization-reference#select-a-method-to-restrict-peer-selection) policy to **Local Peer Discovery (2)**.

DNS-SD and cloud peer discovery aren't mutually exclusive. Peers discovered through either method enter the same peer pool. The current implementation doesn't support using DNS-SD alone to exclude cloud peer discovery.

DNS-SD discovers peers through mDNS. Depending on how mDNS is configured on the network, discovery can extend beyond the local subnet. Selecting Local Peer Discovery doesn't guarantee that peering remains within a single subnet. To restrict peer discovery to the same subnet, use the **Subnet mask (1)** option instead.

## Content exchange

### Content metadata (Pieces Hash File)

Before any peer-to-peer transfer begins, the client obtains a content metadata file known as the **Pieces Hash File (PHF)**. The PHF contains SHA-256 hashes for each piece of the content.

- **Piece size**: Typically 1 MB per piece
- **Hash algorithm**: SHA-256
- The PHF is delivered from `*.dl.delivery.mp.microsoft.com` or `*.windowsupdate.com`
- The authenticity of the PHF itself is verified through a hash obtained via an SSL channel from the Delivery Optimization service

If the PHF can't be obtained or fails verification, the download falls back to **Simple mode**: HTTP-only with no peer-to-peer. This behavior is a security safeguard: without verified metadata, content from peers can't be trusted.

### Parallel download from multiple sources

Once the PHF is available, peer discovery and content download can happen in parallel. The Delivery Optimization client downloads pieces from multiple sources simultaneously:

1. **Peers**: Via the Delivery Optimization peer protocol over TCP port 7680
2. **Microsoft Connected Cache**: If configured via [DOCacheHost](waas-delivery-optimization-reference#cache-server-hostname), [DOCacheHostSource](waas-delivery-optimization-reference#cache-server-hostname-source), or DHCP Option 235
3. **HTTP source (CDN)**: Microsoft's content delivery endpoints (always available as fallback)

Each 1-MB piece can come from a different source. The client assembles the complete file from all sources.

Delay-related policies can control how long Delivery Optimization waits before favoring HTTP source downloads. For more information, see [Improve P2P efficiency](delivery-optimization-configure#2d-improve-p2p-efficiency).

Delivery Optimization automatically throttles peer-to-peer activity to avoid saturating your network. For details on how bandwidth is measured and the policies available to control it, see [Bandwidth throttling options](delivery-optimization-configure#bandwidth-throttling-options).

### Content verification

Every piece received from a peer is verified against its SHA-256 hash in the PHF before being accepted:

| Scenario | Behavior |
| --- | --- |
| Valid piece | Stored in local cache and available for upload to other peers |
| Invalid piece | Discarded immediately |
| Multiple invalid pieces from same peer | Peer is banned for the next few hours |

This creates a two-layer verification chain:

1. **PHF authenticity**: Verified via SSL channel from the Delivery Optimization service
2. **Piece integrity**: Each piece hash-verified against the PHF (SHA-256)

## Download request workflow

This workflow summarizes how Delivery Optimization securely and efficiently delivers requested content, combining the peer discovery, content exchange, and verification steps:

1. When a download starts, the Delivery Optimization client attempts to get its content metadata. This content metadata is a hash file containing the SHA-256 block-level hashes of each piece in the file (typically one piece = 1 MB).
2. The authenticity of the content metadata file itself is verified prior to any content being downloaded using a hash that is obtained via an SSL channel from the Delivery Optimization service. The same channel is used to ensure the content is curated and authorized to use peer-to-peer.
3. When Delivery Optimization pulls a certain piece of the hash from another peer, it verifies the hash against the known hash in the content metadata file.
4. If a peer provides an invalid piece, that piece is discarded. When a peer sends multiple bad pieces, it's banned and will no longer be used as a source by the Delivery Optimization client performing the download.
5. If Delivery Optimization is unable to obtain the content metadata file, or if the verification of the hash file itself fails, the download will fall back to simple mode. Simple mode will only pull content from the HTTP source and peer-to-peer won't be allowed.
6. Once downloading is complete, Delivery Optimization uses all retrieved pieces of the content to assemble the requested file.

## Network requirements for peer-to-peer

### Required ports

| Port | Protocol | Purpose |
| --- | --- | --- |
| 443 | TCP (HTTPS) | Delivery Optimization cloud service communication (discovery, peer matching, geo, configuration) |
| 80 | TCP (HTTP) | Content metadata and CDN payload delivery |
| 7680 | TCP | Peer-to-peer content sharing between Delivery Optimization clients |

Important

Blocking port 7680 disables all peer-to-peer sharing. Downloads continue to work via CDN fallback.

### Proxy considerations

For current proxy support and limitations, see [Using a proxy with Delivery Optimization](delivery-optimization-proxy).

### NAT traversal

- **LAN mode (1)**: Peers must share the same public IP (behind the same NAT). No traversal needed.
- **Group mode (2)** and **Internet mode (3)**: Peers can be behind different NATs. Delivery Optimization uses Teredo for NAT traversal. See the [Teredo documentation](/en-us/windows/win32/teredo/required-firewall-exceptions-for-teredo) for firewall configuration details.

## Local cache

Content downloaded by Delivery Optimization is stored in a local cache and can be shared with other peers. The following table shows the default values. Each of these defaults can be overridden by policy. For details on all cache-related settings, see [Delivery Optimization reference](waas-delivery-optimization-reference).

| Setting | Default value |
| --- | --- |
| Cache location | `%SYSTEMDRIVE%\Windows\ServiceProfiles\NetworkService\AppData\Local\Microsoft\Windows\DeliveryOptimization\Cache` |
| Cache expiration | 259,200 seconds (3 days) |
| Maximum cache size | 20% of disk capacity |
| Minimum free disk space | 5% |
| Minimum disk size | 32 GB |
| Minimum RAM | 4 GB |

Cached content is shared with peers when the file is above the [DOMinFileSizeToCache](waas-delivery-optimization-reference#minimum-peer-caching-content-file-size) threshold (default 50 MB), hasn't expired, and the device has sufficient disk, RAM, and battery resources.

## Delivery Optimization service endpoint and data information

| Endpoint hostname | Port | Name | Description | Data sent from the computer to the endpoint |
| --- | --- | --- | --- | --- |
| geover-prod.do.dsp.mp.microsoft.com  geo-prod.do.dsp.mp.microsoft.com  geo.prod.do.dsp.mp.microsoft.com  geover.prod.do.dsp.mp.microsoft.com | 443 | Geo | Service used to identify the location of the device in order to direct it to the nearest data center. | **Profile**: The device type (for example, PC or Xbox) **doClientVersion**: The version of the DoSvc client **groupID**: Group the device belongs to (set with DownloadMode = '2' (Group download mode) + groupID group policy / MDM policies) |
| kv\*.prod.do.dsp.mp.microsoft.com | 443 | KeyValue | Bootstrap service provides endpoints for all other services and device configs. | **countryCode**: The country or region the client is connected from **doClientVersion**: The version of the DoSvc client **Profile**: The device type (for example, PC or Xbox) **eId**: Client grouping ID **CacheHost**: Cache host ID |
| cp\*.prod.do.dsp.mp.microsoft.com | 443 | Content Policy | Provides content specific policies and as content metadata URLs. | **Profile**: The device type (for example, PC or Xbox) **ContentId**: The content identifier **doClientVersion**: The version of the DoSvc client **countryCode**: The country the client is connected from **altCatalogID**: If ContentID isn't available, use the download URL instead **eID**: Client grouping ID **CacheHost**: Cache host ID |
| disc\*.prod.do.dsp.mp.microsoft.com | 443 | Discovery | Directs clients to a particular instance of the peer matching service (Array), ensuing that clients are collocated by factors, such as content, groupID and external IP. | **Profile**: The device type (for example, PC or Xbox) **ContentID**: The content identifier **doClientVersion**: The version of the DoSvc client **partitionID**: Client partitioning hint **altCatalogID**: If ContentID isn't available, use the download URL instead **eID**: Client grouping ID |
| array\*.prod.do.dsp.mp.microsoft.com | 443 | Arrays | Provides the client with list of peers that have the same content and belong to the same peer group. | **Profile**: The device type (for example, PC or Xbox) **ContentID**: The content identifier **doClientVersion**: The version of the DoSvc client **altCatalogID**: If ContentID isn't available, use the download URL instead **PeerID**: Identity of the device running DO client **ReportedIp**: The internal / private IP Address **IsBackground**: Is the download interactive or background **Uploaded**: Total bytes uploaded to peers **Downloaded**: Total bytes downloaded from peers **DownloadedCdn**: Total bytes downloaded from CDN **Left**: Bytes left to download **Peers Wanted**: Total number of peers wanted **Group ID**: Group the device belongs to (set via DownloadMode 2 + Group ID GP / MDM policies) **Scope**: The Download mode **UploadedBPS**: The upload speed in bytes per second **DownloadBPS**: The download speed in Bytes per second **eID**: Client grouping ID |
| dl.delivery.mp.microsoft.com  \*.windowsupdate.com | 80 | Delivery Optimization metadata file hosting | CDN hostnames for Delivery Optimization content metadata files | Metadata download can come from different hostnames, but it's required for peer to peer. |

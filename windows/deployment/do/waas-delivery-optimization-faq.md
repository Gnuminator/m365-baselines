---
source: https://learn.microsoft.com/windows/deployment/do/waas-delivery-optimization-faq
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZKZXCZ3DQEF6mYyWDJEJ+8zYHeA="
last_modified: Tue, 15 Dec 2026 01:45:45 GMT
learn_updated_at: 2026-12-15T00:54:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/waas-delivery-optimization-faq
sha256: ed0b6f47e3975c30862c6687f07825fa178e5e59f5405fb768743f926ffa5d2f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Delivery Optimization Frequently Asked Questions

This article answers frequently asked questions about Delivery Optimization.

**General questions**:

- What Delivery Optimization settings are available?
- How should I configure Delivery Optimization for Windows Autopilot provisioning?
- Does Delivery Optimization work with WSUS?
- How are downloads initiated by Delivery Optimization?
- Delivery Optimization is downloading Windows content on my devices directly from an IP Address, is it expected?
- How do I turn off Delivery Optimization?
- My download is failing with error code 0x80d03002, how do I fix it?
- What do the Delivery Optimization error codes mean?
- How does Delivery Optimization measure and throttle download bandwidth?

**Network related configuration questions**:

- Which ports does Delivery Optimization use?
- What are the requirements if I use a proxy with Delivery Optimization?
- What hostnames should I allow through my firewall to support Delivery Optimization?
- My firewall requires IP addresses and can't process FQDNs. How do I configure it to download content with Delivery Optimization?
- Why is the Delivery Optimization service not listening on port 7680?

**Peer-to-peer related questions**:

- How does Delivery Optimization determine which content is available for peering?
- Where does Delivery Optimization get content from first?
- Does Delivery Optimization use multicast?
- How does Delivery Optimization deal with congestion on the router from peer-to-peer activity on the LAN?
- How does Delivery Optimization handle VPNs?
- How does Delivery Optimization handle networks where a public IP address is used in place of a private IP address?
- What P2P efficiency can I expect with Delivery Optimization?

**Device resources questions**:

- Delivery Optimization is using device resources and I can't tell why?
- How do I clear the Delivery Optimization cache?

## General questions

### What Delivery Optimization settings are available?

There are many different Delivery Optimization [settings](waas-delivery-optimization-reference) available. These settings allow you to effectively manage how Delivery Optimization is used within your environment with controls on bandwidth, time of day, etc.

### How should I configure Delivery Optimization for Windows Autopilot provisioning?

Content downloaded during the Enrollment Status Page can use foreground or background priority. Configure Delivery Optimization settings for both priority types, and consider Microsoft Connected Cache as a persistent local content source. For recommended settings and validation guidance, see [Plan for Windows Autopilot provisioning](mcc-ent-edu-overview#plan-for-windows-autopilot-provisioning).

### Does Delivery Optimization work with WSUS?

Yes. Devices obtain the update payloads from the WSUS server, but must also have an internet connection as they communicate with the Delivery Optimization cloud service for coordination.

### How are downloads initiated by Delivery Optimization?

Delivery Optimization only starts when an application or service, integrated with Delivery Optimization, starts a download. For example, the Microsoft Edge browser. For more information about Delivery Optimization callers, see [Types of download content supported by Delivery Optimization](waas-delivery-optimization#types-of-download-content-supported-by-delivery-optimization).

### Delivery Optimization is downloading Windows content on my devices directly from an IP address, is it expected?

Delivery Optimization downloads from a [Microsoft Connected Cache](waas-microsoft-connected-cache) server that your internet service provider hosts, it pulls the content directly from that server's IP address. If the Microsoft Connected Cache isn't available, Delivery Optimization seamlessly falls back to the CDN. Delivery Optimization peers are also used in parallel if available.

### How do I turn off Delivery Optimization?

Delivery Optimization is an HTTP downloader used by most content providers from Microsoft. When a device is configured to use Delivery Optimization peering (on by default), it does so with the HTTP downloader capabilities to optimize bandwidth usage. If you'd like to disable peer-to-peer capabilities of Delivery Optimization, change the Delivery Optimization [DownloadMode](waas-delivery-optimization-reference#download-mode) setting to '0', which disables peer-to-peer and provide hash checks. [DownloadMode](waas-delivery-optimization-reference#download-mode) set to '99' should only be used when the device is offline and doesn't have internet access. Don't set **DownloadMode** to '100' (Bypass), which can cause some content to fail to download with error code 0x80d03002. Starting in Windows 11, DownloadMode '100' is deprecated.

Note

Disabling Delivery Optimization doesn't prevent content from downloading to your devices. If you're looking to pause updates, you need to set policies for the relevant components such as Windows Update, Windows Store, or Microsoft Edge browser. If you're looking to reduce the load on your network, look into using Delivery Optimization Peer-to-Peer, Microsoft Connected Cache or apply the [network throttling policies](delivery-optimization-configure#bandwidth-throttling-options) available for Delivery Optimization.

### My download is failing with error code 0x80d03002, how do I fix it?

If you set the DownloadMode policy to '100' (Bypass) some content downloads that require Delivery Optimization may fail with error code 0x80d03002. If you intend to disable peer-to-peer capabilities of Delivery Optimization, change the Delivery Optimization [DownloadMode](waas-delivery-optimization-reference#download-mode) setting to '0', which disables peer-to-peer and provide hash checks. [DownloadMode](waas-delivery-optimization-reference#download-mode) set to '99' should only be used when the device is offline and doesn't have internet access. Don't set **DownloadMode** to '100' (Bypass), which can cause some content to fail to download. Starting in Windows 11, DownloadMode '100' is deprecated.

### What do the Delivery Optimization error codes mean?

For a list of common Delivery Optimization error codes, visit the [Delivery Optimization Troubleshooter](http://aka.ms/do-fix). This resource provides descriptions of various error codes. Using the Delivery Optimization Troubleshooter can help you identify and resolve issues with Delivery Optimization, providing configuration values and other useful information to help address problems effectively.

### How does Delivery Optimization measure and throttle download bandwidth?

By default, Delivery Optimization measures and targets to use no more than 45% of the available bandwidth during a background download or 90% for an interactive, foreground download (user initiated). The target download speed is measured for the HTTP source and Group/Internet peers. The target download speed measures the download throughput available to the source, not only the local network card. A speed test is performed dynamically every few minutes during a download, so it can adjust to congestion on the network.

Throttling applies only to downloads from the internet that include the HTTP source and Group peers. To make changes to the default behavior, use the settings from the Delivery Optimization section in Windows Settings (Delivery Optimization -&gt; Advanced Options) to change these values. In addition, there are policies available to manage bandwidth usage for Delivery Optimization. To ensure smooth deployments, we recommend familiarizing yourself with the bandwidth defaults and policies available to better configure them for your environment. Delivery Optimization does not manage deployment strategies.

For more information, see [Bandwidth throttle options](delivery-optimization-configure#bandwidth-throttling-options).

Note

For LAN peers, the target download speed is not calculated and throttling is not applied.

## Network related configuration questions

### Which ports does Delivery Optimization use?

Delivery Optimization requires select ports to be open for inbound and outbound traffic through your firewall. See [Configure Delivery Optimization Ports](delivery-optimization-configure#ports) for a table of all ports.

### What are the requirements if I use a proxy with Delivery Optimization?

Delivery Optimization supports both local and cloud proxy configurations; however, specific requirements must be met to enable P2P functionality and achieve optimal performance.

See [Using a proxy with Delivery Optimization](delivery-optimization-proxy) for detailed configuration guidance.

### What hostnames should I allow through my firewall to support Delivery Optimization?

Allow the required service endpoints through your firewall so devices can communicate with the Delivery Optimization service. See the [full list](delivery-optimization-configure#firewall) of required endpoints.

### My firewall requires IP addresses and can't process FQDNs. How do I configure it to download content with Delivery Optimization?

Microsoft content, such as Windows updates, are hosted and delivered globally via Content Delivery Networks (CDNs) and [Microsoft Connected Cache](waas-microsoft-connected-cache) servers, which are hosted within Internet Service Provider (ISP) networks. The network of CDNs and Microsoft Connected Caches allows Microsoft to reach the scale required to meet the demand of the Windows user base. Given this delivery infrastructure changes dynamically, providing an exhaustive list of IPs and keeping it up to date isn't feasible.

### Why is the Delivery Optimization service not listening on port 7680?

To conserve system resources, when the Delivery Optimization service (dosvc) is idle, it shuts down and hence stops listening on the 7680 port. The service is considered 'idle' when no downloads or uploads occur (no peer-to-peer transfers in progress).

Other reasons why the port might not be active include:

- No files are available in the cache
- DownloadMode is set to Simple Mode (99)
- The device is on low battery
- The device is in Connected Standby
- The device is using a cellular network
- VPN setting does not allow peering

## Peer-to-peer related questions

### How does Delivery Optimization determine which content is available for peering?

Delivery Optimization uses the cache content on the device to determine what's available for peering. For the upload source device, there's a limited number (4) of slots for cached content that's available for peering at a given time. Delivery Optimization contains logic that rotates the cached content in those slots.

### Where does Delivery Optimization get content from first?

By default, when you configure Delivery Optimization to use peers and Microsoft Connected Cache, downloads from both sources can proceed in parallel. Configured delay policies can change this behavior.

Microsoft Connected Cache is an HTTP source, so configured foreground or background HTTP download delays also apply to Connected Cache. These delays prioritize peers and still apply when no peers are returned or peers are unreachable. For details about how peer-to-peer and cache server delay policies work together, see [Delivery Optimization delay policies](waas-delivery-optimization-reference#policies-to-prioritize-the-use-of-peer-to-peer-and-cache-server-sources).

Once downloads start, Delivery Optimization tapers off requests to the HTTP source (CDN or Connected Cache) when peer connections reach the target download speed. For background downloads, Delivery Optimization drops HTTP connections if peers meet the minimum quality-of-service (QoS) speed.

### Does Delivery Optimization use multicast?

No. It relies on the cloud service for peer discovery, resulting in a list of peers and their IP addresses. Client devices then connect to their peers to obtain download files over TCP/IP.

### How does Delivery Optimization deal with congestion on the router from peer-to-peer activity on the LAN?

Starting in Windows 11, version 22H2, Delivery Optimization uses LEDBAT (server-side LEDBAT) and rLEDBAT (receiver-side LEDBAT) to relieve such congestion. In Delivery Optimization, LEDBAT is used for P2P connections, while rLEDBAT is utilized for HTTP and Connected Cache connections, particularly for background downloads. For more information, see this post on the [Networking Blog](https://techcommunity.microsoft.com/t5/Networking-Blog/Windows-Transport-converges-on-two-Congestion-Providers-Cubic/ba-p/339819).

### How does Delivery Optimization handle VPNs?

Delivery Optimization attempts to identify VPNs by checking the network adapter type and details. A connection is treated as a VPN if the adapter description contains certain keywords, such as "VPN" or "secure."

If the connection is identified as a VPN, Delivery Optimization suspends uploads to other peers. However, you can allow uploads over a VPN by using the [Enable peer caching while the device connects via VPN](waas-delivery-optimization-reference#enable-peer-caching-while-the-device-connects-via-vpn) policy.

If you define a boundary group in Microsoft Configuration Manager for VPN IP ranges, you can set the [DownloadMode](waas-delivery-optimization-reference#download-mode) policy to 0 for that boundary group, to ensure that there's no peer-to-peer activity over the VPN. When the device isn't connected using a VPN, it can still use peer-to-peer with the default of LAN.

With split tunneling, make sure to allow direct access to these endpoints:

Delivery Optimization service endpoint:

- `https://*.prod.do.dsp.mp.microsoft.com`

Delivery Optimization metadata:

- `http://download.windowsupdate.com`
- `http://*.dl.delivery.mp.microsoft.com`

Windows Update and Microsoft Store backend services and Windows Update and Microsoft Store payloads

- `http://*.windowsupdate.com`
- `https://*.delivery.mp.microsoft.com`
- `https://*.update.microsoft.com`
- `https://tsfe.trafficshaping.dsp.mp.microsoft.com`

For more information about remote work if you're using Configuration Manager, see this post on the [Configuration Manager blog](https://techcommunity.microsoft.com/t5/configuration-manager-blog/managing-patch-tuesday-with-configuration-manager-in-a-remote/ba-p/1269444).

### How does Delivery Optimization handle networks where a public IP address is used in place of a private IP address?

Starting with Windows 10, version 1903 or later, Delivery Optimization no longer restricts connections between LAN peers to those using private IP addresses (defined by RFC 1918). If you use public IP addresses instead of private IP addresses, you can use Delivery Optimization in LAN mode.

Note

If you use public IP addresses instead of private in LAN mode, the bytes downloaded from or uploaded to LAN peers with public IP addresses might be reported as coming from Internet peers.

### What P2P efficiency can I expect with Delivery Optimization?

Peer-to-Peer (P2P) efficiency is defined as the percentage of content downloaded from peers instead of from the internet (CDN or Connected Cache). P2P efficiency can vary based on several factors, including number of devices in a given network, device configurations, network conditions, and content type. Delivery Optimization operates on a best-effort basis, so efficiency isn't guaranteed. For more predictable performance, consider using [Connected Cache](waas-microsoft-connected-cache) alongside P2P.

- **Typical range**: In large enterprise environments, P2P efficiency typically ranges from 30% to 50%. Some customers achieve 60% to 70% efficiency when they have a larger number of devices on the network, use Group DownloadMode, and/or configure larger peer groups.
- **Why it varies**: Several factors can impact P2P efficiency, including: Device availability, VPN usage, and timing of downloads affect results.
- **How to improve**: Apply and maintain Delivery Optimization policies during major deployments (for example, Patch Tuesday). Adjust delay policies to create better overlap in download windows. Understand which [content types can use P2P](waas-delivery-optimization#types-of-download-content-supported-by-delivery-optimization) to set proper expectations.

Delivery Optimization adapts dynamically, so efficiency can improve over time. See [Configure Delivery Optimization settings](delivery-optimization-configure#2d-improve-p2p-efficiency) about configuring Delivery Optimization settings and policies to optimize P2P performance.

## Device resources questions

### Delivery Optimization is using device resources and I can't tell why?

Delivery Optimization is used by most content providers from Microsoft. A complete list can be found [here](waas-delivery-optimization#types-of-download-content-supported-by-delivery-optimization). Often customers may not realize the vast application of Delivery Optimization and how it's used across different apps. Content providers can choose to run downloads in the foreground or background. It's good to check any apps running in the background to see what is running. Also note that depending on the app, closing the app may not necessarily stop the download.

### How do I clear the Delivery Optimization cache?

Delivery Optimization in Windows clears its cache automatically. Files are removed from the cache after a short time period or when its contents take up too much disk space. However, if you need more disk space on your PC, you can manually clear the cache.

1. In the search box on the taskbar, type **Disk Cleanup**, and then select it from the list of results.
2. On the **Disk Cleanup** tab, select the **Delivery Optimization Files** check box.
3. Select **OK**. On the dialog that appears, select **Delete Files**.

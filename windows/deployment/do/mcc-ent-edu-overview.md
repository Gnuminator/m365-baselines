---
source: https://learn.microsoft.com/windows/deployment/do/mcc-ent-edu-overview
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "fnN0YieVbEIAveJ2LOOVh1SguKI="
last_modified: Fri, 04 Dec 2026 08:12:57 GMT
learn_updated_at: 2026-10-13T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/mcc-ent-edu-overview
sha256: 70ea29c75090e0e42561981c1486f0f8c4e2a5f67146d383a56797552723564e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Connected Cache for Enterprise and Education Overview

Microsoft Connected Cache for Enterprise and Education is a software-only caching solution that facilitates delivery of Microsoft content within enterprise and education networks. Connected Cache can be managed from the Azure portal or through Azure CLI. It can be deployed to as many physical or virtual host machines as needed. Managed Windows devices can be configured to request Microsoft content from a Connected Cache host machine by applying Delivery Optimization policies using device management tools such as Microsoft Intune.

For information about Microsoft Connected Cache in Configuration Manager, see [Microsoft Connected Cache in Configuration Manager](/en-us/configmgr/core/plan-design/hierarchy/microsoft-connected-cache).

Microsoft Connected Cache deployed directly to Windows relies on [Windows Subsystem for Linux (WSL)](/en-us/windows/wsl/about), which runs in a user context and therefore requires either a [Group Managed Service Account](/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/getting-started-with-group-managed-service-accounts), local user account, or domain user account. More information about host machine prerequisites can be found in the [Microsoft Connected Cache for Enterprise and Education prerequisites](mcc-ent-prerequisites) article.

## Supported scenarios and configurations

Microsoft Connected Cache for Enterprise and Education supports all Windows cloud downloads that use Delivery Optimization, including the following content delivery scenarios:

- Windows Autopilot deployment scenarios
- Co-managed clients that get monthly updates and Win32 apps from Microsoft Intune
- Cloud-only managed devices, such as Intune-enrolled devices without the Configuration Manager client, that get monthly updates and Win32 apps from Microsoft Intune

Microsoft Connected Cache is built for flexible deployments to support several different enterprise configurations.

### Branch offices

Customers may have globally dispersed office sites that have some or all of the following characteristics:

- 10 to 50 Windows devices on-site
- No dedicated server hardware
- Limited internet bandwidth (satellite internet)
- Intermittent internet connectivity

To support their branch offices, customers can deploy Connected Cache to a Windows 11 client device.

### Large enterprise sites

Customers may have office spaces, datacenters, or other Azure deployments that have some or all of the following characteristics:

- 100s or 1,000s of Windows devices (desktop or server)
- Existing server hardware (Decommissioned Distribution Point, file server, cloud print server)
- Azure VM and/or Azure Virtual Desktop deployments
- Limited internet bandwidth (T1 or T3 lines)

To support their large enterprise sites, customers can deploy Connected Cache to a server running Windows Server 2022 (or later) or Ubuntu 24.04.

See [Connected Cache node host machine requirements](mcc-ent-prerequisites) for recommended host machine specifications.

| Enterprise configuration | Download speed range | Download speeds and approximate content volume delivered in 8 Hours |
| --- | --- | --- |
| Branch office | &lt; 1 Gbps Peak | 500 Mbps =&gt; 1,800 GB  250 Mbps =&gt; 900 GB  100 Mbps =&gt; 360 GB  50 Mbps =&gt; 180 GB |
| Small to medium enterprise site / Autopilot provisioning center (50 - 500 devices in a single location) | 1 - 5 Gbps | 5 Gbps =&gt; 18,000 GB 3 Gbps =&gt; 10,800 GB 1 Gbps =&gt; 3,600 GB |
| Medium to large enterprise site / Autopilot provisioning center (500 - 5,000 devices in a single location) | 5 - 10 Gbps Peak | 9 Gbps =&gt; 32,400 GB  5 Gbps =&gt; 18,000 GB 3 Gbps =&gt; 10,800 GB |

### Plan for Windows Autopilot provisioning

Microsoft Connected Cache provides a persistent local content source for Windows Autopilot provisioning. Devices that are being provisioned can also use Delivery Optimization peer-to-peer (P2P), but they are transient peers and might not remain online long enough to provide content to later devices.

Content downloaded during the Enrollment Status Page (ESP) can use foreground or background priority, depending on the content type and its configuration. To avoid unnecessary delays during time-sensitive provisioning, configure Delivery Optimization settings for both priority types:

- Set [Delay foreground download from HTTP](/en-us/windows/deployment/do/waas-delivery-optimization-reference#delay-foreground-download-from-http-in-secs) to `0` seconds.
- Set [Delay background download from HTTP](/en-us/windows/deployment/do/waas-delivery-optimization-reference#delay-background-download-from-http-in-secs) to `0` seconds or a low value.

These settings allow devices to use peers while making Microsoft HTTP sources immediately available. Before broad deployment, test the configuration with a representative concurrent batch of devices. Monitor total ESP duration, HTTP and peer bytes, peer throughput, and whether any app approaches the ESP timeout.

For more information about using Connected Cache for Autopilot provisioning and other enterprise scenarios, see [Microsoft Connected Cache for Enterprise and Education](https://techcommunity.microsoft.com/blog/windows-itpro-blog/microsoft-connected-cache-for-enterprise-and-education-preview/4277035).

## Supported content types

Once deployed, Connected Cache can cache content from Microsoft cloud services and deliver it to configured Windows devices on the local network. Connected Cache supports caching of content from most Microsoft cloud services, including:

- Windows updates: Windows feature and quality updates
- Office Click-to-Run apps: Microsoft 365 Apps and updates
- Client apps: Intune, store apps, and updates
- Endpoint protection: Windows Defender definition updates

For the full list of content endpoints that Microsoft Connected Cache for Enterprise and Education supports, see [Microsoft Connected Cache content and services endpoints](delivery-optimization-endpoints).

## How it works

The following diagram displays an overview of how Connected Cache functions.

[![Diagram displaying the components of Connected Cache.](images/mcc_ent_publicpreview.png)](images/mcc_ent_publicpreview.png#lightbox)

1. The Azure management portal for Microsoft Connected Cache is used to create and configure Connected Cache nodes. Azure CLI can also be used to create and configure Connected Cache nodes programmatically.
2. The Connected Cache node is deployed to the host machine using the OS-specific deployment package.

    - For Windows, the Connected Cache deployment package is a Windows application.
    - For Linux, the Connected Cache deployment package is a bundle of bash scripts.
3. The Connected Cache container is deployed to the host machine using Azure IoT Edge container management services. After successful container deployment, the cache node begins reporting status and metrics to Delivery Optimization services.
4. The DOCacheHost policy is applied to managed devices using a Mobile Device Management (MDM) solution such as Intune, a DHCP custom option, or a registry key. This configures the devices to request content from the Connected Cache node instead of directly from a Content Delivery Network (CDN).
5. Devices request content from the cache node &gt; the cache node forwards the requests to the CDN and fills the cache &gt; the cache node delivers the requested content to the devices.
6. Devices can fall back to CDN if the cache node is unavailable. To delay this behavior, set the [DelayCacheServerFallbackForeground/DelayCacheServerFallbackBackground](/en-us/windows/deployment/do/waas-delivery-optimization-reference#delay-foreground-download-cache-server-fallback-in-secs) setting to avoid immediate fallback.

The Azure management portal for Connected Cache and Windows Update for Business reports can be used to view usage metrics for Connected Cache nodes and managed devices, respectively.

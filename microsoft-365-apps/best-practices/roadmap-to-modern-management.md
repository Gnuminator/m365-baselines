---
source: https://learn.microsoft.com/microsoft-365-apps/best-practices/roadmap-to-modern-management
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "4fcTVlamvjdOyX4ehwju1y8fKcA="
last_modified: Sat, 05 Dec 2026 21:18:27 GMT
learn_updated_at: 2026-10-14T05:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/best-practices/roadmap-to-modern-management
sha256: b7c1c007aca2254840c3f05a4a2613522b08942b1d7c455e1a9fa2d281f0fe21
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Roadmap to modern management of Microsoft 365 Apps in the enterprise - Microsoft 365 Apps

The [Microsoft 365 Apps admin center](https://config.office.com/) provides new admin capabilities to monitor, manage, and update the installation of Microsoft 365 Apps for enterprise. Based on customer conversations, here are some best practices on how to adopt these new features.

There's no definitive or required way to adopt these features. But the order described in this article helps admins quickly recognize the benefits, while keeping the rate of change manageable. Adjust the approach to the needs of your organization. If you want to explore the user interface and options beforehand, we have interactive demos for [inventory](https://octe.azurewebsites.net/Microsoft/viewer/185/index.html#/2/0) available.

## Get insights per device: Inventory and security update status

Another new feature is Inventory. It's specifically tailored for the Microsoft 365 Apps on Windows. You get a full overview of all installations which are activated and connected to your tenant. There is no limit when it comes to management or directory domain. Regardless if a device is managed or not, joint into any directory service (or not), Inventory will provide you with insights. All devices running at least Version 2008 of Microsoft 365 Apps will automatically register after enabling the feature:

1. Sign in to the Apps Admin Center at [config.office.com](https://config.office.com/).
2. Navigate to **Inventory** and choose **Get started** to enable the feature.

It usually takes up to 10 minutes for provisioning the service. After this has finished, devices will start to register into the inventory, and you can drill through data points like:

- Update channel
- Versions deployed
- Apps deployed
- Architecture
- Installed add-ins
- Whether macros are used on the device

It also populates the [Security update status](../admin-center/security-update-status) page, which provides an overview of:

- Which channels are deployed
- How many devices are on the latest security update
- Which devices are behind schedule and need attention

The Microsoft 365 Apps installation itself provides the inventory information, so there's no conflict with existing management solutions. For example, a device can be managed by Microsoft Intune and registered into the new tenant-based inventory at the same time.

## Move devices to Monthly Enterprise Channel

Moving your devices to the [Monthly Enterprise Channel](../updates/overview-update-channels#monthly-enterprise-channel-overview) provides a good balance between receiving monthly feature and quality updates (similar to [Current Channel](../updates/overview-update-channels#current-channel-overview)), while having a predictable cadence with only one update per month.

For more information, see [Changing update channels](/en-us/microsoft-365-apps/updates/change-update-channels).

## Prepare your network to receive updates from the internet

If you use [cloud update](../admin-center/cloud-update) to manage updates directly from the cloud, your devices will download those from the internet. To determine if your network can handle this traffic without disruption, see [published sizes of the update downloads](/en-us/officeupdates/download-sizes-microsoft365-apps-updates). There are several ways to optimize your network for taking updates directly from the cloud.

**For users on-premises**, you should consider these options:

- [Enable Delivery Optimization](../updates/delivery-optimization) to allow devices to share content with each other through P2P mechanisms.
- If you have Configuration Manager deployed, enable [Connected Cache](/en-us/mem/configmgr/core/plan-design/hierarchy/microsoft-connected-cache) on your distribution points. Use client settings to [enable devices](/en-us/mem/configmgr/core/plan-design/hierarchy/microsoft-connected-cache#enable-connected-cache) to use Microsoft Connected Cache servers for content download.

**For users working from home or remotely by VPN**, you should consider these options:

- Configure VPN with [selective tunnel](/en-us/microsoft-365/enterprise/microsoft-365-vpn-implement-split-tunnel#4-vpn-selective-tunnel) instead of [forced tunnel](/en-us/microsoft-365/enterprise/microsoft-365-vpn-implement-split-tunnel#1-vpn-forced-tunnel). The VPN tunnel is then used only for corpnet-based services. Default route traffic (internet and all internet-based services) goes direct, as do Microsoft 365 Apps updates.
- If your VPN is configured for [forced tunnel with exceptions](/en-us/microsoft-365/enterprise/microsoft-365-vpn-implement-split-tunnel#2-vpn-forced-tunnel-with-a-small-number-of-trusted-exceptions) and supports using FQDNs for Dynamic Split Tunneling, ensure that the [URL for the Office CDN is included in the exclusion list](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges#microsoft-365-common-and-office-online) (#92). For details, see our [how-to guides for common VPN solutions](/en-us/microsoft-365/enterprise/microsoft-365-vpn-implement-split-tunnel#howto-guides-for-common-vpn-platforms).
- If your VPN is configured for forced tunnel and doesn't support FQDN-based exceptions, contact your Microsoft representative for support to implement an IP-based static solution.

## Use Cloud Update to keep devices current

You can use a [Cloud Update](../admin-center/cloud-update) to enable your tenant to take control over update deployment to all devices connected to the tenant, regardless of how the device is managed (if at all). You can set up rules to control which devices are in-scope for the update deployment and monitor progress through tailored reports.

No other infrastructure or software agent is required to enable this feature. If a device has provisioned itself into inventory, its characteristics will be evaluated by Cloud Update. If the device is on a Cloud Update-enabled update channel, Cloud Update will manage Microsoft 365 Apps updates on the device. This functionality lets you cover installations on "BYOD" personal or unmanaged devices that are connected to your tenant and devices managed by Configuration Manager or Microsoft Intune.

Note

Currently, Cloud Update only supports managing Monthly Enterprise Channel and Current Channel updates. Any device which is on one of those channels, will get managed, if not excluded.

The [Cloud Update](../admin-center/cloud-update) article has more details on how this feature works.

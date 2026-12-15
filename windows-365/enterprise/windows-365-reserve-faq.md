---
source: https://learn.microsoft.com/windows-365/enterprise/windows-365-reserve-faq
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "htBPT/1RnqFfZpf1OD604q6mKdo="
last_modified: Sat, 05 Dec 2026 08:16:28 GMT
learn_updated_at: 2026-08-27T23:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-365-reserve-faq
sha256: 9cf6422262e0c5b459ea00b771a80353579ef036573e70e7ef5b603dc917a3c0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows 365 Reserve FAQ

This article answers common questions about Windows 365 Reserve, including feature support, limitations, licensing, and management.

## Feature support

The following lists detail Windows 365 Reserve supported features and unsupported features at general availability. More features will be supported over time.

### ✅ Supported by Windows 365 Reserve

- Clients: Web, Windows, macOS, iOS, Android
- Windows 365 Boot
- Windows 365 Link
- Microsoft-hosted network
- Geography selection: Africa, Asia, Australia, Canada, Europe, India, Middle East, US Central/East/West
- Single sign-on
- Latest three Windows 11 gallery images (with and without Microsoft 365 apps)
- Language packs
- Cloud PC naming templates
- Scope tags
- Windows Autopilot device preparation policy
- Customer-managed keys (CMK)
- Connection to Line-of-Business apps is supported when using a VPN or similar solution
- Device actions: Provision/Set up Cloud PC, Deprovision/Return, Restart, Reset, Place Cloud PC under review, remove from review
- Reporting and alerting:
    - Windows 365 Reserve licensing
    - IT admin alerts in Intune for provisioning and deprovisioning failures

### ❌ Not supported by Windows 365 Reserve

- Cloud PC and storage size specification
- FedRAMP or GCC environments
- Clients: Microsoft Remote Desktop, LG WebOS
- Microsoft Entra hybrid join
- Microsoft Entra B2B
- Azure Network Connections or custom virtual networks
- Custom images or Windows 10 and earlier gallery images
- Cloud PC country/region specification
- Windows Autopilot device preparation policy
- Customer-managed keys (CMK)
- Multiple active Reserve Cloud PCs per user
- Point-in-time snapshots or restore
- Device actions: collect diagnostics, rename, resize, restore, point-in-time snapshots, sync, full scan, quick scan, power off/power on, troubleshoot, update Windows Defender
- Grace period for Cloud PCs
- Cloud apps
- Windows 365 Switch
- Partner connectors (Citrix, Omnissa, HP Anyware)
- AI-powered recommendations
- Disaster recovery add-ons
- GPU-enabled Cloud PCs
- Reports: connection quality, utilization, agent health, recommendations

Note

These feature lists aren't exhaustive, some supported and unsupported features may not be listed. If a feature isn't listed, assume it is unsupported until informed otherwise.

## Frequently Asked Questions

### General

**What is Windows 365 Reserve?** Windows 365 Reserve is a version of [Windows 365](/en-us/windows-365/enterprise/overview) designed for users who primarily work on physical PCs. It provides organizations with flexible, short-term Cloud PC access to keep employees productive during unexpected disruptions. This offering supports business continuity by enabling quick, secure access to Cloud PCs when physical devices are unavailable.

Cloud PCs come preconfigured with Microsoft 365 corporate apps, settings, and policies, managed centrally through Microsoft Intune. Users can securely connect from the Windows App (Windows or iOS) or web portal on any device (Windows, Mac, iOS, Android).

**How does it compare to a physical loaner PC?** Physical loaner PCs offer offline access and full OS control but involve preparation and shipping logistics, security risks, and higher costs. Support is limited by the number of devices available. Windows 365 Windows 365 Reserve enables fast, secure access to work resources from any device, with centralized management and no hardware overhead.

**How is it different from Windows 365 Enterprise and Windows 365 Flex?** Each provides Cloud PCs, but feature capabilities differ depending on the version of Windows 365 you purchase. Windows 365 Reserve is designed for short-term scenarios such as device loss, shipping delays, outages, or temporary staffing. Windows 365 Reserve limits access to **10 days per user per year** and each user can only have one Windows 365 Reserve license and Cloud PC at a time, even if licenses are available and the user is assigned to multiple provisioning policies.

**How is it different from Windows 365 Cross-region Disaster Recovery?** Windows 365 Reserve is a standalone offering that provides up to 10 days of Cloud PC access per user per year from any device when their physical device is unavailable.

Windows 365 Cross-region Disaster Recovery is an add-on for Windows 365 Enterprise and Windows 365 Flex Cloud PCs. It replicates the entire Cloud PC image to another region based on the latest restore point, ensuring business continuity during regional outages. Work should be saved to Microsoft Cloud services like OneDrive or SharePoint. Once activated, the temporary Cloud PCs must be deactivated within seven days after the declared outage is over.

**Does W365 Reserve have different configurations?** No. W365 Reserve doesn’t offer configuration selection. By default, it uses **4 vCPU, 16 GB RAM, 128 GB storage,** and backup SKUs may be used if capacity limits are reached.

**Does Windows 365 Reserve support country/region specifications for provisioning?** No. To reduce risk and improve efficiency, Windows 365 Reserve provisioning policies allow you to select a geography, not a specific country/region. This flexibility enables Windows 365 Reserve to use available resources across countries/regions within a geography, improving coverage and reducing operational bottlenecks caused by capacity constraints.

**Does Windows 365 Reserve support custom images or connection to Line-of-Business apps?** No. By default, Windows 365 Reserve Cloud PCs are provisioned with the latest Windows gallery image supported in the deployment geo with Microsoft 365 applications included. Admins can edit their provisioning policy to instead specify one of the latest three Windows gallery images and choose between versions with Microsoft 365 Apps included or excluded. To support connection to Line-of-Business applications, you need to use a VPN or similar solution.

**Does Windows 365 Reserve support Windows 365 Boot?** Yes, Windows 365 Boot is compatible with Windows 365 Reserve. Any local device set up with Windows 365 Boot can boot directly into a Windows 365 Reserve Cloud PC, delivering a seamless, local-like experience for the user.

**Does Windows 365 Reserve support Windows 365 Link?** Yes, Windows 365 Link is compatible with Windows 365 Reserve.

### Licensing and access

**Do I need to be a Windows 365 customer?** No. Windows 365 Reserve is a standalone license with the same prerequisites as Windows 365 Enterprise and Windows 365 Flex. **How many licenses should I buy?** Plan for one license per user you want to cover. Licenses can't be pooled or shared.

**Can I wait to assign licenses until my users need them, and provision immediately?** No. Set up and assign your Windows 365 Reserve provisioning policies early to avoid provisioning delays when users need access. A user’s Cloud PC is eligible for provisioning starting seven days after their license is assigned, so licenses can't be assigned and immediately provisioned for a user.

This delay only applies the first time you assign each user a license or after a lapse in license coverage. After the delay passes, you can provision the user’s Cloud PC at any time in the license term.

After assignment, you can monitor users’ provisioning eligibility and status under their provisioning policy in Intune.

**Can the 10-day limit be shared or extended?** No. The 10 days can’t be shared between users. Extensions and stacking aren't supported at general availability.

**When does the 10-day period start and stop?** The 10-day access period starts when the Cloud PC is provisioned and ends at deprovisioning.

**What happens when 10 days expire?** The service takes a retention snapshot to minimize risk of data loss and then deprovisions the Cloud PC. The Cloud PC can't be provisioned again because access expired.

**Who can deprovision a Windows 365 Reserve Cloud PC, and what does deprovisioning do?** Deprovisioning pauses the 10-day access period and deletes the Cloud PC and all non-backed-up data.

Admins can deprovision from Intune and users can deprovision (Return) their Cloud PC in the Windows App. Both actions require confirmation through a second consent prompt and require admin action to provision the Cloud PC again. There are no snapshots taken or grace periods when admins or users deprovision; so, ensure users back up important data before deprovisioning.

Deprovision as soon as the device is no longer needed to conserve remaining days of access for later in the license term.

### Service availability

**Does Windows 365 Reserve guarantee capacity in advance?** No. Windows 365 Reserve doesn't preallocate or guarantee Cloud PC capacity. If the preferred geography in your provisioning policy has limited availability or service health issues when you make the provisioning request, Cloud PCs may not be provisionable until capacity becomes available.

**What happens during large-scale events?** During major outages or disruptions, Windows 365 Reserve availability may be impacted by network connectivity, underlying service dependencies, or service load.

The speed and scale of provisioning depends on your tenant and geography. When performing multiple provisioning actions, we recommend prioritizing provisioning for your most critical users first.

We’re working on maximizing our availability in major outages.

**Is internet required?** Yes. Windows 365 depends on network connectivity.

### Device

**Is a physical PC included?** No. Users connect from any device, managed or unmanaged (PC, tablet, phone), supported by their organization's policies using the Windows App or web.

**Is a Windows 365 Reserve Cloud PC a copy of the user’s PC?** No. Windows 365 Reserve provides a preconfigured Cloud PC with corporate apps and policies from Intune. Local data from the user’s PC isn't restored to their Windows 365 Reserve Cloud PC.

## Known limitations

**Some users in the assigned group aren’t listed under the Windows 365 Reserve provisioning policy &gt; Cloud PC users.** To troubleshoot, go to **Intune &gt; Reports &gt; Cloud PC Overview &gt; Windows 365 Reserve licensing**. This report lists all users in the tenant assigned to a Windows 365 Reserve provisioning policy, a Windows 365 Reserve license, or both. Use this report to identify the cause and next steps. Causes and solutions:

- Provisioning policy assignment: Users only appear under the first provisioning policy assigned to them. Search for the user in the report to find their primary policy link.
- License availability: Only licensed users show under Cloud PC users. If there aren't enough Windows 365 Reserve licenses in the tenant, not all users in the group assigned to the provisioning policy gets a license. In the report, if **Available licenses in tenant** shows 0, purchase more licenses or adjust the Windows 365 Reserve policy assignments to free unused licenses.

---
source: https://learn.microsoft.com/windows-365/enterprise/in-development
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "OprNxClEY+wKXTuM3lijtcvD3k0="
last_modified: Sat, 05 Dec 2026 08:16:10 GMT
learn_updated_at: 2026-11-17T21:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/in-development
sha256: 856ba4dd1f3472e1ba31b9ffb2a9d9082cbdd73988097e479aba1167255fcedf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# In development - Windows 365 Enterprise and Windows 365 Flex

To help in your readiness and planning, this page lists Windows 365 updates and features that are in development but not yet released. In addition to the information on this page:

- If we anticipate that you need to take action before a change, we publish a complementary post in Office message center.
- When a feature enters production, the feature description moves from this page to [What's new](whats-new).
- This page and the [What's new](whats-new) page are updated periodically. Check back for more updates.
- Similar features might be announced at different times for Windows 365 Business.

Note

This page reflects our current expectations about Windows 365 capabilities in an upcoming release. Dates and individual features might change. This page doesn't describe all features in development.

**This article was last updated on the date listed at the bottom of the page.**

## Device management

### Simplified provisioning policy updates for Windows 365 Flex shared mode

Windows 365 Flex shared mode will provide an improved experience for updating provisioning policies. Administrators will be guided to reprovision Cloud PCs when policy changes require it, helping ensure updates are applied consistently across the shared Cloud PC pool.

### Improved **Place a Cloud PC on hold** for Windows 365

In a future update, the **Place a Cloud PC on hold** feature will no longer require enabling access from public networks—an Azure configuration many organizations can't allow due to security policies and recommended best practices. This improvement lets admins continue using the feature while staying aligned with Azure network security guidance.

### Updated network endpoint requirements for Windows App

Windows 365 will introduce updated network endpoint requirements for Windows App connectivity. Administrators should prepare to allow additional service domains to help ensure uninterrupted access to Cloud PCs. Guidance will be provided so organizations can update their network configurations ahead of the change.

### Multiple group assignment for Windows 365 Flex in shared mode

Windows 365 Flex in shared mode will support assigning more than one Microsoft Entra group to a provisioning policy and changing the assigned groups without deleting and recreating the Cloud PCs. Administrators will be able to update group assignments in place while preserving user experience sync data and configuration, reducing disruption and simplifying group management.

### Device rename for Windows 365 Enterprise and Windows 365 Flex dedicated Cloud PCs

Administrators will be able to rename Cloud PCs after they're provisioned. A new name can include details such as a department or agency, which helps organizations apply their naming standards and keeps Cloud PCs compatible with the downstream services that depend on device names. Renames can be applied to a single Cloud PC, to many Cloud PCs at once through bulk device actions, or through the Microsoft Graph API.

## Device security

### Additional region options for business continuity and disaster recovery

Windows 365 will expand the regions available for business continuity and disaster recovery (BCDR) scenarios. Admins will be able to select additional alternate regions — Australia Southeast, Canada East, South India, West US — when configuring BCDR for Cloud PCs. This enhancement provides greater flexibility when planning disaster recovery strategies while maintaining existing supported region options.

### Windows 365 Government support for Microsoft Purview Customer Key

Windows 365 Government will support encrypting Cloud PCs by setting up Microsoft Purview Customer Key. For more information, see [Service encryption with Microsoft Purview Customer Key](/en-us/purview/customer-key-overview).

## End user experience

### Windows App branding

Windows App will support organizational branding for Windows 365 environments. Admins will be able to customize the experience with their organization's branding, such as logos, names, colors, and support information. This enhancement helps provide a more familiar and consistent experience for users when accessing their Cloud PCs and applications.

### URL and application redirection between local and remote environments

Windows 365 will support administrator-configured URL and application redirection between users' local devices and remote sessions. This capability helps organizations provide a more seamless experience by directing specified websites and applications to open in the intended environment based on organizational requirements.

### Improved auto-reconnect for Cloud PCs

Windows 365 will improve the auto-reconnect experience when connectivity is interrupted. Users will be able to reconnect to their Cloud PCs more quickly after network disruptions without requiring additional configuration or user action. This enhancement helps reduce downtime and provides a smoother experience during temporary connection issues.

### RDP multipath support for web client connections

Web client connections will support RDP multipath, enabling redundant network paths to improve reliability and resiliency. This provides a more stable experience when accessing Cloud PCs through a browser.

### RDP multipath support for additional client platforms

RDP multipath support will extend to additional client platforms, including macOS, iOS, Android, and Linux. This enhances connection reliability by enabling optimized network paths across supported devices.

### Connection Center on the Windows 365 Boot sign‑in screen

Windows 365 Boot will add a **Connection Center** option to the Ctrl+Alt+Delete screen. Users can view their Cloud PC connection status, switch between assigned Cloud PCs, or perform device actions directly from the sign‑in experience.

### Email notifications for Windows 365 Reserve scenarios

An upcoming update to Windows 365 will introduce end‑user notifications for Windows 365 Reserve scenarios. These notifications are designed to improve visibility and awareness for users by providing timely information related to their Reserve Cloud PC, such as license assignment, provisioning status, expiration, revocation, and inactivity. Notifications will be delivered through email to help users stay informed about important changes and actions related to their Cloud PC.

### Screenshot support for Teams screen sharing

Windows App will support taking screenshots while content is shared in Microsoft Teams. This allows users to capture the full screen—including Teams screen‑shared content—and save the screenshot to their Cloud PC, improving usability during collaboration scenarios.

### Improved high framerate reliability for HEVC-accelerated Cloud PCs with re-architected encoding path

Windows 365 will improve graphics performance for hardware-accelerated Cloud PCs that use HEVC (H.265) encoding. An upcoming update will introduce an encode-path re-architecture to shorten the overall encoding pipeline. This will result in reduced per-frame encoding latency and deliver higher, more consistent frame rates and greater session stability during graphics-intensive workloads.

### 4:4:4 support for HEVC-accelerated Cloud PCs

Windows 365 will introduce support for hardware-accelerated HEVC 4:4:4 encoding in an upcoming update. This will result in improved color and image quality in HEVC-encoded sessions, which will provide richer color as well as sharper text clarity and edges in low-contrast text-based scenarios (e.g., "Dark Mode" color themes).

## Monitor and troubleshoot

### Available IP visibility for Azure network connections

The Intune admin center adds visibility into available IP capacity for each Azure network connection used by Windows 365. Administrators can view the number of available IPs directly in the Azure network connections list, helping identify capacity constraints that may affect Cloud PC provisioning. This view improves troubleshooting and planning by surfacing IP availability without exposing individual IP addresses.

### End user manual connectivity check

End users will be able to manually run connectivity checks on their Cloud PCs from https://windows365.microsoft.com.

## Security

### Rooted Android device detection in Windows App

Windows App will introduce detection of rooted Android devices to help protect access to Cloud PCs. As this capability rolls out, users connecting from a rooted Android device will receive a warning before a connection is established, with stronger protections planned over time. This helps organizations reduce risk from compromised devices while maintaining a smooth connection experience.

### Bring your own Azure Key Vault for Azure network connections

Organizations will be able to use their own Azure Key Vault to store the credentials used by Azure network connections, instead of Microsoft-managed storage. Administrators will be able to connect a customer-owned key vault through a managed identity with role-based access, and a new set of health checks will help validate key vault accessibility, giving organizations greater control over where domain-join credentials are stored.

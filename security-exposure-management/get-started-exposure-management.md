---
source: https://learn.microsoft.com/security-exposure-management/get-started-exposure-management
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "wLox29NuEdcfgz/VBdN9R/90iG4="
last_modified: Fri, 04 Dec 2026 08:25:44 GMT
learn_updated_at: 2026-10-09T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security-exposure-management/get-started-exposure-management
sha256: ca77f597eb176cf41589b69b19cffa9d265ec9b1256ed0298a009fd9bfd9eeba
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Start using Microsoft Security Exposure Management - Microsoft Security Exposure Management

The [Microsoft Security Exposure Management](microsoft-security-exposure-management) dashboard in the Microsoft Defender portal gives security teams a consolidated, action-oriented view of exposure risk. It consolidates signals from cloud resources and devices, combining internet exposure vulnerabilities, security misconfigurations, and broader risk factors into a single experience, and organizes work around two core actions: **Resolve Now** and **Monitor Exposure**.

## Access Microsoft Security Exposure Management

Microsoft Security Exposure Management is integrated into the Microsoft Defender portal at https://security.microsoft.com. Navigate to **Exposure Management** &gt; **Overview** to open the dashboard.

Before you start, review [Prerequisites and support](prerequisites) for licensing, permissions, and environment requirements.

[![Screenshot of the Exposure Management Overview dashboard showing Resolve Now and Monitor Exposure sections.](media/get-started-exposure-management/exposure-management-overview.png)](media/get-started-exposure-management/exposure-management-overview.png#lightbox)

## Resolve Now

The **Resolve Now** section surfaces prioritized, actionable items across three categories, focused on internet-exposed and business-critical assets:

- **Patch** — Software updates that address known vulnerabilities, prioritized by internet exposure and business criticality.
- **Mitigate** — Risks you can't immediately patch (primarily zero-day vulnerabilities) with suggested compensating controls.
- **Fix** — Misconfigurations and security weaknesses, particularly around internet-exposed cloud assets that increase your attack surface.

Select any item to drill into the details and follow the linked remediation workflows.

## Monitor Exposure

The **Monitor Exposure** section provides a real-time view of your organization's external attack surface and security posture across domains.

### Internet Exposed Resources

The **Internet Exposed Resources** table shows the breakdown of your internet-facing assets by type: cloud assets, devices, and shadow resources. Use this view to quickly understand the external attack surface where your assets are visible to the internet.

### Domain initiative scores

Domain initiative scores show your organization's current security posture as a percentage versus a target score, across five domains: Code, Endpoint, Cloud, Identity, and SaaS. Use these scores to track progress and identify which domains need the most attention to reach your target posture.

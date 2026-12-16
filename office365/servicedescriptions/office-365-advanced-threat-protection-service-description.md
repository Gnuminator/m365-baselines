---
source: https://learn.microsoft.com/office365/servicedescriptions/office-365-advanced-threat-protection-service-description
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "r/i+7SlwlWZV/gg8j0qVKIWlp4g="
last_modified: Fri, 04 Dec 2026 03:45:40 GMT
learn_updated_at: 2026-12-02T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-advanced-threat-protection-service-description
sha256: 9ac78bcbcb42119e292ad9a656fd45cdcf807721d492ca08392ed872962dea45
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Defender for Office 365 service description - Service Descriptions

All Microsoft 365 subscriptions come with built-in security features. For enhanced email protection, Microsoft Defender for Office 365 (MDO) provides advanced security services for Office 365 services and is the primary email security solution. MDO is offered in two plans, Plan 1 and Plan 2, to protect organizations of various sizes.

Defender for Office 365 Plan 1: Included in Microsoft 365 Business Premium and, **effective July 1, 2026, in Office 365 E3 and Microsoft 365 E3**. This plan provides protection against advanced and zero-day phishing, malware, and other email-based threats, including features like Safe Links, Safe Attachments, and real-time detections.

Defender for Office 365 Plan 2: Included in enterprise-level Microsoft 365 subscriptions, such as Microsoft 365 E5, A5, and GCC G5. This plan offers all the capabilities of Plan 1, plus AST and SOC capabilities such as advanced threat hunting, automation, and investigation tools. It is designed for organizations needing greater visibility, response capabilities, and support for compliance.

## Available plans

Note

Beginning July 1, 2026, Microsoft Defender for Office 365 Plan 1 is included with Office 365 E3 and Microsoft 365 E3. This adds Plan 1 protection (Safe Links, Safe Attachments, anti-phishing, real-time detections); it doesn't include Plan 2 capabilities. For the full per-subscription mapping, see Product names and service plan identifiers for licensing.

For the purposes of this article, a tenant-level service is an online service that is activated in part or in full for all users in the tenant (standalone license and/or as part of a Microsoft 365 or Office 365 plan). Though some tenant services are currently not capable of limiting benefits to specific users, appropriate subscription licenses are required for use of each online service. To review the terms and conditions governing the use of Microsoft products and Professional Services acquired through Microsoft Licensing programs, see the [Product Terms](https://www.microsoft.com/licensing/terms). Use this [Deployment Guide](https://admin.cloud.microsoft/?Q=learndocs) on Microsoft M365 Admin Center.

To view how users benefit from Microsoft 365 features, download the [Microsoft 365 Comparison table for Enterprise and Frontline Workers](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/final/en-us/microsoft-brand/documents/modern-work-plan-comparison-enterprise.pdf) Plans or the [Microsoft 365 Comparison table for Small and Medium Business](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/final/en-us/microsoft-brand/documents/modern-work-plan-comparison-smb5.pdf) Plans.

## Feature availability

The following table lists the major Microsoft Defender for Office 365 features available across plans. Certain caveats apply. See the footnotes for further information. This table may change without notice. For the most up-to-date, complete list of Microsoft Defender for Office 365 features across plans, see [Microsoft Defender for Office 365 Features service description](microsoft-defender-for-office-365-features).

| Feature | Defender for Office 365 Plan 1^1^ | Defender for Office 365 Plan 2 | Microsoft Defender Suite/EDU/GOV/FLW |
| --- | --- | --- | --- |
| *Configuration, protection, and detection* |  |  |  |
| Preset security policies and Configuration Analyzer | Yes | Yes | Yes |
| [Safe Attachments](microsoft-defender-for-office-365-features#safe-attachments) | Yes | Yes | Yes |
| Safe Attachments in Teams | Yes | Yes | Yes |
| [Safe Links](microsoft-defender-for-office-365-features#safe-links) | Yes | Yes | Yes |
| [Safe Documents](microsoft-defender-for-office-365-features#safe-documents) | No | No | Yes |
| Safe Links in Teams | Yes | Yes | Yes |
| Report Message Add-In | Yes | Yes | Yes |
| [Protection for SharePoint, OneDrive, and Microsoft Teams](microsoft-defender-for-office-365-features#protection-for-sharepoint-onedrive-and-microsoft-teams) | Yes | Yes | Yes |
| [Anti-phishing policies](microsoft-defender-for-office-365-features#anti-phishing-policies) | Yes^2^ | Yes | Yes |
| [Real-time reports](microsoft-defender-for-office-365-features#real-time-reports) | Yes | Yes | Yes |
| Advanced protection for internal mail | Yes | Yes | Yes |
| *Automation, investigation, remediation, and education* |  |  |  |
| [Threat Trackers](microsoft-defender-for-office-365-features#threat-trackers) | No | Yes | Yes |
| Campaign Views | No | Yes | Yes |
| Threat investigation (advanced threat investigation) | [Real-time detections](microsoft-defender-for-office-365-features#real-time-detections) | [Explorer](microsoft-defender-for-office-365-features#threat-explorer) | [Explorer](microsoft-defender-for-office-365-features#threat-explorer) |
| [Automated investigation & response](microsoft-defender-for-office-365-features#automated-investigation--response) | No | Yes | Yes |
| [Attack simulation training](microsoft-defender-for-office-365-features#attack-simulation-training) | No | Yes | Yes |
| *Integration with [Microsoft Defender XDR](/en-us/microsoft-365/security/defender/microsoft-365-defender)* | No | Yes | Yes |

^1^ Defender for Office 365 Plan 1 is included with Office 365 E3/Microsoft 365 E3 effective July 1, 2026.^2^ User and domain impersonation protection is available with Microsoft Defender for Office 365 Plan 1.

Note

Microsoft Defender for Office 365 is a component of Microsoft Defender XDR. For more information on automated cross-domain security with Microsoft Defender XDR, see [Microsoft Defender XDR requirements](/en-us/microsoft-365/security/mtp/prerequisites).

## Learn more

For more information about Microsoft Defender for Office 365, check out the following resources:

- [Microsoft Defender for Office 365 documentation](/en-us/defender-office-365/)
- [Microsoft Defender for Office 365 product information](https://www.microsoft.com/security/business/threat-protection/office-365-defender)
- [Microsoft Defender for Office 365 blog](https://techcommunity.microsoft.com/t5/microsoft-defender-for-office/bg-p/MicrosoftDefenderforOffice365Blog)
- [Microsoft Defender for Office 365 forum](https://techcommunity.microsoft.com/t5/microsoft-defender-for-office/bd-p/MicrosoftDefenderforOffice365)

### Licensing terms

For licensing terms and conditions see [Microsoft 365 guidance for security & compliance - Service Descriptions](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-365-security-compliance-licensing-guidance).

For licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/).

### Messaging

To stay informed of upcoming changes, including new and changed features, planned maintenance, or other important announcements, visit the Message Center. For more information, see [Message center](/en-us/microsoft-365/admin/manage/message-center).

### Accessibility

Microsoft remains committed to the security of your data and the [accessibility](https://www.microsoft.com/trust-center/compliance/accessibility) of our services. For more information, see the [Microsoft Trust Center](https://www.microsoft.com/trust-center) and the [Office Accessibility Center](https://support.office.com/article/ecab0fcf-d143-4fe8-a2ff-6cd596bddc6d).

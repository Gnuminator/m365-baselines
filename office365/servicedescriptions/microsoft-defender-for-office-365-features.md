---
source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-defender-for-office-365-features
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "RxoeLwbNpZCY18wFuqyZGAPx8Vk="
last_modified: Fri, 04 Dec 2026 04:51:46 GMT
learn_updated_at: 2026-12-02T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-defender-for-office-365-features
sha256: 91e20e6ce702f6b7e4e424cbdd98bdb18c211888a1778bfd97bb40d1b04b91b2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Defender for Office 365 Features service description - Service Descriptions

## What's new in Microsoft Defender for Office 365

We are continuing to add new features to Defender for Office 365. To learn more about new features coming to Defender for Office 365 (or Microsoft 365 in general), see the following resources:

- [Microsoft 365 Roadmap](https://www.microsoft.com/microsoft-365/roadmap)
- [What's new in Microsoft Defender for Office 365 - Office 365 | Microsoft Docs](/en-us/microsoft-365/security/office-365-security/whats-new-in-defender-for-office-365)

Effective July 1, 2026, Defender for Office 365 Plan 1 is included with Office 365 E3 and Microsoft 365 E3. E3 customers receive Plan 1 capabilities only. See the [Microsoft Defender for Office 365 service description](office-365-advanced-threat-protection-service-description) for feature availability.

## Defender for Office 365 capabilities

### Safe Attachments

[Safe Attachments](/en-us/microsoft-365/security/office-365-security/atp-safe-attachments) protects against unknown malware and viruses, and provides zero-day protection to safeguard your messaging system. All messages and attachments that don't have a known virus/malware signature are routed to a special environment where Defender for Office 365 uses a variety of machine learning and analysis techniques to detect malicious intent. If no suspicious activity is detected, the message is released for delivery to the mailbox.

Note

Safe Attachments scanning takes place in the same region where your Office 365 data resides. For more information about data center geography, see [Where is your data located?](/en-us/microsoft-365/enterprise/o365-data-locations)

### Safe Links

The [Safe Links](/en-us/microsoft-365/security/office-365-security/atp-safe-links) feature proactively protects your users from malicious URLs in a message or in an Office document. The protection remains every time they select the link, as malicious links are dynamically blocked while good links can be accessed.

Safe Links is available for URLs in the following apps:

- Microsoft 365 Apps for enterprise on Windows or Mac
- Microsoft 365 for the web (Word for the web, Excel for the web, PowerPoint for the web, and OneNote for the web)
- Word, Excel, and PowerPoint on Windows
- Microsoft Teams channels and chats

Note

Users must be licensed for Defender for Office 365^\*^, must be included in Safe Links policies, and must be signed in on their devices for protection to be in place.

^\*^ For organization-wide Defender for Office 365 licenses (for example, ATP\_ENTERPRISE\_FACULTY), you don't need to assign Defender for Office 365 licenses to individual users.

For more information about Safe Links protection, see [Safe Links in Microsoft Defender for Office 365](/en-us/microsoft-365/security/office-365-security/atp-safe-links).

### Safe Documents

The [Safe Documents](/en-us/microsoft-365/security/office-365-security/safe-docs) feature uses [Microsoft Defender for Endpoint](/en-us/windows/security/threat-protection/microsoft-defender-atp/microsoft-defender-advanced-threat-protection) to scan documents and files that are opened in [Protected View](https://support.microsoft.com/office/what-is-protected-view-d6f09ac7-e6b9-4495-8e43-2bbcdbcb6653).

What do you need to know before you begin?

- Safe Documents is now generally available to users with Office Version 2004 (12730.x) or greater!
- This feature is only available to users with the Microsoft 365 E5 or Microsoft 365 Defender Suite license (not included in Defender for Office 365 plans). It's not part of the Plan 1 entitlement included with E3.
- Word, Excel, and PowerPoint on Windows
- Microsoft Teams channels and chats

Note

Users must be licensed for Microsoft 365 E5 or Microsoft 365 Defender Suite^\*^, must be included in Safe Documents policies, and must be signed in on their devices for protection to be in place.

For more information about Safe Documents protection, see [Safe Documents in Microsoft 365 E5](/en-us/microsoft-365/security/office-365-security/safe-docs).

### Protection for SharePoint, OneDrive, and Microsoft Teams

[Protection for SharePoint, OneDrive, and Microsoft Teams](/en-us/microsoft-365/security/office-365-security/atp-for-spo-odb-and-teams) helps detect and block files that are identified as malicious in team sites and document libraries. In addition, Safe Links protection is now available in Microsoft Teams channels and chats.

### Anti-phishing policies

[Anti-phishing](/en-us/microsoft-365/security/office-365-security/atp-anti-phishing) checks incoming messages for indicators that a message might be a phishing attempt. When users are covered by Defender for Office 365 policies (Safe Attachments, Safe Links, or anti-phishing), incoming messages are evaluated by multiple machine learning models that analyze messages and the appropriate action is taken, based on the configured policies.

### Real-time reports

Monitoring capabilities available in the [Security & Compliance Center](https://sip.compliance.microsoft.com/homepage?tid=72f988bf-86f1-41af-91ab-2d7cd011db47) include [real-time reports and insights](/en-us/defender-office-365/reports-defender-for-office-365) that let your security and compliance administrators focus on high-priority issues, such as security attacks or increased suspicious activity. In addition to highlighting problem areas, smart reports and insights include recommendations and links to view and explore data and also take quick actions.

### Threat Explorer

Threat Explorer (also referred to as Explorer) is a real-time report that lets authorized users identify and analyze recent threats. By default, this report shows data for the past seven days; however, views can be modified to show data for the past 30 days.

Explorer contains views, such as Malware (for email and content), Submissions, Phish, and All Email. To see how Explorer compares with real-time detections, [click here](/en-us/microsoft-365/security/office-365-security/real-time-detections).

For more information about Explorer (in Microsoft Defender for Office 365 Plan 2) and real-time detections (in Microsoft Defender for Office 365 Plan 1), see [Threat Explorer and real-time detections](/en-us/microsoft-365/security/office-365-security/threat-explorer).

### Real-time detections

Real-time detections is a real-time report that lets authorized users identify and analyze recent threats. Similar to Explorer, by default, this report shows data for the past seven days.

Real-time detections contain views, such as Malware (for email and content), Submissions, and Phish. To see how real-time detections compare with Explorer, [click here](/en-us/microsoft-365/security/office-365-security/real-time-detections).

For more information about Explorer (in Microsoft Defender for Office 365 Plan 2) and real-time detections (in Microsoft Defender for Office 365 Plan 1), see [Threat Explorer and real-time detections](/en-us/microsoft-365/security/office-365-security/threat-explorer).

### Threat Trackers

[Threat Trackers](/en-us/microsoft-365/security/office-365-security/threat-trackers) are informative widgets and views that provide authorized users with intelligence on cybersecurity issues that might impact your organization.

### Automated investigation & response

[Automated investigation & response](/en-us/microsoft-365/security/office-365-security/office-365-air) (AIR) capabilities available in Defender for Office 365 Plan 2 let you run automated investigation processes in response to well-known threats that exist today. By automating certain investigation tasks, your security operations team can operate more efficiently and effectively. Remediation actions, such as deleting malicious email messages, are taken upon approval by your security operations team. To learn more, see [How AIR works in Office 365](/en-us/microsoft-365/security/office-365-security/automated-investigation-response-office).

### Attack simulation training

[Attack simulation training](/en-us/microsoft-365/security/office-365-security/attack-simulation-training-get-started) is an intelligent social risk management tool that automates the creation and management of phishing simulations. Simulations help customers detect, prioritize, and remediate phishing risks by using real world phish lures and hyper-targeted training to change employee behaviors.

- Attack simulation training is available in WW (Worldwide), GCC (Government Community Cloud), GCC High and DoD (Department of Defense) environments. Note that following features are unavailable in the GCC High and DoD environments: [Payload automation](/en-us/defender-office-365/attack-simulation-training-payload-automations), [MDO recommended payloads](/en-us/defender-office-365/attack-simulation-training-payloads), [ML-based Predicted Compromised Rate](/en-us/defender-office-365/attack-simulation-training-get-started?view=o365-worldwide&amp;preserve-view=true), [Attack sim Graph APIs](/en-us/graph/api/resources/simulation?view=graph-rest-1.0&amp;preserve-view=true).
- For more information on how to get started, see [Get started using Attack simulation training](/en-us/microsoft-365/security/office-365-security/attack-simulation-training-get-started).
- Various attack techniques that apply de-weaponized, real-world phish payloads are available that replicate real world attacker behavior to make phishing simulations relevant.
- This service is available to organizations that have either Microsoft 365 E5/G5, Office 365 E5/G5, or [Microsoft Defender for Office 365 Plan 2](/en-us/microsoft-365/security/office-365-security/defender-for-office-365#microsoft-defender-for-office-365-plan-1-and-plan-2). Attack simulation training is a Plan 2 capability.
- To learn more and try out a simulation, see [Simulate a phishing attack](/en-us/microsoft-365/security/office-365-security/attack-simulation-training).

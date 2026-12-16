---
source: https://learn.microsoft.com/defender-cloud-apps/ops-guide/ops-guide-weekly
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+8PIhr3iCwo8IYigvB9fkMGaX0o="
last_modified: Mon, 14 Dec 2026 13:38:03 GMT
learn_updated_at: 2026-06-14T17:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/ops-guide/ops-guide-weekly
sha256: 38d8b554732504ab5a62daf6c1b9e755c16740333e61a606a8e7287e69130196
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Weekly operational guide - Microsoft Defender for Cloud Apps

This article lists weekly operational activities that we recommend you perform with Microsoft Defender for Cloud Apps.

## Review SaaS security posture management

**Where**: In the [Microsoft Defender portal](https://security.microsoft.com), select **Secure Score**.

**Persona**: Security and Compliance administrators, SOC analysts

SaaS Security Posture Management (SSPM) capabilities in Microsoft Defender for Cloud Apps enable you to get deeper visibility, automatically identify SaaS app misconfigurations, and help you remediate those misconfigurations to improve your organizational security.

Defender for Cloud Apps SSPM features are integrated into Microsoft Defender so that security teams can see their holistic security posture across the enterprise with Microsoft Secure Score.

To view Secure Score recommendations per product, in Microsoft Defender XDR, select **Secure Score** &gt; **Recommended actions**, and group the list by **Product**.

## Check app connectors, log collectors, and SIEM agent health

**Where**: In the [Microsoft Defender portal](https://security.microsoft.com), select **Settings &gt; Cloud apps**.

**Persona**: Security and Compliance administrators, SOC analysts

System alerts are raised when a connector, agent, or log collector fails and it's impossible to send a notification to a Defender for Cloud Apps administrator. We recommend checking for system alerts regularly to monitor the health of your app connectors, log collectors, and SIEM agents.

If you're using a SIEM agent, system alerts can be sent directly to your SIEM system. In Microsoft Defender XDR, select **Settings &gt; Cloud apps &gt; System &gt; SIEM Agents**, and [configure your SIEM agent](../siem). In the **Data Types** section, select **Alerts**, and make sure the **Alert type filter** contains system alerts.

We also recommend reviewing the following settings to ensure that they're correct and up to date:

| Status to check | Where to check in the Defender portal |
| --- | --- |
| **App connectors** | **Settings &gt; Cloud apps &gt; Connected apps &gt; App Connectors** |
| **Conditional Access App Control apps** | **Settings &gt; Cloud apps &gt; Connected apps &gt; Conditional Access App Control apps** |
| **Automatic log upload** | **Settings &gt; Cloud apps &gt; Cloud Discovery &gt; Automatic log upload** |
| **API tokens** | **Settings &gt; Cloud apps &gt; System &gt; API tokens** |

For more information, see:

- [Connect apps to get visibility and control with Microsoft Defender for Cloud Apps](../enable-instant-visibility-protection-and-governance-actions-for-your-apps)
- [Protect apps with Microsoft Defender for Cloud Apps conditional access app control](../proxy-intro-aad)
- [Configure automatic log upload for continuous reports](../discovery-docker)
- [Managing API tokens](../api-authentication)

## Track new changes in Microsoft Defender XDR

**Where**: In the Microsoft 365 admin center, select **Health &gt; Message center**

**Persona**: Security administrators

The Microsoft 365 **Message center** helps you to keep track of upcoming changes, including new features, planned maintenance, or other important announcements that might affect your Defender for Cloud Apps environment.

For more information, see [Track new and changed features in the Microsoft 365 Message center](/en-us/microsoft-365/admin/manage/message-center).

## Review the governance log

**Where**: In the [Microsoft Defender portal](https://security.microsoft.com), under **Cloud apps**, select **Governance log**.

**Persona**: Security and Compliance administrators

The Governance log provides a status record of each task that you configure Defender for Cloud Apps to run, including both manual and automatic tasks. These tasks include tasks configured in policies, governance actions that you set on files and users, and any other action you set Defender for Cloud Apps to take.

For more information, see [Governing connected apps](../governance-actions).

---
source: https://learn.microsoft.com/defender-cloud-apps/app-governance-manage-app-governance
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nh93SWVjwm1IuGnwAWYgXrMaiPI="
last_modified: Fri, 04 Dec 2026 05:53:30 GMT
learn_updated_at: 2026-11-18T13:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/app-governance-manage-app-governance
sha256: 64a44db26b6ec5a697dd0aee77711138ce18cd439053c0e25aaa16a928b8b39a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# App governance in Microsoft Defender for Cloud Apps and Microsoft Defender XDR - Microsoft Defender for Cloud Apps

Cyber attacks have become increasingly sophisticated in the ways they exploit the apps you have deployed in your on-premises and cloud infrastructure, establishing a starting point for privilege escalation, lateral movement, and data exfiltration.

To understand the potential risks and stop these types of attacks, you need clear visibility into your organization's app security posture. You need to quickly identify when an app exhibits anomalous behaviors and respond when these behaviors present risks to your environment, data, and users.

## App governance features

App governance provides SaaS security capabilities in Microsoft Defender to monitor and govern OAuth-enabled apps registered on Microsoft Entra ID, Google, and Salesforce. App governance delivers visibility, remediation, and governance into how these apps and their users access, use, and share sensitive data in Microsoft 365 and other cloud platforms through actionable insights and automated policy alerts and actions.

App governance also enables you to see which user-installed OAuth applications have access to data on Microsoft 365, Google Workspace, and Salesforce. It tells you what permissions the apps have and which users have granted access to their accounts.

App governance insights enable you to make informed decisions around blocking or restricting apps that present significant risk to your organization. For example:

- **Insights**: See a view of all non-Microsoft apps registered to Microsoft Entra ID, Google, or Salesforce in your organization on a single dashboard. You can see the status of apps and their activities, and react or respond to them.
- **Governance**: Create proactive or reactive policies for app and user patterns and behaviors and protect your users from using noncompliant or malicious apps and limiting the access of risky apps to your data.
- **Detection**: Be alerted and notified when there are anomalies in app activity and when noncompliant, malicious, or risky apps are used.
- **Remediation**: Along with automatic remediation capabilities, use remediation controls in a timely manner to respond to anomalous app activity detections.

## Share data between Microsoft services

View app governance data together with other Defender data and Microsoft Entra data to aggregate information and jump between views.

For example:

- On the **App governance** page, view app details and aggregated data and permission usage. Select an app to view details in a side pane, and select **View in Entra ID** to view more details in the Microsoft Entra admin center.
- On other **Cloud apps** pages in Microsoft Defender, view API usage levels and aggregate data transfer. From there, select links to go to the app governance **OAuth apps** page for more details.

App governance alerts show up in the Defender alerts list as alerts with the **Detection source** field set to *App Governance*.

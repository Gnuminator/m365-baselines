---
source: https://learn.microsoft.com/defender-cloud-apps/protect-asana
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "I9qoSyRrjKKAu0XPaTqs+gV9yUo="
last_modified: Mon, 14 Dec 2026 13:38:03 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/protect-asana
sha256: 2d85eaa2a20bc6e7e5d7a0c855fdc6781f355e238bb64640059592f1e167ce4d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Protect your Asana environment - Microsoft Defender for Cloud Apps

Asana is a cloud-based tool for project management. Your users can collaborate on projects and tasks across your organization and with partners. Asana holds critical data, which makes it a target for malicious actors.

Connect Asana to Defender for Cloud Apps to get better insights into user activity. You also get threat detection through machine learning anomaly detections.

This article explains how to connect Asana to Defender for Cloud Apps using the App Connector API, configure policies to monitor Asana activity, and automate governance actions.

Main threats include:

- Compromised accounts and insider threats
- Data leakage
- Insufficient security awareness
- Unmanaged bring your own device (BYOD)

## Control Asana with policies

The following table lists the policy types you can use to monitor and control Asana activity.

| **Type** | **Name** |
| --- | --- |
| **Built-in anomaly detection policy** | [Activity from anonymous IP addresses](anomaly-detection-policy#activity-from-anonymous-ip-addresses) [Activity from infrequent country](anomaly-detection-policy#activity-from-infrequent-country) [Activity from suspicious IP addresses](anomaly-detection-policy#activity-from-suspicious-ip-addresses) [Impossible travel](anomaly-detection-policy#impossible-travel) [Activity performed by terminated user](anomaly-detection-policy#activity-performed-by-terminated-user) (requires Microsoft Entra ID as IdP) [Multiple failed login attempts](anomaly-detection-policy#multiple-failed-login-attempts) |
| **Activity policy** | Built a customized policy by using the [Asana Audit Log](https://developers.asana.com/docs/audit-log-events) activities |

For more information about creating policies, see [Create a policy](control-cloud-apps-with-policies#create-a-policy).

## Automate governance controls

You can also automate Asana governance actions to fix detected threats. The following table lists the available actions:

| **Type** | **Action** |
| --- | --- |
| **User governance** | Notify user on alert (via Microsoft Entra ID) Require user to sign in again (via Microsoft Entra ID)  Suspend user (via Microsoft Entra ID) |

For more information about remediating threats from apps, see [Governing connected apps](governance-actions).

## Connect Asana to Defender for Cloud Apps

Use the App Connector APIs to connect Microsoft Defender for Cloud Apps to your existing Asana account. The connection gives you visibility into and control over your organization's Asana use.

### Prerequisites

Before you connect Asana, make sure you meet the following requirements:

- An Asana enterprise account.
- You must be signed-in as an admin to Asana.

### Connect Asana

Collect the access token and workspace ID from Asana by completing the following steps.

1. Sign in to [Asana](https://app.asana.com/) with an admin account.
2. If you have an existing service account, you might need to select **Reset and generate new token** before continuing. Copy the service account token.
3. Copy the workspace ID from the URL and save it for future reference.

### Configure Defender for Cloud Apps

After you collect the required Asana values, complete the connection in Microsoft Defender for Cloud Apps.

1. In the [Microsoft Defender portal](https://security.microsoft.com), navigate to **Settings &gt; Cloud Apps &gt; Connected apps &gt; App Connectors**.
2. Select **Connect an app** and then select **Asana.**
3. Enter an Instance name, and select **Next.**
4. Enter the copied access token and workspace ID in API Key and workspace ID fields. Once entered select **Submit.**
5. Defender for Cloud Apps will start to fetch Asana audit logs once the connection is successfully established.

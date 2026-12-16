---
source: https://learn.microsoft.com/defender-cloud-apps/protect-mural
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "py3zbt73aV7zHz0bqs1PgIQ6bvQ="
last_modified: Mon, 14 Dec 2026 13:38:05 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/protect-mural
sha256: 8d38cd5ffca49b395acaa242002f50ff9a22d05a7d5516ed291372e795cb1387
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Protect your Mural environment - Microsoft Defender for Cloud Apps

Mural is an online workspace where teams can organize and work together on projects. Mural holds key data for your organization, which makes it a target for malicious actors.

When you connect Mural to Defender for Cloud Apps, you get better visibility into user activity. You also get threat detection with machine learning based anomaly detections.

## Main threats to your Mural environment

Connecting Mural without adequate protection exposes your organization to the following threats:

- Compromised accounts and insider threats
- Data leakage
- Insufficient security awareness
- Unmanaged bring your own device (BYOD)

## How Defender for Cloud Apps helps to protect your environment

Defender for Cloud Apps can help protect your Mural environment in the following ways:

- [Detect cloud threats, compromised accounts, and malicious insiders](best-practices#detect-cloud-threats-compromised-accounts-malicious-insiders-and-ransomware)
- [Use the audit trail of activities for forensic investigations](best-practices#use-the-audit-trail-of-activities-for-forensic-investigations)

## Control Mural with policies

You can use these policy types to monitor and control Mural.

Note

The **Activity performed by terminated user** policy requires Microsoft Entra ID as your identity provider (IdP).

| **Type** | **Name** |
| --- | --- |
| **Built-in anomaly detection policy** | [Activity from anonymous IP addresses](anomaly-detection-policy#activity-from-anonymous-ip-addresses) [Activity from infrequent country](anomaly-detection-policy#activity-from-infrequent-country) [Activity from suspicious IP addresses](anomaly-detection-policy#activity-from-suspicious-ip-addresses) [Impossible travel](anomaly-detection-policy#impossible-travel) [Activity performed by terminated user](anomaly-detection-policy#activity-performed-by-terminated-user) (requires Microsoft Entra ID as IdP) [Multiple failed login attempts](anomaly-detection-policy#multiple-failed-login-attempts) |
| **Activity policy** | Build a custom policy with the [Mural Audit Log API](https://support.mural.co/s/article/audit-logs). |

For more information about creating policies, see [Create a policy](control-cloud-apps-with-policies#create-a-policy).

## Automate governance controls

You can also apply and automate these Mural governance actions to fix detected threats:

| **Type** | **Action** |
| --- | --- |
| **User governance** | Notify user on alert (via Microsoft Entra ID) Require user to sign in again (via Microsoft Entra ID)  Suspend user (via Microsoft Entra ID) |

To learn more about fixing threats from apps, see [Governing connected apps](governance-actions).

## Connect Mural to Microsoft Defender for Cloud Apps

The following instructions explain how to connect Microsoft Defender for Cloud Apps to your existing Mural account using the App Connector APIs. This connection gives you visibility into and control over Mural usage.

### Prerequisites

- A Mural enterprise account.
- You must be signed-in as an admin to Mural.

### Connect Mural to Defender for Cloud Apps

Perform the following steps to connect Mural to Defender for Cloud Apps:

1. Sign into your [Mural](https://app.mural.co/) account.
2. Create an API Key and then copy the key.
3. In the Microsoft Defender portal, select **Settings &gt; Cloud Apps &gt; Connected Apps &gt; App Connectors &gt; Connect an app &gt; Mural**.
4. In the connection wizard, enter your instance name, and then select **Next**.
5. Paste the API key you copied from the Mural portal and then select **Submit**.

After the connection is established, Defender for Cloud Apps starts fetching Mural audit logs. Because Mural's API logs are delayed by 48 hours, audit log ingestion into Defender for Cloud Apps is also delayed by 48 hours.

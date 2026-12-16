---
source: https://learn.microsoft.com/defender-cloud-apps/protect-azure
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nTqpRPE4jCrVwSaMZmGicxQEuFE="
last_modified: Mon, 14 Dec 2026 13:38:04 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/protect-azure
sha256: d2102ac14a8876bab0f415cb56bb8e23f9e7b935c9b500b8df86d68e3080d594
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Protect your Azure environment - Microsoft Defender for Cloud Apps

Azure is a cloud provider that lets your organization host and manage its workloads. Cloud hosting has many benefits, but it can also expose critical assets to threats. These assets include storage with sensitive data, compute resources that run key apps, ports, and virtual private networks.

When you connect Azure to Defender for Cloud Apps, you can secure your assets and spot threats. The service monitors admin and sign-in activity. It alerts you to brute force attacks, misuse of privileged accounts, and unusual VM deletions.

## Main threats

The main threats to your Azure environment include:

- Abuse of cloud resources
- Compromised accounts and insider threats
- Data leakage
- Resource misconfiguration and insufficient access control

## How Defender for Cloud Apps helps to protect your environment

Use the following best practices to protect your Azure environment with Defender for Cloud Apps:

- [Detect cloud threats, compromised accounts, and malicious insiders](best-practices#detect-cloud-threats-compromised-accounts-malicious-insiders-and-ransomware)
- [Limit exposure of shared data and enforce collaboration policies](best-practices#limit-exposure-of-shared-data-and-enforce-collaboration-policies)
- [Use the audit trail of activities for forensic investigations](best-practices#use-the-audit-trail-of-activities-for-forensic-investigations)

## Control Azure with built-in policies and policy templates

You can use the following built-in policy templates to detect and notify you about potential threats:

| Type | Name |
| --- | --- |
| Built-in anomaly detection policy | [Activity from anonymous IP addresses](anomaly-detection-policy#activity-from-anonymous-ip-addresses) [Activity from infrequent country](anomaly-detection-policy#activity-from-infrequent-country) [Activity from suspicious IP addresses](anomaly-detection-policy#activity-from-suspicious-ip-addresses) [Activity performed by terminated user](anomaly-detection-policy#activity-performed-by-terminated-user) (requires Microsoft Entra ID as IdP) [Multiple failed login attempts](anomaly-detection-policy#multiple-failed-login-attempts) [Unusual administrative activities](anomaly-detection-policy#unusual-activities-by-user) |

For more information about creating policies, see [Create a policy](control-cloud-apps-with-policies#create-a-policy).

## Automate governance controls

You can also automate Azure governance actions to fix detected threats. The following table lists the available actions:

| Type | Action |
| --- | --- |
| User governance | - Notify user on alert (via Microsoft Entra ID)- Require user to sign in again (via Microsoft Entra ID)- Suspend user (via Microsoft Entra ID) |

For more information about remediating threats from apps, see [Governing connected apps](governance-actions).

## Protect Azure in real time

Review best practices for [securing and collaborating with guests](best-practices#secure-collaboration-with-external-users-by-enforcing-real-time-session-controls) and [blocking and protecting the download of sensitive data to unmanaged or risky devices](best-practices#block-and-protect-download-of-sensitive-data-to-unmanaged-or-risky-devices).

## Connect Azure to Microsoft Defender for Cloud Apps

Use the app connector API to connect your Azure account to Defender for Cloud Apps. This connection gives you visibility into and control over Azure use. To learn how Defender for Cloud Apps protects Azure, see [Protect Azure](protect-azure).

### Prerequisites

Before you connect Azure to Microsoft Defender for Cloud Apps, make sure that the user connecting Azure has the **Security administrator** role in Azure Active Directory.

- The user connecting Azure must have a **Security administrator** role in Azure Active Directory.

### Scope and limitations

When you connect Azure to Defender for Cloud Apps, keep in mind the following scope and limitations:

>
> - Defender for Cloud Apps displays activities from **all** subscriptions.
> - User account information is populated in Defender for Cloud Apps as users perform activities in Azure.
> - Defender for Cloud Apps monitors ARM activities only.
>

### Connect Azure to Defender for Cloud Apps

To connect Azure to Defender for Cloud Apps, follow these steps:

1. In the Microsoft Defender Portal, select **Settings**. Then choose **Cloud Apps**. Under **Connected apps**, select **App Connectors**.
2. In the **App connectors** page, select **+Connect an app**, followed by **Microsoft Azure**.

    ![Screenshot that shows the Azure connector in the Defender portal.](media/connect-azure-menu.png)
3. In the **Connect Microsoft Azure** page, select **Connect Microsoft Azure**.

    ![Screenshot that shows the Connect Microsoft Azure page in the Defender portal.](media/connect-azure.png)
4. In the Microsoft Defender Portal, select **Settings**. Then choose **Cloud Apps**. Under **Connected apps**, select **App Connectors**. Make sure the status of the connected App Connector is **Connected**.

Note

After the Azure connection is established, Defender for Cloud Apps pulls data from that point forward.

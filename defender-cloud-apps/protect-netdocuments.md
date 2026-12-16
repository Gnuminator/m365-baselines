---
source: https://learn.microsoft.com/defender-cloud-apps/protect-netdocuments
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "s9e5ayI6/a6luWLw3qNsncQJj6c="
last_modified: Mon, 14 Dec 2026 13:38:05 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/protect-netdocuments
sha256: 085bab762dd28a2c1a911e586b1fea903daaf95459537c47d62eafdc182e4a20
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Protect your NetDocuments environment - Microsoft Defender for Cloud Apps

NetDocuments is a cloud solution for productivity and collaboration that stores sensitive data. Misuse by a bad actor or a human error can expose critical assets to attacks.

Connect NetDocuments to Defender for Cloud Apps to get better visibility into user activity and detect unusual behavior.

## Main threats to your NetDocuments environment

NetDocuments environments face the following key security threats:

- Compromised accounts and insider threats
- Data leakage
- Insufficient security awareness
- Unmanaged bring your own device (BYOD)

## How Defender for Cloud Apps helps to protect your environment

Defender for Cloud Apps helps protect your NetDocuments environment with the following best practices:

- [Detect cloud threats, compromised accounts, and malicious insiders](best-practices#detect-cloud-threats-compromised-accounts-malicious-insiders-and-ransomware)
- [Use the audit trail of activities for forensic investigations](best-practices#use-the-audit-trail-of-activities-for-forensic-investigations)

## Control NetDocuments with policies

The following table lists the policy types you can use to control NetDocuments:

| **Type** | **Name** |
| --- | --- |
| Built-in anomaly detection policy | [Activity from anonymous IP addresses](anomaly-detection-policy#activity-from-anonymous-ip-addresses) [Activity from infrequent country](anomaly-detection-policy#activity-from-infrequent-country) [Activity from suspicious IP addresses](anomaly-detection-policy#activity-from-suspicious-ip-addresses) [Impossible travel](anomaly-detection-policy#impossible-travel) [Activity performed by terminated user](anomaly-detection-policy#activity-performed-by-terminated-user) (requires Microsoft Entra ID as the identity provider (IdP)) [Unusual file share activities](anomaly-detection-policy#unusual-activities-by-user) [Unusual file deletion activities](anomaly-detection-policy#unusual-activities-by-user) [Unusual administrative activities](anomaly-detection-policy#unusual-activities-by-user) [Unusual multiple file download activities](anomaly-detection-policy#unusual-activities-by-user) |
| Activity policy | Built a customized policy by the NetDocuments [Audit Log](https://support.netdocuments.com/hc/en-us/articles/205220260-Consolidated-Activity-Log) activities |

Note

Login/Logouts activities aren't supported by NetDocuments.

For more information about creating policies, see [Create a policy](control-cloud-apps-with-policies#create-a-policy) .

## Automate governance controls

You can also apply and automate NetDocuments governance actions to fix detected threats:

| **Type** | **Action** |
| --- | --- |
| User governance | Notify user on alert (via Microsoft Entra ID) Require user to sign in again (via Microsoft Entra ID)  Suspend user (via Microsoft Entra ID) |

To learn more about fixing threats from apps, see [Governing connected apps](governance-actions).

## Protect NetDocuments in real time

Review our best practices for [securing and collaborating with external users](best-practices#secure-collaboration-with-external-users-by-enforcing-real-time-session-controls) and [blocking and protecting the download of sensitive data to unmanaged or risky devices](best-practices#block-and-protect-download-of-sensitive-data-to-unmanaged-or-risky-devices).

## SaaS security posture management (Preview)

After you connect NetDocuments to Defender for Cloud Apps, you automatically get security posture recommendations for NetDocuments in Microsoft Secure Score. In Secure Score, select **Recommended actions** and filter by **Product** = **NetDocument**. NetDocument supports security recommendations to *Adopt SSO (Single sign on) in NetDocument*.

To learn more, see:

- [Security posture management for SaaS apps](security-saas)
- [Microsoft Secure Score](/en-us/microsoft-365/security/defender/microsoft-secure-score)

## Connect NetDocuments to Microsoft Defender for Cloud Apps

This section provides instructions for connecting Microsoft Defender for Cloud Apps to your existing NetDocuments account using the App Connector APIs. The Defender for Cloud Apps connection to NetDocuments gives administrators visibility into and control over their organization's NetDocuments use.

### Configure NetDocuments

Perform the following steps in NetDocuments to collect the values needed for the connector setup:

1. Sign in to your NetDocuments account with a Full NetDocuments Repository Admin user.
2. Copy your repository ID. You enter the repository ID in the **Repository ID** field when you configure Defender for Cloud Apps.
3. Copy your account URL. You enter the account URL in the **Application URL** field when you configure Defender for Cloud Apps. Make sure that the account URL matches one of the following NetDocuments service URLs.

    | Location | URL |
    | --- | --- |
    | United Kingdom | https://eu.netdocuments.com |
    | Australia | https://au.netdocuments.com |
    | Germany | https://de.netdocuments.com |
    | United States or any other location | https://vault.netvoyage.com |

### Configure Defender for Cloud Apps

Perform the following steps in Defender for Cloud Apps to create the NetDocuments connector:

1. In the Microsoft Defender Portal, select **Settings**. Then choose **Cloud Apps**. Under **Connected apps**, select **App Connectors**.
2. In the **App connectors** page, select **+Connect an app**, followed by **NetDocuments**.
3. In the connector setup window, give the connector a descriptive name, and select **Next**.

    ![Screenshot of the NetDocuments connection screen prompting the user to name the connector.](media/netdocuments-connecting-screen.png)
4. In the **Enter details** screen, enter the **Repository ID** and **Application URL** values:

    - **Repository ID**: the app repository ID that you saved.
    - **Application URL**: the URL that you saved.
5. Select **Next**.
6. Select **Connect NetDocuments**.
7. In the Microsoft Defender Portal, select **Settings**. Then choose **Cloud Apps**. Under **Connected apps**, select **App Connectors**. Make sure the status of the connected App Connector is **Connected**.

## Rate limits and limitations

Be aware of the following rate limits and limitations for the NetDocuments connector:

- The default rate limit is 100,000 requests per minute.
- Login/Logouts activities aren't supported by NetDocuments.

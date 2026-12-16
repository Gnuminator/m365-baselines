---
source: https://learn.microsoft.com/defender-cloud-apps/policies-threat-protection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "kFqz8800ANDeEfW/RqVgqJBojss="
last_modified: Mon, 14 Dec 2026 10:43:11 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/policies-threat-protection
sha256: 7b85cc7e5788b2b1f0ace636e1fd9cc7d06454933a5caf84078b61cbb6413bfa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Common threat protection policies - Microsoft Defender for Cloud Apps

This article describes common threat protection policies in Defender for Cloud Apps and explains how to configure them. Use these policies to identify high-risk use, detect abnormal user behavior, and prevent threats in your sanctioned cloud apps. Each section covers the prerequisites and steps to set up a specific policy, including both built-in anomaly detections and custom activity policies.

Note

When integrating Defender for Cloud Apps with Microsoft Defender for Identity, policies from Defender for Identity also appear on the policies page. For a list of Defender for Identity policies, see [Security Alerts](/en-us/defender-for-identity/suspicious-activity-guide).

## Detect and control user activity from unfamiliar locations

The activity from unfamiliar locations detection identifies user access or activity from locations that no one in your organization has visited before.

### Prerequisites

You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).

### Steps

The unfamiliar locations detection is set up by default to alert you when access comes from new locations. No action is needed to turn on this policy. For more information, see [Anomaly detection policies](anomaly-detection-policy).

## Detect compromised account by impossible location (impossible travel)

The impossible travel detection identifies user access or activity from two different locations within a time period that is shorter than the time it takes to travel between them.

### Prerequisites

You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).

### Steps

1. This detection is automatically configured out-of-the-box to alert you when there's access from impossible locations. You don't need to take any action to configure this policy. For more information, see [Anomaly detection policies](anomaly-detection-policy).
2. Optional: you can [customize anomaly detection policies](anomaly-detection-policy#scope-anomaly-detection-policies):

    - Customize the detection scope in terms of users and groups
    - Choose the types of sign-ins to consider
    - Set your sensitivity preference for alerting
3. Create the impossible travel anomaly detection policy.

## Detect suspicious activity from an "on-leave" employee

Detect when a user, who is on unpaid leave and shouldn't be active on any organizational resource, is accessing any of your organization's cloud resources.

### Prerequisites

- You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).
- Create a security group in Microsoft Entra ID for the users on unpaid leave and add all the users you want to monitor.

### Steps

1. On the [User groups](user-groups) screen, select **Create user group** and import the relevant Microsoft Entra group.
2. In the Microsoft Defender Portal, under **Cloud Apps**, go to **Policies** -&gt; **Policy management**. Create a new **Activity policy**.
3. Set the filter **User group** equals to the name of the user groups you created in Microsoft Entra ID for the unpaid leave users.
4. Optional: Set the **Governance** actions to be taken when a violation is detected. Governance actions are automated responses—such as notifying a user, suspending an account, or revoking access—that vary between services. You can choose **Suspend user**.
5. Create the activity policy.

## Detect and notify when outdated browser OS is used

Detect when a user is using a browser with an outdated client version that might pose compliance or security risks to your organization.

### Prerequisites

You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).

### Steps

1. In the Microsoft Defender Portal, under **Cloud Apps**, go to **Policies** -&gt; **Policy management**. Create a new **Activity policy**.
2. Set the filter **User agent tag** equals to **Outdated browser** and **Outdated operating system**.
3. Set the **Governance** actions to be taken on files when a violation is detected. The governance actions available vary between services. Under **All apps**, select **Notify user**, so that your users can act upon the alert and update the necessary components.
4. Create the Activity policy.

## Detect and alert when Admin activity is detected on risky IP addresses

A risky IP address is one that Defender for Cloud Apps identifies as suspicious based on threat intelligence. Detect admin activities performed from a risky IP address, and notify the system admin for further investigation or set a governance action on the acting administrator's account. Learn more [how to work with IP ranges and Risky IP](/en-us/defender-cloud-apps/ip-tags).

### Prerequisites

- You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).
- From the Settings cog, select **IP address ranges** and select the + to add IP address ranges for your internal subnets and their egress public IP addresses. Set the **Category** to **Internal**.

### Steps

1. In the Microsoft Defender Portal, under **Cloud Apps**, go to **Policies** -&gt; **Policy management**. Create a new **Activity policy**.
2. Set **Act on** to **Single activity**.
3. Set the filter **IP address** to **Category** equals **Risky**
4. Set the filter **Administrative activity** to **True**
5. Set the **Governance** actions to be taken on files when a violation is detected. The governance actions available vary between services. Under **All apps**, select **Notify user**, so that your users can act upon the alert and update the necessary components **CC the user's manager**.
6. Create the activity policy.

## Detect activities by service account from external IP addresses

Detect service account activities originating from non-internal IP addresses. Activity from non-internal IP addresses could indicate suspicious behavior or a compromised account.

### Prerequisites

- You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).
- From the Settings cog, select **IP address ranges** and select the + to add IP address ranges for your internal subnets and their egress public IP addresses. Set the **Category** to **Internal**.
- Standardize a naming conventions for service accounts in your environment, for example, set all account names to start with "svc".

### Steps

1. In the Microsoft Defender Portal, under **Cloud Apps**, go to **Policies** -&gt; **Policy management**. Create a new **Activity policy**.
2. Set the filter **User** to **Name** and then **Starts with** and enter your naming convention, such as svc.
3. Set the filter **IP address** to **Category** does not equal **Other** and **Corporate**.
4. Set the **Governance** actions to be taken on files when a violation is detected. The governance actions available vary between services.
5. Create the policy.

## Detect mass download (data exfiltration)

Detect when a certain user accesses or downloads a massive number of files in a short period of time.

### Prerequisites

You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).

### Steps

1. In the Microsoft Defender Portal, under **Cloud Apps**, go to **Policies** -&gt; **Policy management**. Create a new **Activity policy**.
2. Set the filter **IP addresses** to **Tag** does not equal **Microsoft Azure**. This will exclude non-interactive device-based activities.
3. Set the filter **Activity types** equals to and then select all relevant download activities.
4. Set the **Governance** actions to be taken on files when a violation is detected. The governance actions available vary between services.
5. Create the policy.

## Detect potential Ransomware activity

Automatic detection of potential Ransomware activity.

### Prerequisites

- Ransomware detection applies only to Microsoft 365, Google Workspace, Box, and Dropbox.
- You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).

### Steps

1. This detection is set up by default to alert you when a ransomware risk is found. No action is needed to turn on this policy. For more information, see [Anomaly detection policies](anomaly-detection-policy).
2. You can configure the **Scope** of the ransomware detection and choose which governance actions to take when an alert fires. To learn how Defender for Cloud Apps spots ransomware, see [Protecting your organization from ransomware](best-practices#detect-cloud-threats-compromised-accounts-malicious-insiders-and-ransomware).

## Detect malware in the cloud

Detect files containing malware in your cloud environments by utilizing the Defender for Cloud Apps integration with Microsoft Threat Intelligence, Microsoft's security analysis capability that identifies known malicious indicators such as malware signatures and suspicious IP addresses.

### Prerequisites

- For Microsoft 365 malware detection, you must have a valid license for Microsoft Defender for Microsoft 365 P1.
- You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).

### Steps

- The malware detection is automatically configured out-of-the-box to alert you when there's a file that may contain malware. You don't need to take any action to configure this policy. For more information, see [Anomaly detection policies](anomaly-detection-policy).

## Detect rogue admin takeover

Detect repeated admin activity that might indicate malicious intentions.

### Prerequisites

You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).

### Steps

1. In the Microsoft Defender Portal, under **Cloud Apps**, go to **Policies** -&gt; **Policy management**. Create a new **Activity policy**.
2. Set **Act on** to **Repeated activity** and customize the **Minimum repeated activities** and set a **Timeframe** to comply with your organization's policy..
3. Set the filter **User** to **From group** equals and select all the related admin group as **Actor only**.
4. Set the filter **Activity type** equals to all activities that relate to password updates, changes, and resets.
5. Set the **Governance** actions to be taken on files when a violation is detected. The governance actions available vary between services.
6. Create the policy.

## Detect suspicious inbox manipulation rules

If a suspicious inbox rule was set on a user's inbox, it may indicate that the user account is compromised, and that the mailbox is being used to distribute spam and malware in your organization.

### Prerequisites

- Use of Microsoft Exchange for email.

### Steps

- The suspicious inbox rule detection is automatically configured out-of-the-box to alert you when there's a suspicious inbox rule set. You don't need to take any action to configure this policy. For more information, see [Anomaly detection policies](anomaly-detection-policy).

## Detect leaked credentials

When cyber criminals compromise valid passwords of legitimate users, they often share those credentials. This is usually done by posting them publicly on the dark web or paste sites or by trading or selling the credentials on the black market.

Defender for Cloud Apps utilizes Microsoft's Threat intelligence to match such credentials to the ones used inside your organization.

### Prerequisites

You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).

### Steps

The leaked credentials detection is automatically configured out-of-the-box to alert you when a possible credential leak is detected. You don't need to take any action to configure this policy. For more information, see [Anomaly detection policies](anomaly-detection-policy).

## Detect anomalous file downloads

Detect when users perform multiple file download activities in a single session, relative to the baseline learned. This could indicate an attempted breach.

### Prerequisites

You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).

### Steps

1. This detection is automatically configured out-of-the-box to alert you when an anomalous download occurs. You don't need to take any action to configure this policy. For more information, see [Anomaly detection policies](anomaly-detection-policy).
2. It's possible to configure the scope of the detection and to customize the action to be taken when an alert is triggered.

## Detect anomalous file shares by a user

Detect when users perform multiple file-sharing activities in a single session with respect to the baseline learned, which could indicate an attempted breach.

### Prerequisites

You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).

### Steps

1. This detection is automatically configured out-of-the-box to alert you when users perform multiple file sharing. You don't need to take any action to configure this policy. For more information, see [Anomaly detection policies](anomaly-detection-policy).
2. It's possible to configure the scope of the detection and to customize the action to be taken when an alert is triggered.

## Detect anomalous activities from infrequent country/region

Detect activities from a location that wasn't recently or was never visited by the user or by any user in your organization.

Note

This detection requires an initial learning period of 7 days. During the learning period, Defender for Cloud Apps does not generate alerts for new locations.

### Prerequisites

You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).

### Steps

1. This detection is automatically configured out-of-the-box to alert you when an anomalous activity occurs from an infrequent country/region. You don't need to take any action to configure this policy. For more information, see [Anomaly detection policies](anomaly-detection-policy).
2. It's possible to configure the scope of the detection and to customize the action to be taken when an alert is triggered.

## Detect activity performed by a terminated user

Detect when a user who is no longer an employee of your organization performs an activity in a sanctioned app. This may indicate malicious activity by a terminated employee who still has access to corporate resources.

### Prerequisites

You must have at least one app connected using [app connectors](enable-instant-visibility-protection-and-governance-actions-for-your-apps).

### Steps

1. This detection is automatically configured out-of-the-box to alert you when an activity is performed by a terminated employee. You don't need to take any action to configure this policy. For more information, see [Anomaly detection policies](anomaly-detection-policy).
2. It's possible to configure the scope of the detection and to customize the action to be taken when an alert is triggered.

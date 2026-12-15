---
source: https://learn.microsoft.com/compliance/anz/pspf-insider-risk
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bFmO2A7iOiRG7NG9yApfrN7JhTU="
last_modified: Sat, 05 Dec 2026 08:22:57 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/pspf-insider-risk
sha256: 2740c309539ac42c7ba99b826c190b5c6065dee711fb2252975f6f754c884fd9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Managing insider risk for the Australian Government - PSPF

This article provides guidance for Australian Government organizations on configurations to reduce the risk of data exfiltration by malicious insiders. Its purpose is to help organizations to improve their information security posture. Guidance in this article aligns with requirements outlined in the [Protective Security Policy Framework (PSPF)](https://protectivesecurity.gov.au) and [Information Security Manual (ISM)](https://www.cyber.gov.au/ism).

## Insider Risk Management

Microsoft Purview Insider Risk Management is a capability designed to proactively identify, manage, and mitigate risks posed by individuals within an organization. It focuses on protecting sensitive information, detecting unusual behavior, and minimizing potential harm caused by insider threats. Insider Risk Management applies machine learning and analytics to monitor activities, manage alerts, and ensure compliance with organizational policies.

The Australian government handles sensitive information that is critical to national interests, including classified data, citizen records, and operational details. Insider Risk Management plays a vital role in addressing risks posed by employees, contractors, or affiliated individuals. Insider Risk Management offers the following benefits:

- **Proactive Risk Detection:** Insider Risk Management identifies potential insider threats, such as data exfiltration or inappropriate access to classified information, before they escalate into security breaches.
- **Behavioral Insights:** Insider Risk Management provides administrators with visibility into patterns of behavior, enabling them to detect and address anomalies that could indicate misuse of sensitive information.
- **Policy Enforcement:** Insider Risk Management provides automated mitigation of potential data breach, preventing potentially malicious users from completing exfiltration activities until security teams have a chance to intervene.
- **Enhanced Security Collaboration:** Insider Risk Management facilitates secure collaboration across government agencies by reducing risks associated with shared access to sensitive data.

The [Information Security Manual (ISM)](https://www.cyber.gov.au/ism) now includes a requirement that government organizations maintain an insider threat mitigation program:

| Requirement | Detail |
| --- | --- |
| ISM-1625 (March 2025) | An insider threat mitigation program is developed, implemented, and maintained. |

Insider Risk Management provides government organizations with a method of monitoring, reporting, and acting on internal user risks, which will provide a significant contribution towards the insider threat mitigation processes of any Australian government organization.

For more information on Insider Risk Management and guidance on standard Insider Risk Management configurations, see [Insider risk management](/en-us/purview/insider-risk-management-solution-overview).

## Insider Risk Management scenarios for Australian Government

Key to Microsoft Purview Insider Risk Management's capabilities is the measuring of user risk. Insider Risk Management uses signals gathered from a user's activity to determine their risk level. Risk is calculated following a triggering event, which could be the triggering of a DLP policy or a suspicious sequence such as label downgrade followed by exfiltration. Risk calculation is retrospective and will consider activity up to 90 days before the triggering event. Once a user has triggered an Insider Risk Management policy, their risk score is calculated for the activation window, which is set to 30 days by default. Policy timeframes for both activation window and past activity detection can be configured within Insider Risk Management settings.

If a user was seeking to exfiltrate information from a Microsoft 365 environment, then they're likely to follow a sequence of events. For example, they could:

1. Attempt to email a security classified item to an external address (which is likely to be blocked by DLP policies such as those discussed in [preventing email distribution of classified information to unauthorized organizations](pspf-protecting-classified#restricting-email-distribution-of-classified-information)).
2. Lower the sensitivity label applied to the item in an attempt to circumvent DLP policies (If the item still contains either a security marking or sensitive information, then it's likely to be blocked via DLP policies such as those discussed in [controlling email of sensitive information](pspf-protecting-sensitive#controlling-email-of-sensitive-information)).
3. Download the item and then attempt to copy it to USB or upload it to a web service, (both which can be prevented via [EndPoint DLP configuration](/en-us/purview/endpoint-dlp-getting-started)).

In the above sequence, activity under point 1 would likely be configured as an Insider Risk Management policy triggering event. At that point, the user would be within the activation window of an Insider Risk Management policy. Actions under point 1, 2 and 3 would all contribute to a user's risk score, as would any suspicious actions that they might have undertaken in the time prior to the triggering event. Users who have triggered Insider Risk Management are visible to security teams within the Insider Risk Management console. [Adaptive Protection](/en-us/purview/insider-risk-management-adaptive-protection) can also be configured to impose other DLP controls on the risky user until security teams have had an opportunity to investigate.

Important

A great way to commence your Insider Risk Management deployment is to configure a generic data leaks policy using either the *quick policy* option or by creating a custom policy following the steps at [Step 6 (required): Create an insider risk management policy](/en-us/purview/insider-risk-management-configure#step-6-required-create-an-insider-risk-management-policy). The following scenario and policy examples improve Insider Risk Management risk scoring by ensuring that activity of greater relevance to Australian Government is accentuated in Insider Risk Management scoring.

### Insider Risk Management Scenario 1: Attempted exfiltration

Requirements such as PSPF requirement 77 state that Australian Government organizations need to be careful who they share security classified information with:

| Requirement | Detail |
| --- | --- |
| PSPF Release 2024 - Section 12: Information Sharing - Requirement 77 | An agreement or arrangement, such as a contract or deed, that establishes handling requirements and protections, is in place before security classified information or resources are disclosed or shared with a person or organization outside of government. |

Typically this requirement leads to the configuration of one or more DLP policies that monitor or prevent security classified information from being shared with nonapproved organizations, such as the ones demonstrated in [Preventing email distribution of classified information to unauthorized organizations](pspf-protecting-classified#restricting-email-distribution-of-classified-information-to-unauthorized-organizations).

If a user attempts to exfiltrate security classified information, the action might be blocked or monitored as a single occurrence. Unless security teams are vigilant, there's low likelihood that they are able to determine a pattern of continued attempted exfiltration.

Deploying an Insider Risk Management policy with the *Data leaks* template considers any high severity DLP alerts as triggering events. To apply further customization, an Insider Risk Management policy can be configured to align with a specific DLP policy, so that whenever a user triggers a high severity alerts within the aligning DLP policy, it commences calculation of user risk via policy indicators.

Policies can be configured to prioritize certain content, such as items with a sensitivity label applied. When content is prioritized, risk scores for qualifying activities are increased. For more information on content prioritization, see [Prioritize content in policies](/en-us/purview/insider-risk-management-policies#prioritize-content-in-policies).

The following example Insider Risk Management policy aligns with the previously demonstrated [Example DLP Rule: Block PROTECTED email to nonapproved organizations](pspf-protecting-classified#example-dlp-rule-block-protected-email-to-nonapproved-organizations). It is triggered via an attempt to email a PROTECTED item externally and prioritizes suspicious activity around PROTECTED items. The policy also considers protective markings via sensitive information types (SITs), which are discussed in [Example SIT syntax to detect protective markings](pspf-identifying-info#example-sit-syntax-to-detect-protective-markings).

| Setting | Configuration |
| --- | --- |
| Policy name | Attempted email of Protected items |
| Policy template | Data leaks |
| Scope | All users |
| Prioritize content | Sensitivity labels: - All PROTECTED labels  Sensitive info types: - PROTECTED Regex |
| Activity scoring | Get alerts only for activity that includes priority content |
| Triggering event | User matches a data loss prevention (DLP) policy: - *EXO - Block PROTECTED email to nonapproved organizations* |
| Thresholds for triggering events | Number of activities for files matching priority content: 1 per day for each triggering event |
| Indicators | Office indicators: - Downloading content from OneDrive - Syncing content from OneDrive - Downloading content from SharePoint - Syncing content from SharePoint - Downgrading sensitivity labels applied to files - Removing sensitivity labels from files - Removing sensitivity labels from SharePoint sites - Downloading content from Teams - Sending email with attachments to recipients outside of the organization |
| Detection options | Sequence detection: - Download from Microsoft 365 location then exfiltrate - Downgrade or remove label then exfiltrate - Downgrade or remove label, download then exfiltrate  Cumulative exfiltration detection: - Detect when a user's exfiltration activities exceeds norms |
| Threshold type for indicators | **Sequence detection:** *Download from Microsoft 365 location then exfiltrate:* - 1 to 10 events per day generates low severity alerts - 10 to 20 alerts per day generates medium severity alerts - 20 or more alerts per day generates high severity alerts *Downgrade or remove label then exfiltrate:* - 1 to 10 event per day generates low severity alerts - 10 to 20 alerts per day generates medium severity alerts - 20 or more alerts per day generates high severity alerts **Office indicators** - Available office indicators configured with default thresholds |

### Insider Risk Management Scenario 2: Malicious label downgrade

As discussed under [Reclassification considerations](pspf-label-publishing#reclassification-considerations), Microsoft's *trust but verify* approach to security classification is sometimes deemed to be at odds with PSPF declassification requirements, particularly requirement 58:

| Requirement | Detail |
| --- | --- |
| PSPF Release 2024 - Section 9: Classifications & Caveats - Requirement 58 | The originator remains responsible for controlling the sanitization, reclassification, or declassification of official and security classified information, and approves any changes to the information’s security classification. |

It could be argued that tools that prevent users from reclassifying items offer little value in terms of data security as information within a classified item could potentially be pasted into an item with a lower classification and exfiltrated without detection. A robust set of Data Loss Prevention (DLP) policies that apply protection based on both its [applied classification](pspf-protecting-classified) and [contained sensitive information](pspf-protecting-sensitive) offers a more secure approach. This approach can be further strengthened via Insider Risk Management, which allows us to monitor such events and take action when users are found to be intentially circumventing security controls.

Because PSPF restricts reclassification of information, Australian Government organizations should be vigilant of any activity around label downgrade events. The following Insider Risk Management policy will trigger when a user downgrades the label on a PROTECTED or OFFICIAL: Sensitive item and attempts to send it to an external recipient. Once triggered, it will prioritize can be used in order to monitor for other risk indicators following a label downgrade and exfiltration sequence. Any other risk indicators are then factored into Insider Risk Management user risk scores.

| Setting | Configuration |
| --- | --- |
| Policy name | Downgrade and exfiltration of classified items |
| Policy template | Data leaks |
| Scope | All users |
| Prioritize content | Sensitivity labels: - All PROTECTED labels - All OFFICIAL Sensitive labels Sensitive info types: - PROTECTED Regex -OFFICIAL Sensitive Regex |
| Activity scoring | Get alerts only for activity that includes priority content |
| Triggering event | User performs an exfiltration activity: - Downgrade or remove label then exfiltrate - Downgrade or remove label, download, then exfiltrate |
| Thresholds for triggering events | *Number of activities for files matching priority content:* - 1 per day for each triggering event |
| Indicators | *Office indicators:* - Downloading content from OneDrive - Syncing content from OneDrive - Downloading content from SharePoint - Syncing content from SharePoint - Downgrading sensitivity labels applied to files - Removing sensitivity labels from files - Removing sensitivity labels from SharePoint sites - Downloading content from Teams - Sending email with attachments to recipients outside of the organization |
| Detection options | *Sequence detection:* - Download from Microsoft 365 location then exfiltrate - Downgrade or remove label then exfiltrate - Downgrade or remove label, download then exfiltrate *Cumulative exfiltration detection:* - Detect when a user's exfiltration activities exceeds norms |
| Threshold type for indicators | **Sequence detection:** *Download from Microsoft 365 location then exfiltrate:* - 1 to 10 events per day generates low severity alerts - 10 to 20 alerts per day generates medium severity alerts - 20 or more alerts per day generates high severity alerts *Downgrade or remove label then exfiltrate:* - 1 to 10 event per day generates low severity alerts - 10 to 20 alerts per day generates medium severity alerts - 20 or more alerts per day generates high severity alerts **Office indicators** - Available office indicators configured with default thresholds |

### Insider Risk Management Scenario 3: Exfiltration via USB

ISM requires that removable media is encrypted and that organizations create and maintain policies and procedures regarding the use of removable media. Regardless of this, removable media is a likely vector for data loss and should be monitored and controlled.

EndPoint DLP policies such as those discussed in [prevent copying or printing of security classified items](pspf-protecting-classified#prevent-copying-or-printing-of-security-classified-items) can be useful for preventing security classified or otherwise sensitive items from being copied to USB storage. If a user were to attempt to exfiltrate a security classified item via nonapproved removable media, this can be used as a trigger for an Insider Risk Management policy that monitors their account for other risk signals.

The following Insider Risk Management policy makes use of device specific policy indicators, which require devices to first be onboarded. For more information on this process, see [Enable device indicators and onboard Windows devices](/en-us/purview/insider-risk-management-settings-policy-indicators#step-2-onboard-devices).

| Setting | Configuration |
| --- | --- |
| Policy name | Attempted exfiltration via EndPoint |
| Policy template | Data leaks |
| Scope | All users |
| Prioritize content | Sensitivity labels: - All PROTECTED labels - All OFFICIAL Sensitive labels |
| Activity scoring | Get alerts only for activity that includes priority content |
| Triggering event | *User performs an exfiltration activity:* - Creating or copying files to USB - Using a browser to upload files to the web - Copying sensitive or priority content to the clipboard - Printing files - Creating or transferring files to a network share - File copied to remote desktop session - Renaming files on a device - Creating hidden files on a device |
| Thresholds for triggering events | Apply built-in thresholds |
| Indicators | *Device indicators:* - Creating or copying files to USB - Using a browser to upload files to the web - Copying sensitive or priority content to the clipboard - Printing files - Creating or transferring files to a network share - File copied to remote desktop session - Renaming files on a device - Creating hidden files on a device |
| Detection options | Sequence detection: Select all |
| Threshold type for indicators | Apply thresholds provided by Microsoft |

Note

Insider Risk Management supports many other scenarios that aren't explored in this article, such as integration with HR systems in order to consider pending employee termination dates as a risk signal and integration with building access systems so that after hours access can be considered. For more information on these and other policy templates, see [Learn about insider risk management policy templates](/en-us/purview/insider-risk-management-policy-templates)

## Insider Risk Management Analytics insights

Insider Risk Management includes an optional Insider Risk Management Analytics feature, which when enabled scans the Microsoft 365 audit log for recent activities, analyze the activities and provide configuration recommendations. Recommendations can include both policy recommendations and recommendations around indicator threshold settings, which can help to reduce false positive detections.

Microsoft recommends that Australian Government organizations enable Insider Risk Management analytics as doing so will provide policy validation and offer continuous improvement to deployed configurations.

For more information, see [Enable analytics in insider risk management](/en-us/purview/insider-risk-management-settings-analytics).

## Adaptive Protection

Adaptive Protection is a feature of Microsoft Purview that goes beyond traditional data security mechanisms by dynamically adjusting to risks and proposing tailored security measures. It provides integration between Insider Risk Management with Data Loss Prevention. When a user has, due to suspicious activity, reached a threshold in their Insider Risk Management risk rating, Adaptive Protection allows for additional DLP or conditional access policies to be applied to their account, reducing organizational risk until security teams can investigate.

Note

A key benefit to Adaptive Protection is that it allows for data security controls to be implemented immediately without delays due to security team workload or incidents outside of typical working hours.

When enabled, adaptive protection automatically creates DLP policies utilizing DLP conditions of *Insider risk level for adaptive protection is*. These conditions can be utilized to target DLP policies to users that Insider Risk Management have flagged as risky. The automatically generated DLP policies can be modified or additional policies can be created utilizing the same conditions.

#### Example Adaptive Protection policy protecting security classified items email

The following DLP rule restricts users with an elevated Insider Risk Management risk level from sending of OFFICIAL Sensitive or PROTECTED email externally.

| Conditions | Action |
| --- | --- |
| Content is shared from Microsoft 365, *with people outside of my organization* **AND** Content contains Sensitivity Labels:  - *All OFFICIAL Sensitive labels* - *All PROTECTED labels* **AND** *Insider risk level for adaptive protection is:* **Elevated risk level** | Restrict access or encrypt the content in Microsoft 365 locations: - *Block users from receiving email or accessing* - **Block everyone** |

Important

Introducing adaptive protection policies that block data sharing might have business impact. It is recommended that Insider Risk Management policies are tested and tuned before introducing adaptive protection.

For more information on Adaptive Protection, see [Help dynamically mitigate risks with Adaptive Protection](/en-us/purview/insider-risk-management-adaptive-protection).

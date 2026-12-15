---
source: https://learn.microsoft.com/compliance/anz/pspf-dlp-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "lRSj/gZ3KUJFySDooe2g/W0nKBM="
last_modified: Sat, 05 Dec 2026 08:22:56 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/pspf-dlp-overview
sha256: abf04f5f3f29b21e6da9d6216929473f7133c8c0feeab72fcfb07f89c01bd0c4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data Loss Prevention (DLP) scenarios for the Australian Government - PSPF

This article provides an overview on the use of [Microsoft Purview Data Loss Prevention (DLP)](/en-us/purview/dlp-learn-about-dlp) for the marking and protection of Australian Government information. Its purpose is to help government organizations to increase their security and compliance maturity while adhering with requirements outlined in the [Protective Security Policy Framework (PSPF)](https://protectivesecurity.gov.au) and [Information Security Manual (ISM)](https://www.cyber.gov.au/ism).

## DLP scenarios for Australian Government

Within the context of Australian Government requirements, the Microsoft Purview DLP can be used to:

- To apply required metadata (x-protective-marking x-headers) or subject markings to email (explored in [Marking Strategies](pspf-dlp-marking)).
- To block transmission or prevent inappropriate distribution of security classified information (explored in [Protecting classified information](pspf-protecting-classified)).
- To implement operational controls to prevent loss of information that could result in damage to an individual, organization, or government, including ensuring need-to-know (explored in [Protecting sensitive information](pspf-protecting-sensitive))
- To block transmission of inappropriately labeled email (explored in [Preventing inappropriate classifications](pspf-preventing-classifications)).

## DLP deployment strategy

In this guide, we cover approaches for protecting both security classified and otherwise sensitive information. Approaches protecting *classified items* are largely based on either sensitivity label or an applied marking. Approaches for detecting *sensitive information* are more concerned with enclosed content and use either Sensitive Information Types (SITs) or Trainable Classifiers to determine what an item contains. By deploying policies to cover both approaches (context and content), we can achieve a robust DLP configuration that is superior to approaches that target one method of content identification alone.

Australian Government organizations are complex and the policies included in the following guide sections won't address all required scenarios. Nuances that affect the DLP strategy include:

- Organizational specific legislative instruments.
- Type of [Australian Government Body](https://www.finance.gov.au/government/managing-commonwealth-resources/structure-australian-government-public-sector/types-australian-government-bodies) and associated legislative requirements.
- Other frequently contacted organizations.
- The organization's tenants and maximum level of security for each tenant.
- Non-Australian Public Servant (APS), guest, and contractor requirements.

Organizations should consider the label-based DLP policies discussed in [Protecting classified information](pspf-protecting-classified) and content based DLP policies discussed in [Protecting sensitive information](pspf-protecting-sensitive) as a starting point. These policies should be overlaid with extra policies to provide for any organization specific requirements.

Tip

Well configured DLP policies won't trigger due to Business as Usual (BAU) processes. This should be factored into DLP configuration. If, for example, a particular business unit regularly needs to transmit sensitive information, this should ideally be factored into DLP design to prevent unnessacary *noise*. Such exceptions won't be included in the policy examples provided in this guide. Policies need to be tuned to reduce false positive alerting.

## DLP deployment considerations

The following subjects are relevant to approach across all Microsoft Purview DLP configurations. Government organizations, in particularly data security teams, should discuss and decide on a strategy for each of the following.

### Decisions regarding user feedback for DLP policy violation

Providing that organizations align with the guidance provided in this guide, when a user attempts to send information, there are four reasons why a DLP policy is triggered:

1. The user has the wrong recipient for their email (accidental).
2. The configuration is incorrect, and another domain needs to be added to the exception list.
3. The external organization in question could be appropriate for receiving the information but the business process to establish formal agreements and associated configuration is yet to be completed.
4. The user is attempting to exfiltrate classified or otherwise sensitive information (malicious).

When DLP policies are triggered due to action aligning with one of the first three scenarios, feedback to the user is valuable. Feedback allows the user to correct their mistake, your organization to fix the configuration, or to enact the required business process. If the policy is triggered due to malicious activities, then user feedback alerts the user that their action was noticed. Organizations need to consider the risk versus benefit of user feedback and decide on the best approach for their situation.

### DLP policy tips ahead of violation

If opting to provide user feedback, policy tips are a great way of helping users as they trigger directly in Outlook clients. They alert users to issues before sending an email and triggering a policy violation, potentially avoiding discipline, or an embarrassing situation. Policy tips are configured via the **policy tips** option in *DLP rule configuration*. When applied to email scenarios, the end user experience of this configuration is that they receive a warning tip at the top of the email that they're drafting:

![Example of a policy tip applying to a protected email sent to an unauthorized domain.](../media/pspf-policy-tip-example.png)

When users ignore the policy tip, other DLP policy actions trigger, such as a block action. A range of notification options are also available, including notifications that display in real-time, advising the user that their email was blocked.

The benefit of policy tips to DLP event management workload should also be considered. The number of DLP alerts can be reduced via the use of policy tips. This benefits security teams who then have fewer incidents to manage.

For more information about DLP notifications and policy tips, see [send email notifications and show policy tips for DLP policies](/en-us/microsoft-365/compliance/use-notifications-and-policy-tips).

### DLP event management

Organizations implementing DLP should consider their approach to the management of DLP events, including:

- What tool to use for the management of DLP events?
- What DLP event severities warrant administrator action and what is the desired time to resolution?
- Which team is responsible for the management of DLP events (for example, security, data, or privacy teams)?
- What resourcing is required?

There are four Microsoft solutions available to assist with the monitoring and management of DLP events:

- Microsoft Defender XDR
- DLP alerts dashboard
- Activity explorer
- Microsoft Sentinel

### Microsoft Defender XDR

Microsoft Defender XDR is a comprehensive security solution that provides cross-domain threat protection and response across endpoints, email, identities, cloud apps, and infrastructure. It offers simplified and efficient defense against advanced attacks by providing security teams with a complete view of the threat landscape, enabling more effective investigations and automated remediation. Microsoft Defender XDR is the recommended method for DLP incident management within Microsoft 365.

For more information on DLP incident management with Microsoft Defender XDR, see [investigate data loss prevention alerts with Microsoft Defender XDR](/en-us/defender-xdr/dlp-investigate-alerts-defender?dlp-investigation-experience-in-the-microsoft-365-defender-portal).

### DLP alerts dashboard

The Microsoft Purview alerts dashboard is visible from within the Microsoft Purview portal. While not as detailed as the Defender XDR option, the alerts dashboard provides administrators with visibility of alerts and includes alert management capabilities. The alerts dashboard is typically utilized by organizations that deploy Purview DLP solutions but are lacking Defender XDR licensing.

For more information on the DLP alert management dashboard, see [getting started with DLP alerts dashboard](/en-us/purview/dlp-alerts-dashboard-get-started?tabs=purview).

### Activity explorer

Activity Explorer is a dashboard available from within the Microsoft Purview portal and offers a different view into DLP events. This tool is intended not for the management of DLP events but instead to provide administrators with deeper insights on Purview usage and longitudinal behavior. Activity explorer also provides insight into labeling activity, including label application and removal, and provides many filters that can be used to target specific users or event categories.

For more information on Activity Explorer, see [Activity Explorer](/en-us/purview/data-classification-activity-explorer).

### Microsoft Sentinel

[Microsoft Sentinel](/en-us/azure/sentinel/overview) is a scalable, cloud-native security information and event management (SIEM) and security orchestration, automation, and response (SOAR) solution. Connectors can be configured to import DLP incident information from Microsoft Defender XDR into Microsoft Sentinel. Establishing this connectivity allows for Microsoft Sentinel's more advanced investigation and automation capabilities to be utilized for DLP incident management.

For more information on using Microsoft Sentinel for DLP event management, see [investigate data loss prevention alerts with Microsoft Sentinel](/en-us/defender-xdr/dlp-investigate-alerts-sentinel).

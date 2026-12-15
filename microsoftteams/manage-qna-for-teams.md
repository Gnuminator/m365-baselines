---
source: https://learn.microsoft.com/microsoftteams/manage-qna-for-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5TCR7PcS5XytkuX8tPSgULq72Po="
last_modified: Tue, 08 Dec 2026 05:18:04 GMT
learn_updated_at: 2026-12-07T21:28:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-qna-for-teams
sha256: 5b9fd9dd7d06a0d5b286082a237ece3c6c2da3de86a63495d8335e7447e3f832
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Q&A in Teams meetings and events - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Events

Q&A allows presenters, organizers, and co-organizers to take questions from attendees and answer them in real time. This feature is best suited for large, structured meetings and events–like all hands, and trainings.

In Teams events, organizers and co-organizers can allow presenters to manage the Q&A sessions. They can also turn on moderation to review and approve questions before they appear in the Q&A feed. Moderators can respond or post either as themselves or as **Organizer**, ensuring a unified voice across all moderators. Additionally, organizers and co-organizers can export the event's questions and answers to a CSV file.

As an admin, you can control whether an organizer can use Q&A in their meetings and events.

To learn more about Q&A for your users, see [Q&A in Microsoft Teams meetings](https://support.microsoft.com/office/q-a-in-microsoft-teams-meetings-f3c84c72-57c3-4b6d-aea5-67b11face787).

Note

Q&A is available in GCC and GCC-High.

## Prerequisites

- Verify that access to [Viva Engage’s IPs and URLs](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges) isn't blocked.
    - If you have a GCC environment, verify that your firewall isn't blocking access to GCC services hosted from `https://web.gov.yammer.com` and `https://*.rt.gov.yammer.com`.
- To allow users in your organization to add Q&A to Teams meetings and events, you must confirm that sign-ins for the Office 365 Viva Engage service are enabled in Microsoft Entra ID. Follow these steps to confirm that sign-ins are enabled:
    - Go to the **Microsoft Entra admin center** &gt; **Identity** &gt; **Applications** &gt; **Enterprise Applications** &gt; **Viva Engage** &gt; **Properties**.
    - For the **Enabled for users to sign-in?** option, select **Yes** if necessary.

When you enable Q&A, organizers can turn on Q&A in their Meeting options when creating or updating meetings and events. Through Teams and Outlook meeting options, organizers can also remove Q&A from meetings where it was previously added to prevent attendees from using the feature.

## Manage Q&A

### Teams admin center

Follow these steps to control which organizers can use Q&A in their meetings and events:

1. In the left navigation of the Teams admin center, go to **Meetings** &gt; **Meeting policies**.
2. Select an existing policy or create a new one.
3. Under **Meeting Engagement**, turn on or turn off **Q&A**.
4. Select **Save**.
5. Assign the policy to specific groups, users, or subscriptions that you want to allow or prevent from setting up Q&A.

### PowerShell

To manage whether organizers can use Q&A in their meetings and events, use the **`-QnAEngagementMode`** parameter within the PowerShell [**CsTeamsMeetingPolicy**](/en-us/powershell/module/teams/set-csteamsmeetingpolicy) cmdlet.

To allow organizers with this policy to use Q&A in meetings and events they create, use the following script:

```PowerShell
Set-CsTeamsMeetingPolicy -Identity Global -QnAEngagementMode Enabled
```

To prevent organizers with this policy from using Q&A in meetings and events they create, use the following script:

```PowerShell
Set-CsTeamsMeetingPolicy -Identity Global -QnAEngagementMode Disabled
```

## Available languages for Viva Engage vs Teams

Q&A defaults to the user’s language for Teams. When there’s a difference in the languages available for Teams versus Viva Engage, the following language defaults occur:

- **Nearest Primary Language**- Viva Engage defaults to the nearest primary language, if available. For example, Viva Engage doesn’t have a French Canadian (fr-CA) version, so it displays content in French (fr-FR) instead.
- **Unsupported Language**- If Viva engage doesn't support the language at all, Viva Engage defaults to US English (en-US).

## eDiscovery

eDiscovery for Q&A works the same as eDiscovery for any other Viva Engage content.

- If you use Q&A in your organization's Teams application, this content is available in eDiscovery regardless of the configuration of your Viva Engage network.
- When you perform eDiscovery, you can determine whether messages were generated in Viva Engage or through Q&A in Teams. In the File Metadata section, you can find that information in the Item Class field.
- If your organization uses the Q&A, powered by Viva Engage, the content Q&A generates is considered Viva Engage content and is discoverable. For more information about eDiscovery in Microsoft 365 apps, see [eDiscovery solutions in Microsoft 365.](/en-us/microsoft-365/compliance/ediscovery)
- If the meeting organizer enables anonymous posting, the questions attendees post are ingested into the organizer’s mailbox for eDiscovery.
- When external participants from a different organization (users from an external organization using external access), or guests join a Teams meeting hosted in your organization, any questions they post into Q&A are ingested within your organization.

## Data storage

Q&A messages created as part of the meeting are stored as Viva Engage messages. These messages are stored in Viva Engage and ingested for eDiscovery. Files are always stored in SharePoint, which handles all the data rest policies and locations.

The following guidance explains how messaging data is stored:

- Q&A content is searchable via eDiscovery at the user level.
- Teams Q&A data for GCC and GCC-H customers is stored in Microsoft's GCC and GCC-H data centers.
- If your Viva Engage network location and your Teams and Microsoft 365 Tenant location is in North America, your Teams Q&A message data is stored North America by default. If your Teams and Microsoft 365 Tenant is located in the EU, your Teams Q&A message data is stored in the EU by default regardless of your Engage network location.
- For customers without an existing Viva Engage network, the Q&A Viva Engage network is created in the United States or EU region to match the customer's base Teams and Microsoft 365 tenant.
- **Regional data storage**: Teams Q&A stores message data only in the core Microsoft 365 regions listed in the [Microsoft Product Terms](https://www.microsoft.com/licensing/terms/product/PrivacyandSecurityTerms/all). (See Teams Terms of Service). These regions are: Australia, Brazil, Canada, the European Union, France, Germany, India, Japan, Norway, Qatar, South Africa, South Korea, Sweden, Switzerland, the United Kingdom, the United Arab Emirates, and the United States. Refer to the Microsoft Product Terms for the authoritative list. If your Teams tenant was moved to one of these core regions as part of a GoLocal migration, then your Teams Q&A message content is stored in the same region as your Teams tenant.
- **Note that** Teams Q&A isn't currently included in the ADR SKU and doesn't support any additional regions for Teams beyond those called out in the [Microsoft Product Terms](https://www.microsoft.com/licensing/terms/product/PrivacyandSecurityTerms/all).
- Similar to OneNote tabs, removing the Q&A from a meeting doesn't delete the meeting data. Removing Q&A from the meeting only removes access to the data from the meeting. If your users add the Q&A tab back, they can see the meeting conversations again.

For details on the Advanced Data Residency (ADR) add-on license, see [Advanced Data Residency in Microsoft 365](/en-us/microsoft-365/enterprise/advanced-data-residency).

## Where Q&A content is stored

Where Q&A content is stored, and which policies govern it, depends on whether Q&A is used in a Teams meeting or event (Teams Q&A) or in a Viva Engage event.

| Content | Teams Q&A | Viva Engage events |
| --- | --- | --- |
| **Questions, answers, and comments** | Stored in the Microsoft 365 substrate. They aren't stored as Viva Engage message files in SharePoint. | Stored as messages in Viva Engage storage. |
| **Files attached to posts** | SharePoint | SharePoint |
| **eDiscovery and compliance** | Ingested for eDiscovery. | Ingested for eDiscovery and retained through Exchange-based compliance copies by using Microsoft Purview. |

### Anonymous questions and comments

Anonymous posting is a Q&A setting that the organizer or moderator controls. Admins can't control it through policy. An anonymous question or comment isn't associated with the attendee who posted it, and your organization can't trace it back to them. eDiscovery keeps the content, but it doesn't recover the author's identity.

### Information barriers

- **Teams Q&A** doesn't support information barriers (IB).
- **Viva Engage events** support IB in an informational way only: users are told that the post they're creating will be visible to others. IB policies aren't enforced on Q&A content.

### Moderation

Moderation is a Q&A setting that the organizer or moderator controls. Admins can't control it through policy. Organizers can turn on moderation in Q&A settings so that questions and discussions are reviewed before they're published.

- Moderation applies to questions and discussions from all attendees.
- Replies to published questions aren't moderated.
- Organizers can turn off comments on posts in Q&A settings.

### External participants and guests

Questions and comments from external participants or guests are ingested and stored in the organizer's tenant, because these users are guest users in that tenant.

| Scenario | Teams Q&A | Viva Engage events |
| --- | --- | --- |
| **External participants and guests** | Can take part in Q&A. | Not supported. |
| **External presenters** | Can take part in Q&A. | Can be invited, but can't moderate Q&A. |

### Retention policies

Your organization's admins set the retention policies that apply to Q&A content.

| Q&A type | Retention policy that applies |
| --- | --- |
| **Teams Q&A** | The organizer's retention policy |
| **Viva Engage events based on a storyline** | The organizer's retention policy |
| **Viva Engage events based on a community** | The community's retention policy |

## Data subject requests and Q&A

When you complete a data subject request through the Microsoft 365 Admin Center, it automatically removes users’ contact information from all their content in the Q&A.

For more information on data subject requests, see [Azure Data Subject Requests for the GDPR and CCPA](/en-us/compliance/regulatory/gdpr-dsr-Azure).

For more information about GDPR, see the [GDPR section of the Microsoft Trust Center](https://www.microsoft.com/trust-center/privacy/gdpr-overview) and the [GDPR section of the Service Trust portal](https://servicetrust.microsoft.com/ViewPage/GDPRGetStarted).

## Data lifecycle for Q&A in Teams

The lifecycle of data generated by Q&A in Teams depends on your Viva Engage Data Retention settings in the Microsoft Purview portal. If you hard delete all users in the meeting who receive a copy of the Q&A messages in their substrate shard via Microsoft Entra ID, Viva Engage deletes its copy of the Q&A content for that meeting within 30 days of user deletion.

## Retention and deletion

Retention of content follows the retention policies set for Viva Engage – whether or not you have different policies set for Viva Engage and Teams.

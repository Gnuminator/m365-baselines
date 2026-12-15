---
source: https://learn.microsoft.com/microsoftteams/end-user-reported-security-signal
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gOomp2isc4HHOqodZ2rqmS0za4g="
last_modified: Fri, 04 Dec 2026 08:58:50 GMT
learn_updated_at: 2026-07-31T03:42:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/end-user-reported-security-signal
sha256: 52c3ae127449c78ec2a49f7d3602f76b7801c02bcc8fb9ee1c083d43d83df22f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# User reported security submissions report in Microsoft Teams - Microsoft Teams

## Overview

The User reported security submissions report in the Microsoft Teams admin center helps you review security-related reports submitted by users in your organization. You can export these reports to a CSV file for further analysis.

These user-submitted reports help you identify suspicious activity and strengthen your organization’s security posture by using feedback collected directly from Teams experiences. You can view and export reports for:

- **Calling**: Calls that users [reported for a security concern](end-user-reporting-teams-calling).
- **Chats and channels**: Chat and channel messages that users [reported for a security concern](end-user-reporting-security).
- **User**: External users that users [reported for a security concern](end-user-reporting-security).

## Prerequisites

- Reported interactions appear in the User reported security submissions reports only after users submit reports.
- Users can submit reports only when the required reporting settings are enabled in the Teams admin center.

    - For calls, the **Report a call** setting must be turned on in the user's calling policy.
    - For chat and channel messages and external users, the **Report a security concern** setting must be turned on in the user's messaging policy.

## View the User reported security submissions report

To view the User reported security submissions report:

1. In the left navigation of the Teams admin center, go to **Analytics & reports** &gt; **Protection reports**.
2. On the **View reports** tab, under **Report**, select **User reported security submissions**.
3. Under **Report category**, choose one of the following categories:

    - **Calling**
    - **Chats and channels**
    - **User**
4. Under **Date range**, select a predefined time range. For example, **Last 24 hours**, **Last 7 days**, or **Last 30 days**.
5. Select **Run report**.

    [![Screenshot of the user reported security submissions report for reporting users in the Teams admin center.](media/user-reported-security-submissions-report.png)](media/user-reported-security-submissions-report.png#lightbox)

## Interpret the User reported security submissions report

Use the information in the following tables to interpret the data in the Calling, Chats and channels, and User reports.

### Calling

| Item | Description |
| --- | --- |
| Date and time | Date and time when the report was submitted. |
| Reporter name | Name of the user who submitted the report, with a link to their user detail page. |
| Caller name | Number of the caller whose call is being reported. Could be an empty value. |
| Caller phone number | Phone number of the call that's being reported. |
| Call start time | Time stamp when the call began. |
| Submission ID^1^ | Unique identifier of the submission. |
| Call ID^1^ | Unique identifier of the reported call. |
| Call duration^1^ | Length of the call that's reported. |
| Participant list^1^ | List of participants in the call. |
| Caller ID^1^ | Microsoft Resource Identifier (MRI) of the caller. Admins can use this identifier when blocking the caller on the External Access page of the Teams admin center. |
| Caller tenant ID^1^ | Unique identifier of the tenant of the caller that's reported. |
| Caller domain name^1^ | Domain name of the tenant where the call is reported. |
| Reporter phone number^1^ | Phone number of the user who submitted the report. |
| Reporter user ID^1^ | User ID of the user who submitted the report. |
| Reporter display name^1^ | Display name of the user who submitted the report. |
| Reporter tenant ID^1^ | Unique identifier of the tenant where the reporter user belongs to. |
| Reporter comments^1^ | Optional comments that the reporter user sent along with the report, if any. |

^1^Available only in the exported CSV file.

### Chats and channels

| Item | Description |
| --- | --- |
| Date and time | Date and time when the report was submitted. |
| Reporter name | Name of the user who submitted the report, with a link to their user detail page. |
| Sent from | Sender of the reported message, including their display name and email address, if available. If the sender uses a consumer account, their email address might not be available depending on their privacy setting. |
| Message sent date | Date and time when the reported message was sent. |
| Submission ID^1^ | Unique identifier of the submission. |
| Reported message^1^ | Unique identifier of the reported message. |
| Conversation ID^1^ | Unique identifier of the conversation thread that contains the reported message. |
| Conversation name^1^ | Name of the conversation thread that contains the reported message, if any. |
| Message last edited^1^ | Date and time when the reported message was last edited. |
| Participant list^1^ | List of participants in the conversation, including their display name, email address, and Microsoft Resource Identifier (MRI). Maximum 20 entries: up to 10 entries from the reporter's tenant and up to 10 entries from non-reporter tenants. |
| Participant count^1^ | Count of the participants in the conversation. |
| Sender user ID^1^ | Microsoft Resource Identifier (MRI) of the sender. Admins can use this identifier when blocking the sender on the External Access page of the Teams admin center. |
| Sender tenant ID^1^ | Unique identifier of the tenant where the sender belongs to. This field might be blank if the sender uses a consumer account. |
| Sender domain name^1^ | Domain of the sender. This field might be blank if the sender uses a consumer account, depending on their privacy setting. |
| Is external^1^ | Whether the sender is an external user. |
| Reporter user ID^1^ | User ID of the user who submitted the report. |
| Reporter display name^1^ | Display name of the user who submitted the report. |
| Reporter email address^1^ | Email address of the user who submitted the report. |
| Reporter tenant ID^1^ | Unique identifier of the tenant where the reporter user belongs to. |
| Reporter comments^1^ | Optional comments that the reporter user sent along with the report, if any. |

^1^Available only in the exported CSV file.

### User

| Item | Description |
| --- | --- |
| Date and time | Date and time when the report was submitted. |
| Reporter name | Name of the user who submitted the report, with a link to their user detail page. |
| Reported user name | Reported user's display name and email address, if available. If the reported user uses a consumer account, their email address might not be available depending on their privacy setting. |
| First contact date and time | If the user was reported from a 1:1 chat invitation, this field shows the date and time when the first invitation message was sent. This field might be blank if the report was submitted from a group chat invitation or a user's profile card. |
| Submission ID^1^ | Unique identifier of the submission. |
| Conversation ID^1^ | Unique identifier of the conversation thread where the user was reported from. This field might be blank if the user was reported from their profile card and not from a conversation. |
| Conversation name^1^ | Name of the conversation thread where the user was reported from, if any. |
| Reported user ID^1^ | Microsoft Resource Identifier (MRI) of the reported user. Admins can use this identifier when blocking the user on the External Access page of the Teams admin center. |
| Reported user tenant ID^1^ | Unique identifier of the tenant where the reported user belongs to. This field might be blank if the reported user uses a consumer account. |
| Reported user domain name^1^ | Domain of the reported user. This field might be blank if the reported user uses a consumer account, depending on their privacy setting. |
| Reporter user ID^1^ | User ID of the user who submitted the report. |
| Reporter display name^1^ | Display name of the user who submitted the report. |
| Reporter email address^1^ | Email address of the user who submitted the report. |
| Reporter tenant ID^1^ | Unique identifier of the tenant where the reporter user belongs to. |
| Reporter comments^1^ | Optional comments that the reporter user sent along with the report, if any. |
| Report submitted from^1^ | Location where the user was reported from. Possible values include "A/B screen", which refers to the Accept/Block screen for 1:1 and group chat invitations, and "Profile card", which refers to the reported user's profile card. A profile card can be opened by hovering over a user's profile picture anywhere in Teams and isn't necessarily associated with a chat conversation. |

^1^Available only in the exported CSV file.

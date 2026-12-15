---
source: https://learn.microsoft.com/microsoftteams/detect-sensitive-content
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UyUH0wPDqkYiR5Tj+qE2/ky6QHk="
last_modified: Fri, 04 Dec 2026 03:14:45 GMT
learn_updated_at: 2026-08-28T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/detect-sensitive-content
sha256: 1168699992517228ab5f91362e01a2c96bce39333490d76606b9de2c0b355979
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage whether meetings in your organization can detect sensitive content during screen sharing - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png) Meetings ![Image of a x for no](/en-us/office/media/icons/cancel-teams.png) Events

![Information icon.](media/info.png)**Some features described in this article require [Teams Premium](/en-us/MicrosoftTeams/enhanced-teams-experience).**

## Overview

As an admin, you can manage whether meetings in your organization can detect sensitive content during screen sharing. When you turn on the **Detect sensitive content during screen sharing** policy setting for organizers with a Teams Premium license, sensitive information like credit card and account numbers in shared screen content is identified during their meetings. When sensitive content is detected, both the presenter and the meeting organizer receive notifications to stop sharing and the presenter sees a **Stop sharing** button. This added layer of protection helps safeguard sensitive data and minimizes accidental disclosure. Organizers with a Teams Premium license can use their **Meeting options** to choose which meetings have this feature.

Important

When sensitive content is detected during a meeting, the data remains within the compliant boundary. No visual data from detected shared content is stored.

We currently support the following sensitive content categories in English:

- Credit Card Numbers
- U.S. Bank Account Numbers
- ABA Routing Numbers
- EU Debit Card Numbers
- EU Password Numbers
- EU Driver’s License Numbers
- EU Social Security Numbers
- EU National Identification Numbers
- U.S. Social Security Numbers
- U.S./U.K. Passport Numbers
- U.S. Individual Taxpayer Identification Numbers
- EU Tax Social Security Numbers

This feature is supported on Teams desktop, web, mobile, and video-based screen sharing (VBSS).

The following table shows where sensitive content detection is configured:

| Setting | Admin policy | Sensitivity label | Template | Meeting organizer |
| --- | --- | --- | --- | --- |
| Detect sensitive content during screen sharing | Yes | Yes | Yes | Yes |

To learn more about meeting templates, see [IT admins - Create a custom meeting template in Microsoft Teams](create-custom-meeting-template). To learn more about sensitivity labels, see [Use sensitivity labels to protect calendar items, Teams meetings, and chat](/en-us/purview/sensitivity-labels-meetings).

Note

End-to-end encryption isn't available in meetings where sensitive content detection is turned on.

To learn more about how your users use this feature, see [Sensitive content detection in Microsoft Teams meetings](https://support.microsoft.com/office/sensitive-content-detection-in-microsoft-teams-meetings-11f235f9-a170-4490-8bcb-703019d20a63).

## Manage whether meetings can detect sensitive content in the Teams admin center

To manage whether meetings in your organization can detect sensitive content in the Teams admin center, use the following steps:

1. Open the Teams admin center.
2. Expand **Meetings** from the navigation pane.
3. Either select an existing policy or create a new one.
4. Within your chosen policy, navigate to the **Content Protection** section.
5. Toggle the **Detect sensitive content during screen sharing** setting **On** (default) or **Off**.
6. Select **Save**.

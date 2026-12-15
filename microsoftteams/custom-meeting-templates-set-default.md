---
source: https://learn.microsoft.com/microsoftteams/custom-meeting-templates-set-default
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "40uV5dax8rkNceYwPs6t5rlfKzQ="
last_modified: Fri, 04 Dec 2026 08:58:37 GMT
learn_updated_at: 2026-10-30T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/custom-meeting-templates-set-default
sha256: ca7358784fe0521c7d37f97be931c25aa322b56a6fc93457f7c2f0ad7a78be86
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set a custom meeting template as the default in Microsoft Teams - Microsoft Teams

![Information icon.](media/info.png)**Some features described in this article require [Teams Premium](/en-us/MicrosoftTeams/enhanced-teams-experience).**

## Overview

As an admin, you can set a custom meeting template as the default to automatically apply your organization's preferred meeting settings when users schedule Teams meetings through the Teams calendar or Outlook. Default meeting templates help you consistently apply meeting settings, including meeting protection settings for security and compliance, and reduce the need for organizers to manually configure meeting options.

Organizers must have a Teams Premium license to use default meeting templates.

After you [create a custom meeting template](create-custom-meeting-template), you can set it as the default in a Teams meeting template policy. When users who are assigned the policy schedule new meetings, the default template is automatically applied, retaining the custom template's default values and any locked or hidden meeting options.

Note

Only custom meeting templates can be set as the default. Predefined meeting templates included in Teams can't be set as the default.

## Set the default meeting template

1. In the left navigation of the Teams admin center, go to **Meetings** &gt; **Meeting template policies**.
2. Select an existing policy or create a new one.
3. In the list of templates, choose the custom template you want to set as the default, and then select **Set as default**.

    [![Screenshot of the **Set as default** option to set a custom meeting template as the default in a meeting template policy.](media/custom-meeting-templates-set-as-default-small.png)](media/custom-meeting-templates-set-as-default.png#lightbox)
4. In the dialog, select **Set as default** to confirm.

    After you set the template as the default, a **Default** tag appears next to the template in the list.

    [![Screenshot of a custom template set as the default, showing the **Default** tag.](media/custom-meeting-templates-default-tag-small.png)](media/custom-meeting-templates-default-tag.png#lightbox)

## User experience

Here's an overview of the user experience when you set a default meeting template.

### Organizer experience

When an organizer schedules a new meeting in the Teams calendar or Outlook, the default meeting template is automatically applied. Organizers:

- Can change meeting options that have a default value but aren't locked.
- Can't change meeting options that are locked.
- Can't see meeting options that are hidden.

### Attendee experience

Any meeting settings enforced through the default meeting template apply to attendees.

## Remove a template as the default

1. In the left navigation of the Teams admin center, go to **Meetings** &gt; **Meeting template policies**.
2. Select the policy you want to configure.
3. In the list of templates, select the template that's set as the default, and then select **Remove as default**.

    After you remove the template as the default, it's no longer automatically applied to new meetings.

## Platform support

Default meeting templates are supported in the Teams calendar and Outlook on Teams desktop (Windows and Mac) and web. Both new Outlook and classic Outlook are supported.

## Known issue

Users might encounter errors in certain meeting scenarios when using a default meeting template if the **Copilot** setting in the Teams meeting policy is set to **On with saved transcript required**. This issue is related to the Copilot meeting policy and not the default meeting template. Until the issue is resolved, we recommend using a different Copilot setting.

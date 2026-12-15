---
source: https://learn.microsoft.com/microsoftteams/meeting-surveys-anonymous-participants
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "kEkFDf+89OxND+WMNZN09FrRpXQ="
last_modified: Fri, 04 Dec 2026 08:59:12 GMT
learn_updated_at: 2026-07-09T19:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/meeting-surveys-anonymous-participants
sha256: fe8592b51724eaf0268528e1c732fcc96a6007c726434bfe76960d7be0145b48
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage feedback surveys for anonymous participants in Teams meetings - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Events

## Overview

[Anonymous participants](anonymous-users-in-meetings) who join Teams meetings (including virtual appointments) and events hosted by your organization can rate their meeting experience and send us feedback about the rating they give through surveys. We’re continually improving the Teams meeting and event experience and we use this feedback to help make it better.

By default, this feature is turned on for your organization and anonymous participants receive surveys. When a meeting or event ends, anonymous participants see a prompt on the screen that gives them the option to provide feedback. When they choose **Give feedback**, the survey is displayed for them to complete and send to Microsoft.

Here’s an example of a survey that anonymous meeting participants might receive.

![Screenshot of a survey that anonymous meeting participants receive to provide feedback about their Teams meeting experience.](media/meeting-surveys-anonymous-participants.png)

## Set whether anonymous meeting participants receive surveys

As an admin, you can control whether anonymous participants receive surveys to provide feedback about their meeting experience.

You turn off or turn on this feature for your organization through a policy that you set by using the [Set-CsTeamsMeetingConfiguration](/en-us/powershell/module/teams/set-csteamsmeetingconfiguration) PowerShell cmdlet.

- To allow anonymous meeting participants to receive surveys, set the `FeedbackSurveyForAnonymousUsers` parameter to `Enabled`. This is the default value.
- If you don’t want anonymous meeting participants to receive surveys, set the `FeedbackSurveyForAnonymousUsers` parameter to `Disabled`.

    Important

    To turn off this feature, the value must be set to `Disabled`. Setting the value to `$disabled` won't work.

For example, to turn off feedback surveys for anonymous participants in Teams meetings (including virtual appointments) and events, run the following command:

```PowerShell
Set-CsTeamsMeetingConfiguration -FeedbackSurveyForAnonymousUsers Disabled
```

Note

You can access and get insights into feedback collected from Net Promoter Score (NPS) survey responses in the Microsoft 365 admin center. To learn more, see [Microsoft product NPS feedback and insights for your organization](/en-us/microsoft-365/admin/manage/manage-feedback-product-insights).

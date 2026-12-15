---
source: https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-meeting
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "7s15fPb9phF4PtPYmxy9p0/zLsk="
last_modified: Fri, 04 Dec 2026 08:58:51 GMT
learn_updated_at: 2026-09-22T08:42:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/end-user-reporting-teams-meeting
sha256: ed84089b15014b69e1312f2ea3d645971a558b484762bf4ba99ffb3953282b05
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Report suspicious Teams Meetings - Microsoft Teams

In organizations with Microsoft Defender for Office 365 or Microsoft Defender XDR, users can report suspicious meetings or meeting participants in Microsoft Teams. These reports give security administrators visibility into meetings and participants that users believe might represent a security concern.

Users can report:

- A **meeting** as a security concern.
- A **meeting participant** as a security concern.
- A meeting participant that was identified as suspicious but is **not a security concern**.

## User experience in Teams - Report a security concern

Users who encounter suspicious activity during a Teams meeting can report the meeting or an individual participant.

### Report during a meeting

1. In the meeting, select **More (...)**.
2. Select **Report a security concern**.
3. If reporting a participant, select the participant you want to report in the dialog.
4. In the reporting dialog, provide more information about the security concern.
5. Review the information and select **Report**.

The report is submitted for security investigation.

### Report an individual participant from the participant tile

You can report a specific participant directly from the participant tile in the meeting gallery.

1. In the meeting gallery, locate the participant you want to report.
2. On the participant tile, select **...**.
3. Select **Report**.
4. In the reporting dialog, optionally provide more information about the security concern.
5. Select **Report** to submit the report.

### Report an individual participant from the roster pane

You can also report a specific participant from the meeting roster.

1. Open the **People** or participant roster pane in the meeting.
2. Locate the participant you want to report.
3. Select **...** next to the participant's name.
4. Select **Report**.
5. In the reporting dialog, optionally provide more information about the security concern.
6. Select **Report** to submit the report.

Both entry points open the participant reporting flow for the selected participant.

## Report a security concern after a meeting

Users can report a security concern after the meeting ends.

1. Open the relevant meeting from the Teams post-meeting experience.
2. Select **Report a security concern**.
3. If applicable, select the participant associated with the concern.
4. Provide more information.
5. Select **Report**.

This process gives users an opportunity to report suspicious behavior even if they didn't report it while the meeting was in progress.

## User reporting settings for Teams meetings

Administrators control user reporting for Teams meetings through administrative settings. The configuration determines whether users in the organization can report security concerns related to Teams meetings.

- **In the Teams admin center**: The setting controls whether users can report a meeting or an individual meeting participant from Microsoft Teams. When you turn off this setting, users can't submit security concern reports from Teams meetings.
- **In the Teams admin center**: The setting controls whether users can report a meeting or an individual meeting participant from Microsoft Teams. When this setting is turned off, users can't submit security concern reports from Teams meetings.
- **In the Microsoft Defender portal**: Administrators can control whether supported user-submitted reports are shared with Microsoft for analysis. This setting is separate from the setting that controls whether the reporting experience is available to users in Teams.

## View user-reported meeting security concerns

Security administrators can review security concerns submitted by Teams users through the applicable user-submission and protection reporting experiences. Reports can provide investigation context about the reported meeting or participant so that administrators can assess the security concern and take appropriate action.

Reports can provide investigation context about the reported meeting or participant so that administrators can assess the security concern and take appropriate action.

## Turn off or turn on user reporting for meetings in the Teams admin center

1. Sign in to the [Teams admin center](https://admin.teams.microsoft.com).
2. In the left navigation, open the policy or settings page that controls reporting for Teams meetings.
3. Select the **Allow users to report meetings** policy.
4. Turn off or turn on the policy.
5. Select **Save** to apply the changes.

## User experience: Report as not a security concern

Users can also provide feedback when Teams identifies a meeting or participant as suspicious but the user believes it isn't a security concern.

To provide feedback:

1. Open the relevant meeting or participant experience.
2. Select **Report as not a security concern**.
3. Provide more information explaining why the meeting or participant isn't a security concern.
4. Select **Report**.

This feedback helps distinguish legitimate meeting activity from activity that might require further security investigation.

---
source: https://learn.microsoft.com/microsoftteams/end-user-reporting-teams-calling
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "rb3E3tKNbIBOhscvuS2LN6Ueu7M="
last_modified: Fri, 04 Dec 2026 08:58:50 GMT
learn_updated_at: 2026-07-31T20:49:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/end-user-reporting-teams-calling
sha256: 356b2c5f7edc4fcd77fabe570a040c008d10ba674b04cd673d0f6336e598b3e5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Report suspicious Teams Calls - Microsoft Teams

In organizations with Microsoft Defender for Office 365 Plan 2 or Microsoft Defender XDR, admins can decide whether users can report malicious or suspicious calls in Microsoft Teams. Security admins can also get visibility into the Teams calls that users are reporting.

Users can report calls in Teams for security concern and calls that are not a security concern.

## User experience in Teams – Report Security Concern

Users who see a concerning call in Teams can report it as a security risk. To report a call:

1. Go to call history or post call experience in Teams and select **… &gt; Report call**.
2. **Security concern.** is already selected as the reason. Enter additional explanation as required.
3. Review the selections and select **Report**.

Users can report suspected scam calls directly from the call details screen.

## User reporting settings for Teams Calling – Security Concern

'Report call' reporting of calls in Teams is made of two separate settings:

- **In the Teams admin center**: 'On' by default and controls whether users are able to report calls from Teams. When this setting is turned off, users can't report calls within Teams, so the corresponding setting in the Microsoft Defender portal is irrelevant.
- **In the Microsoft Defender portal**: 'On' by default for new tenants. Existing tenants need to enable it. If user reporting of calls is turned on in the Teams admin center, it also needs to be turned on in the Defender portal for user reported calls to show up correctly.

## Turn off or turn on user reporting for calling in Teams admin center

1. Sign in to the Teams Admin Center at [https://admin.teams.microsoft.com](https://admin.teams.microsoft.com/).
2. In the left navigation of the Teams Admin Center, go to **Voice &gt; Calling policies**.
3. Select a policy.
4. Turn on the setting: **Report call**.
5. Select **Save** to apply the changes.

## User experience in Teams – Report Not a Security Concern

Users can report calls in Teams that are incorrectly flagged as a security risk.

To report a call as not a security concern:

1. In the Teams call history, locate the call that incorrectly flagged as "Scam Suspected".
2. Hover over the call without selecting it.
3. Select **...** &gt; **Report as not a security concern**.
4. In the report dialog that opens, provide an explanation.
5. Select **Report** to submit your feedback.

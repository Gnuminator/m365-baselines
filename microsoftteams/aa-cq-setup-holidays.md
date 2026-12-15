---
source: https://learn.microsoft.com/microsoftteams/aa-cq-setup-holidays
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "OXg0Gpxy+ECVoNGclBkHeFNVLsE="
last_modified: Tue, 08 Dec 2026 20:11:46 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-setup-holidays
sha256: a5942987a9c58d354cf57d1a561a96ded33d3ef40e2dba993ec3cca300755140
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Setup - Holidays - Microsoft Teams

Important

**Teams Phone Agent is now generally available.**

Submit a brief [Teams Phone & Voice AI Interest](https://go.microsoft.com/fwlink/?LinkId=2375305) intake form to indicate your interest in exploring Teams Phone Agent & Voice AI capabilities for your business.

**We want your feedback**

Help us improve Teams Phone Agent. [Share your feedback](https://go.microsoft.com/fwlink/?LinkId=2375134) on our planning and setup documentation, the Teams admin center experience, Teams Phone Agent features, or tell us about features and improvements you'd like to see.

This article is for IT pros and Teams administrators who want to create holiday schedules and routing for use with Teams Phone Agent and Auto Attendant.

## Planning and licensing review

### Planning

- [Holidays](aa-cq-plan-holidays)

### Licensing

- [Auto Attendant and Call Queue](aa-cq-reference-prerequisites-licensing#base-licensing)

## Known issues

None.

## Steps to create Holidays

1. In the [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851), expand **Voice**, select **Holidays**, and then select **Add**.
2. Select **New holiday**.
3. Enter a name for the holiday.
4. Select **Add new date**.
5. Under **Start time**, select the calendar icon and choose the date when you'd like the holiday to begin.
6. Use the dropdown list to select a start time for the holiday.
7. Under **End time**, select the calendar icon and choose the date when you'd like the holiday to end.
8. Use the dropdown list to select an end time for the holiday. The **End time** must be after the **Start time**.

    Note

    If the holiday is for one full day (that is, a 24-hour period), the **End time** should be set to the next day and the time to 12:00 AM. For example, if your organization is closed on January 1 for New Year's Day, set the **Start time** to January 1 at 12:00 AM and the **End time** to January 2 at 12:00 AM.
9. Optionally, add more dates for recurring holidays. Up to 50 separate date ranges can be added to a single holiday.
10. Select **Save**.

[![Screenshot showing configured holidays.](media/aa-cq/aa-cq-setup-holidays.png)](media/aa-cq/aa-cq-setup-holidays.png#lightbox)

## Change a holiday

To change a holiday:

1. In the [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851), expand **Voice**, and then select **Holidays**.
2. Select the holiday from the list.
3. Under **Start time**, select the calendar icon and choose the date when you'd like the holiday to begin.
4. Use the dropdown list to select a start time for the holiday.
5. Under **End time**, select the calendar icon and choose the date when you'd like the holiday to end.
6. Use the dropdown list to select an end time for the holiday. The **End time** must be after the **Start time**.
7. Select **Save**.

## Related Teams Phone Agent and Auto Attendant setup and configuration articles

- [Teams Phone Agent](aa-cq-setup-teams-phone-agent)
- [Auto Attendant](aa-cq-setup-auto-attendant)

## PowerShell

For instructions on setting up Holidays using PowerShell, see:

- [Teams Phone Agent with PowerShell](aa-cq-setup-teams-phone-agent-cmdlets)
- [Auto Attendant with PowerShell](aa-cq-setup-auto-attendant-cmdlets)

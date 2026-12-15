---
source: https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-live-event-usage-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "H5/V1IpDojuPjaPUzsC7juwlGMg="
last_modified: Fri, 04 Dec 2026 08:59:51 GMT
learn_updated_at: 2026-02-04T04:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-analytics-and-reports/teams-live-event-usage-report
sha256: 329b7da32f0772b0baac6f4b1736ce320858ea724f47b62d54672935d8652461
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Teams live event usage report - Microsoft Teams

Important

Teams live events retired on June 30, 2026. Events scheduled before June 30, 2026 are supported through February 28, 2027. [Learn more about Teams live events retirement](https://go.microsoft.com/fwlink/?linkid=2347480).

We recommend transitioning to the unified Teams events experience, which provides a centralized way to set up and manage digital and hybrid events at scale. Organizers can use templates to schedule town halls and create events from scratch to tailor the experience. To learn more, see [Plan for Teams events](/en-us/microsoftteams/plan-events).

The Teams live event usage report in the Microsoft Teams admin center shows you the activity overview for live events held in your organization. As an admin, you can view usage information, including event status, start time, views, and production type for each event. You can gain insight into usage trends and see who in your organization schedules, presents, and produces live events.

## View the live event usage report

1. In the left navigation of the Microsoft Teams admin center, select **Analytics & reports** &gt; **Usage reports**. On the **View reports** tab, under **Report**, select **Teams live event usage**.
2. Under **Date range**, select a predefined range or set a custom range. You can set a range to show data up to a year, six months before and after the current date.
3. (Optional) Under **Organizer**, you can choose to show only live events organized by a specific user.
4. Select **Run report**.

## Interpret the report

[![Screenshot of the Teams live event usage report in the Teams admin center with callouts.](../media/teams-live-event-usage-report-with-callouts.png)](../media/teams-live-event-usage-report-with-callouts.png#lightbox)

| Callout | Description |
| --- | --- |
| **1** | The Teams live event report can be viewed for trends over the last 7 days, 28 days, or a custom date range that you set. |
| **2** | Each report has a date for when it was generated. The report reflects near real time activity when the page is refreshed. |
| **3** | - The X axis on the chart is the selected date range for the report.<br>- The Y axis is the total view count.<br><br>Hover over the dot on a given date to see the number of views across all live events on that date. |
| **4** | The table gives you a breakdown of each live event. <br>- **Event** is the display name of the live event. Select the event name to get more details about the event.<br>- **Start Time** refers to the start date and time of the event.<br>- **Event Status** shows whether the event took place.<br>- **Organizer** is the name of the event organizer.<br>- **Presenters** are the names of the event presenters.<br>- **Producers** are the names of the event producers.<br>- **Views** is the number of unique views after the event is completed.<br>- **Recording** shows whether the recording setting is on or off.<br>- **Production Type** shows whether the event is produced in Teams or by an external application or device.<br><br>If a user account no longer exists in Microsoft Entra ID, the user name is displayed as "--" in the table. To see the information that you want in the table, make sure to add the columns to the table. |
| **5** | Select **Edit columns** to add or remove columns in the table. |

## Notes

- We show a maximum of up to 100 live events that match the current report criteria. To see more live events, apply date filters to reduce the list size.
- Anonymous presenters aren't included in the report.
- Users who watch the event recording or the event on demand aren't included in the view count.

## View event details

The live event details page gives you a summary of the details of a live event and lists all the files, including transcripts and recordings, associated with the event. Select a file name to view or download the file.

[![Screenshot showing details of a live event.](../media/teams-live-event-usage-report-event-detail.png)](../media/teams-live-event-usage-report-event-detail.png#lightbox)

If your organization uses Microsoft eCDN, advanced analytics can be viewed and exported from the [eCDN Dashboard](https://admin.ecdn.microsoft.com). If your organization is enabled for [Hive](https://www.hivestreaming.com/partners/integration-partners/microsoft/) eCDN or [Kollective](https://kollective.com) eCDN, you can get more attendee analytics by clicking the partner report link.

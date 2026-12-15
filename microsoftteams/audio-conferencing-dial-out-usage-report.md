---
source: https://learn.microsoft.com/microsoftteams/audio-conferencing-dial-out-usage-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "H68EpIKIN1OKcdy+siUg79nU4xo="
last_modified: Fri, 04 Dec 2026 08:58:12 GMT
learn_updated_at: 2026-02-04T04:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/audio-conferencing-dial-out-usage-report
sha256: 5f4d121d924b682621550df996573a55fbbf8885276f52d2a9059a53a1405cb2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audio Conferencing dial-out usage report - Microsoft Teams

The Audio Conferencing dial-out usage report in the Teams admin center provides an overview of usage and expenses for the audio conferencing dial-out service. As an admin, this report allows you to analyze user-level data, including communication credits spent and dial-out minutes used. This insight helps you accurately estimate future communication credit requirements.

## View the Audio Conferencing dial-out usage report

1. In the Microsoft Teams admin center, expand **Analytics & reports** &gt; **Usage reports**. In the **View reports** tab, for the **Report** dropdown, select the **Audio Conferencing dial-out usage report**.
2. In the **Date range** dropdown, you can select a predefined range of 7 or 28 days, or set a custom range.
3. In the **Country or region provisioned** dropdown, select a preferred country/region, or select all, and then select **Run report**.

## Report details

The Audio Conferencing dial-out usage report has three main tabs that display information in a chart format based on the range selected in the dropdowns above it:

- The **Cost** tab shows the communication credits spent over the selected period and the table provides user level detail.
- The **Call duration** tab shows the total dial-out minutes over the selected period and the table provides user level detail.
- The **Dial-out calls** tab shows the total number of dial-out calls over the selected period and the table provides user level detail.

Each report has a date for when it was generated. The reports usually reflect a 24 to 48 hour latency from the activity time.

Note

All dial-out minutes/calls/credit spent will be counted under the meeting organizer. It's not necessarily the same person who dialed out.

### Cost tab

The top of this tab section has a chart that displays a line showing cost information over the date range and for the country/region or countries/regions selected.

There's a **Cost** section underneath the chart showing a price, which is the total cost per minutes of calls within the select time range.

### Call duration tab

The top of this tab section has a chart that displays a line that showing call duration over the date range and for the country/region or countries/regions selected.

There's a **Call duration** section underneath the chart showing the total minutes of calls used within the select time range.

### Dial-out calls

The top of this tab section has a chart that displays a line showing dial-out calls over the date range and for the country/region or countries/regions selected.

There's a **Dial-out calls** section underneath the chart showing the total number of dial-out calls within the select time range.

## Using the report

The bottom of the page has a table, which shows user level breakdowns with the following headings:

- Meeting organizer
- Username
- Total minutes
- Credit spent
- Currency
- Country or region provisioned

If you need to search for usage for a specific user, there's a search bar on the right above the report. The meeting organizer names are all selectable hyperlinks that take you to a more detailed usage report for the user. This user view has the same three tabs as the main report, however the chart at the top of the page shows details for that specific user.

You can export any report shown in this table to a CSV file for offline analysis. Select **Export to Excel**, and then on the **Downloads** tab, select **Download** to download the report when it's ready.

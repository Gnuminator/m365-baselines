---
source: https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/pstn-minute-pools-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zF5NlyD3Cta3EUXXLpzgE/lq8/A="
last_modified: Fri, 04 Dec 2026 08:59:50 GMT
learn_updated_at: 2026-03-30T22:42:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-analytics-and-reports/pstn-minute-pools-report
sha256: 21354b887bdca1639508e05696196eac7dd9d35af0fabe2959dd573da353e42c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Teams PSTN minute pools report - Microsoft Teams

The Teams PSTN minute pools report in the Microsoft Teams admin center gives you an overview of audio conferencing and calling activity in your organization by showing you the number of minutes consumed during the current month. You can see a breakdown of activity including the license used for calls, total minutes available, used minutes, and license usage by location.

## View the PSTN minute pools report

In the left navigation of the Microsoft Teams admin center, select **Analytics & reports** &gt; **Usage reports**. On the **View reports** tab, under **Report**, select **PSTN minute pools**, and then select **Run report**.

![Screenshot of the Teams PSTN minute pools report in the Teams admin center.](../media/teams-reports-pstn-minute-pools-with-callouts.png)

## Interpret the report

| Callout | Description |
| --- | --- |
| **1** | Each report has a date for when it was generated. The reports usually reflect a 24 to 48 hour latency from time of activity. |
| **2** | Select a capability (license) to view activity for that capability. |
| **3** | The X axis is country or region. The Y axis is number of minutes. Hover over a bar on the chart to see the activity for that usage location. |
| **4** | You can filter what you see on the chart by selecting an item in the legend. For example, select **Unused**, **Domestic used**, **No data**, or **International used** to see only the info related to each one. |
| **5** | The table gives you a breakdown of minute pools by capability and usage location. <br>- **Country or region** is the usage location.<br>- **Capability description** is the description of the license used for the call. The capability descriptions you might see in this report include:<br>    - Domestic and international calling plan (1,200 domestic minutes)<br>    - Domestic and international calling plan (3,000 domestic minutes)<br>    - Domestic and international calling plan (600 international minutes)<br>- **Total minutes** is the total number of minutes available for the month.<br>- **Minutes used** is the number of minutes used each month<br>- **Minutes available** is the number of minutes remaining for the month.<br>- **Capability** is the license used for the call. The licenses you might see include:<br>    - **MCOPSTN1** - Domestic Calling Plan (3,000 min US / 1,200 min EU plans)<br>    - **MCOPSTN2** - International Calling Plan<br>    - **MCOPSTN5** - Domestic Calling Plan (120 min calling plan)<br>    - **MCOPSTN6** - Domestic Calling Plan (240 min calling plan)<br>    - **MCOMEETADD** - Audio Conferencing<br><br> To see the information that you want in the table, make sure to add the columns to the table. |
| **6** | Select **Edit columns** to add or remove columns in the table. |
| **7** | Select **Full screen** to view the report in full screen mode. |

---
source: https://learn.microsoft.com/microsoft-copilot-studio/monitor-computer-use
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jVSDDdRUuVHnUTpr/zg/N09xrdE="
last_modified: Fri, 04 Dec 2026 05:43:03 GMT
learn_updated_at: 2026-11-14T01:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/monitor-computer-use
sha256: aca2587a1d87546f2a914f78e0de9b7efc7fe7a786d7f3f11606b6295937040c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Monitor computer use - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

To check what computer use did during a run:

1. Go to the **Activity** section of your agent and select a run.
2. On the run details page, switch between the **Activity map** and **Transcript** views.

The **Transcript** view shows how computer use follows your instructions, providing a step-by-step log with reasoning messages and screenshots for each action.

## Advanced computer use activity

Storing computer use logs in Dataverse provides enhanced capabilities for reporting, human supervision, auditing, and troubleshooting. When these logs are stored in Dataverse (default setting), you can view detailed activity information in the side panel by selecting a computer use action from the activity map.

### Dataverse storage

When you turn on the **Computer Use** feature in the Power Platform admin center, the **Store logs in Dataverse** option is on by default. If you turn off this setting, only default activity logs appear. When enabled, logs consume a combination of Dataverse capacity:

- Database capacity (flowsession table and flowsessionbinary metadata)
- Log capacity (flowlog table)
- File storage capacity (flowsessionbinary file attachments)

Ensure you have sufficient capacity and that your retention period and verbosity settings align with your requirements.

### Configure advanced computer use logging

Follow these steps to configure or verify advanced computer use logging:

1. Sign in to [Power Platform admin center](https://admin.powerplatform.microsoft.com/).
2. On the side bar select **Manage**.
3. In the **Manage** pane, select **Environments**.
4. On the **Environments** page, select your environment.
5. Select **Settings**.
6. Select **Products** &gt; **Features**.
7. Ensure that the checkbox for **Allow conversation transcripts and their associated metadata to be saved in Dataverse (required for enhanced reporting)** under the Copilot Studio agents section is checked.
8. Scroll down to the **Computer Use** settings and ensure **Store logs in Dataverse** is turned on (default setting).

    Note

    The following advanced computer use log settings don't affect how agent transcripts (including any computer use logs) are stored. Transcripts continue to include basic computer use logs, screenshots, and all other agent and tool logs, regardless of the configuration here.
9. Review or change the **Computer use logs verbosity** level:

    - **All data** (default): Stores the complete set of advanced computer use logs.
    - **Data without screenshots**: Stores the same content as with **All data**, except the screenshots.
    - **Minimal**: Currently behaves the same as **Data without screenshots**.
10. Review or change the **Log retention time** to match your data retention timeframes:

    - **Default**: 7 days (10,080 minutes)
    - **Maximum**: 33,554,432 minutes

    To keep logs forever, enter **0** or **-1** as a custom value and ignore the unit dropdown.
11. (Optional) Turn on **Send audit logs to Microsoft Purview** if you want computer use run logs to be available in Microsoft Purview:

    - Once enabled, logs appear under the activity term **CUAOperation**.
    - This setting is independent of the previous two settings.

### View computer use activity details

When you select a computer use action in the activity map, a side panel opens with comprehensive session information:

| Section | Information provided |
| --- | --- |
| **Description** | Description of what the computer use tool does |
| **Session replay** | Series of screenshots captured during a computer use run with navigation controls |
| **Activity** | - Action types - Action coordinates - User context used- Action timestamps - Screenshots for each step |
| **Summary** | - Instruction text- Inputs - Duration and number of actions - Average time per action - Number of screenshots - Human escalation count - Machine name and link- Machine user sign-in |
| **Websites & applications** | Websites and desktop apps accessed |
| **Credentials used** | Credentials used to access resources such as websites |
| **Export session logs** | Export session log option for offline review of computer use logs |

## Related information

[FAQ for the computer use tool](faqs-computer-use)

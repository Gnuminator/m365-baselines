---
source: https://learn.microsoft.com/entra/id-governance/download-workflow-history
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UgD9jWkXTePvXh3OZPOW1OaT34E="
last_modified: Tue, 08 Dec 2026 12:19:09 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/download-workflow-history
sha256: 646ad5599b23e07cd1481bce534d5d36cf015dabfcdd68e63be98dbf8a0101a3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Download workflow history reports - Microsoft Entra ID Governance

The Lifecycle Workflows history feature allows you to view details about the actions of a workflow such as when it runs, processes a task, or processes a user. From the Microsoft Entra admin center, you're able to filter this information up to 30 days from when the action was taken. To store this information for a longer period of time, you can save the history as a CSV report. This article walks you through how you can download these reports.

## Download the history report of a workflow by using the Microsoft Entra admin center

To download the history report of a workflow by using the Microsoft Entra admin center, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **Workflows**.
3. Select the workflow you want to download the history of.
4. On the workflow overview screen, select **Workflow history** under the **Activity** bar on the left.
5. The Workflow history screen shows the history of a workflow from the view of Users, runs, and Tasks. For more information on workflow history, see [Lifecycle Workflows history](lifecycle-workflow-history). ![Screenshot of the workflow history screen.](media/download-workflow-history/workflow-history-screen.png)
6. On the workflow history page that you want to download a report of, the applied filters are included in your report. When these selected filters match what you want in your report, select **Download**. ![Screenshot of download location on workflow history screen.](media/download-workflow-history/workflow-history-screen-download.png)
7. On the download pane, you see the type of report you're downloading at the top, and it's also present in the default name of the CSV report.

    ![Screenshot of the workflow history download pane.](media/download-workflow-history/history-download-pane.png)
8. Select **Download**.

Note

You can download up to 100,000 records in a report. If you want to download more, use the [Lifecycle Workflow reporting API](/en-us/graph/api/resources/identitygovernance-lifecycleworkflows-reporting-overview).

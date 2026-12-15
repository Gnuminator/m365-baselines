---
source: https://learn.microsoft.com/entra/identity/monitoring-health/tutorial-create-log-analytics-workbook
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "K1mBME3Odmqerr1fmFH3h1iVUTU="
last_modified: Mon, 07 Dec 2026 09:56:17 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/monitoring-health/tutorial-create-log-analytics-workbook
sha256: b4d9b3ee35a720ea4a8271e53147802922f0b43c317e6b6de9b594e11a51d68a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a Log Analytics custom workbook - Microsoft Entra ID

In this tutorial, you learn how to:

- Create a custom workbook
- Add a query to an existing workbook template

## Prerequisites

To analyze activity logs with Log Analytics, you need the following roles and requirements:

- [Microsoft Entra monitoring and health licensing](../../fundamentals/licensing#microsoft-entra-monitoring-and-health)
- [Access to create a Log Analytics workspace](/en-us/azure/azure-monitor/logs/manage-access)
- The appropriate role for Azure Monitor:

    - Monitoring Reader
    - Log Analytics Reader
    - Monitoring Contributor
    - Log Analytics Contributor
- The appropriate role for Microsoft Entra ID:

    - Reports Reader
    - Security Reader
    - Global Reader
    - Security Administrator

If you haven't already created a Log Analytics workspace, complete the [Configure Log Analytics workspace](tutorial-configure-log-analytics-workspace) tutorial.

## Create a custom workbook

In addition to querying the data with Kusto Query Language (KQL), you can create a custom workbook for further analysis and alerting. The least privileged role to create or update a workbook is the **Security Administrator** role.

1. Browse to **Entra ID** &gt; **Monitoring & health** &gt; **Workbooks**.
2. In the **Quickstart** section, select **Empty**.

    ![Screenshot of the blank workbook in the Quick start section.](media/tutorial-create-log-analytics-workbook/quick-start.png)
3. From the **Add** menu, select **Add text**.

    ![Screenshot of the Add text menu option.](media/tutorial-create-log-analytics-workbook/add-text.png)
4. In the textbox, enter `# Client apps used in the past week` and select **Done Editing**.

    ![Screenshot shows the text and the Done Editing button.](media/tutorial-create-log-analytics-workbook/workbook-text.png)
5. Below the text window, open the **Add** menu and select **Add query**.

    ![Screenshot of the Add query menu option.](media/tutorial-create-log-analytics-workbook/add-query.png)
6. In the query textbox, enter: `SigninLogs | where TimeGenerated > ago(7d) | project TimeGenerated, UserDisplayName, ClientAppUsed | summarize count() by ClientAppUsed`
7. Select **Run Query**.

    ![Screenshot shows the Run Query button.](media/tutorial-create-log-analytics-workbook/run-workbook-query.png)
8. In the toolbar, from the **Visualization** menu select **Pie chart**.

    ![Screenshot showing the Pie chart menu option.](media/tutorial-create-log-analytics-workbook/pie-chart.png)
9. Select **Done Editing** at the top of the page.
10. Select the **Save** icon to save your workbook.
11. In the dialog box that appears, enter a title, select a Resource group, and select **Apply**.

## Add a query to a workbook template

You can add Kusto queries to your workbook. The example is based on a query that shows the distribution of successful and failed sign-ins with applied Conditional Access policies. The least privileged role to create or update a workbook is the **Security Administrator** role.

1. Browse to **Entra ID** &gt; **Monitoring & health** &gt; **Workbooks**.
2. In the **Conditional Access** section, select **Conditional Access Insights and Reporting**.

    ![Screenshot shows the Conditional Access Insights and Reporting option.](media/tutorial-create-log-analytics-workbook/conditional-access-template.png)
3. In the toolbar, select **Edit**.

    ![Screenshot shows the Edit button.](media/tutorial-create-log-analytics-workbook/edit-workbook-template.png)
4. In the toolbar, select the three dots next to the Edit button, then **Add**, and then **Add query**.

    ![Add workbook query](media/tutorial-create-log-analytics-workbook/add-custom-workbook-query.png)
5. In the query textbox, enter: `SigninLogs | where TimeGenerated > ago(20d) | where ConditionalAccessPolicies != "[]" | summarize dcount(UserDisplayName) by bin(TimeGenerated, 1d), ConditionalAccessStatus`
6. Select **Run Query**.

    ![Screenshot shows the Run Query button to run this query.](media/tutorial-create-log-analytics-workbook/run-workbook-insights-query.png)
7. From the **Time Range** menu, select **Set in query**.
8. From the **Visualization** menu, select **Bar chart**.
9. Select **Advanced Settings**.

    ![Screenshot of the time range, visualization, and advanced setting options.](media/tutorial-create-log-analytics-workbook/select-query-options.png)
10. In the **Chart title** field, enter `Conditional Access status over the last 20 days` and select **Done Editing**.

    ![Set chart title](media/tutorial-create-log-analytics-workbook/set-chart-title.png)

Your Conditional Access success and failure chart displays a color-coded snapshot of your tenant.

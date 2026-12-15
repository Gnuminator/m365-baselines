---
source: https://learn.microsoft.com/microsoft-copilot-studio/flow-manage-monitor
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "uWKyzgGFXfopwBN9LjkwdeMB9EM="
last_modified: Fri, 04 Dec 2026 05:53:36 GMT
learn_updated_at: 2026-10-15T19:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/flow-manage-monitor
sha256: 2c180012691eb73dd1e1642dd9347fe86432b44fad89ba9f653220b186a0ab2e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Monitor your agent flows - Microsoft Copilot Studio

The [Designer](flow-designer) tab in Copilot Studio is the canvas on which you build agent flows. Other tabs are available to help you manage and monitor your flows:

- Edit the details of an agent flow on the **Overview** tab.
- Monitor its activity and check for any failures on the **Activity** tab.
- Analyze its performance over time on the **Analytics** tab.

## Overview

In the **Overview** tab, you can:

- View and edit your flow's name, description, and connections
- View the owner, any co-owners, and when it was created and last modified
- View the most recent runs
- Delete the flow or turn it off to prevent it from triggering
- [Set up savings rules and view savings](agent-flow-savings) (for solution-based agent flows)

![Screenshot of the Overview tab in Copilot Studio showing an agent flow with four connection references and four recent runs.](media/flow-manage-monitor/flows-overview-tab.png)

## Activity

In the **Activity** tab, view the history of an agent flow's runs, their status, and how long each run took. Select a run to step through the activity view and troubleshoot as needed.

You can select multiple runs and either resubmit them or cancel runs that are in progress.

## Analytics

In the **Analytics** tab, view a summary of your flow's activity, including the number of times it ran, failure rate, and performance trends over time.

### Known issues and limitations of the Analytics tab

- Flow runs might take up to 30 minutes to appear in run-related visualizations.
- Metrics related to run analysis are available only for solution flows.
- The number of flow runs might vary from the numbers shown in the **Activity** tab due to differences in data sources, availability, and refresh rates.
- Data shown in the *Actions performed trend* visualization might differ from the *Flow runs trend* graph due to differences in data sources, availability, and refresh rates. The refresh rate for this data is approximately 24 hours.
- Flow runs that are associated with co-owned or shared flows are unsupported. They aren't included in the total *Runs* count, *Run error rate*, and *Flow runs trend* visualizations.

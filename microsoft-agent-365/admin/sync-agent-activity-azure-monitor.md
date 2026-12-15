---
source: https://learn.microsoft.com/microsoft-agent-365/admin/sync-agent-activity-azure-monitor
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+bBLXczo6jODXsIO77Mw4PVJHwQ="
last_modified: Fri, 04 Dec 2026 06:42:54 GMT
learn_updated_at: 2026-11-18T07:08:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-agent-365/admin/sync-agent-activity-azure-monitor
sha256: 9e870cb3fee55489bd6366342f3a3a3e2bb305cce9e40400345ba022de6265c0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sync agent activity to Azure Monitor (preview)

[This section is prerelease documentation and is subject to change.]

**Agent activity sync** is a feature in Microsoft Agent 365 that automatically sends trace information about your agents' activity to Azure Monitor Application Insights in your own Azure subscription. Activity is sent in OpenTelemetry format to a traces endpoint that you provide, and you can add up to 10 syncs.

Syncing is continuous. As Agent 365 receives activity from your agents, it sends that activity to your endpoint, typically within a few minutes. Because the data is stored in a resource that you own, your developers, operations teams, and site reliability engineering (SRE) teams can monitor agents in Azure Monitor alongside your other applications and services. They can build their own dashboards and queries, and you can keep the data for as long as your retention settings allow.

Important

- This is a preview feature.
- Preview features aren't meant for production use and might have restricted functionality. These features are subject to [supplemental terms of use](/en-us/legal/microsoft-365/supplemental-terms), and are available before an official release so that customers can get early access and provide feedback.

## Prerequisites

- **Licensing:** Agent activity sync is available to all users for first-party agents (Microsoft-developed agents and agents created on Microsoft platforms). Using agent activity sync for third-party agents requires a Microsoft Agent 365 or Microsoft 365 E7 license. For plans and licensing details, see [Microsoft Agent 365 overview](/en-us/microsoft-agent-365/overview).
- **Azure subscription:** Agent activity sync sends data to Azure Monitor resources in your subscription, so standard Azure Monitor charges apply. Data ingestion and retention are billed to your Azure subscription based on your Application Insights and Log Analytics workspace settings. For details, see [Azure Monitor pricing](https://azure.microsoft.com/pricing/details/monitor/).
- **Microsoft 365 role:** The Global Administrator role in the Microsoft 365 admin center, to set up and manage syncs.
- **Azure resource role:** The Contributor or Owner role on the Azure subscription or resource group where you create the Application Insights resource.
- **Data collection rule role:** The Owner, User Access Administrator, or Role Based Access Control Administrator role on the data collection rule that's linked to your Application Insights resource. You need this role to give Agent 365 permission to send data.

Important

Microsoft recommends that you use roles with the fewest permissions. Using lower-permissioned accounts helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.

## How agent activity sync works

Agent 365 collects activity from the agents in your organization, such as agent runs, tool usage, model calls, timing, status, and errors. Agents send this activity in a standard format, OpenTelemetry (OTel). Agent 365 uses this activity for features in the Microsoft 365 admin center, Microsoft Purview, and Microsoft Defender.

Agent activity sync also sends a copy of this activity to an Application Insights resource that you own. For each sync, you choose:

- The traces endpoint that receives the activity.
- Conditions that control which agents' activity is synced. If you don't add conditions, activity from all agents is synced.

Each sync is continuous rather than a one-time export. New activity is sent as Agent 365 receives it, typically arriving within a few minutes. Agent activity sync sends activity only to Azure Monitor Application Insights. To view the data in Grafana dashboards, connect Azure Managed Grafana to your Application Insights resource.

## Synced data

Activity is sent as OpenTelemetry traces by using the OpenTelemetry Protocol over HTTP (OTLP/HTTP). One trace represents one agent run, and each run contains spans for the model calls and tool calls that the agent made. The following table describes the main signals in each trace.

| Signal | What it tells you | OpenTelemetry field |
| --- | --- | --- |
| Agent | Which agent produced the activity | gen\_ai.agent.name (or service.name) |
| Run | One end-to-end agent invocation | TraceId |
| Conversation | The conversation the run belongs to | gen\_ai.conversation.id |
| User | The user who invoked the agent, when the agent reports it | user.id, user.email |
| Model and tokens | The model called and token usage | gen\_ai.request.model, gen\_ai.usage.input\_tokens, gen\_ai.usage.output\_tokens |
| Tool calls | Each tool the agent called | execute\_tool spans, gen\_ai.tool.name |
| Errors | Failures and their causes | StatusCode, StatusMessage, error.type, exception events |

Note

Available fields depend on what each agent platform sends. Some platforms don't send user identity or token counts. When an agent reports user identity, synced activity includes user IDs and email addresses. Ensure that access to your Application Insights resource meets your organization's privacy requirements.

## Set up agent activity sync with Azure Monitor

Setting up agent activity sync takes five steps. You complete most of them in the Azure portal, and one in the Microsoft 365 admin center.

| Step | Where | What you do |
| --- | --- | --- |
| 1 | Azure portal | Create an Application Insights resource with OTLP support. |
| 2 | Azure portal | Copy the traces endpoint from OTLP connection info. |
| 3 | Azure portal | Give Agent 365 the Monitoring Metrics Publisher role on the data collection rule. |
| 4 | Microsoft 365 admin center | Set up storage with the traces endpoint, and optionally choose which agents to sync. |
| 5 | Azure portal | View agent activity in Application Insights. |

### Step 1: Create an Application Insights resource with OTLP support

1. In the Azure portal, search for **Application Insights**, and then select **Create**.
2. Select a subscription, resource group, and region, and enter a name. Synced activity is stored in this region, so choose one that meets your organization's data residency requirements.
3. Select **Enable OTLP support**. This option creates the Log Analytics workspace, Azure Monitor workspace, and data collection rule (DCR) that agent activity sync needs.
4. Select **Review + create**, and then select **Create**.

To confirm that OTLP support is turned on, open the resource's **Overview** page and look for **OTLP connection info**. If it isn't there, OTLP support wasn't turned on. Create the resource again with **Enable OTLP support** selected.

### Step 2: Copy the traces endpoint

1. In your Application Insights resource, go to **Overview** &gt; **OTLP connection info**, and then select **Click to view**.
2. Next to **Traces Endpoint**, select **Copy to clipboard**. The endpoint ends in `/streams/Microsoft-OTLP-Traces/otlp/v1/traces`. You paste it into the Microsoft 365 admin center in Step 4.

![Screenshot of the OTLP Connection Info pane for an Application Insights resource in the Azure portal, showing the Traces Endpoint, Metrics Endpoint, and Logs Endpoint, each with a Copy to clipboard button.](media/sync-agent-activity-azure-monitor/open-telemetry-connection-info.png)

### Step 3: Allow Agent 365 to write to the data collection rule

1. Open the data collection rule that's linked to your Application Insights resource. You can find it under **Data collection rule** in **OTLP connection info**. Its ID also appears in the traces endpoint and starts with dcr-.
2. Select **Access control (IAM)** &gt; **Add role assignment**. On the **Role** tab, search for and select **Monitoring Metrics Publisher**, and then select **Next**.
3. On the **Members** tab, select **User, group, or service principal**, and then select **Select members**. Search for and select **Agent365Observability**. In some tenants, this service principal still appears as **maven-prod**.
4. Select **Review + assign**.

Important

Don't skip this step. Azure Monitor OTLP ingestion requires Microsoft Entra authentication. Without this role assignment, no activity arrives in Application Insights.

### Step 4: Set up storage in the Microsoft 365 admin center

1. In the Microsoft 365 admin center, go to **Agents** &gt; **Settings**, and then select **Agent activity sync**.

    ![Screenshot of the Agent settings page in the Microsoft 365 admin center, with Agent activity sync in the list of settings.](media/sync-agent-activity-azure-monitor/agent-settings-page.png)
2. Select **Set up storage**. The **Set up data storage for agent activity logs** pane opens.

    ![Screenshot of the Set up data storage for agent activity logs pane with the Name and Traces endpoint fields, the Test connection button, and the Conditions section.](media/sync-agent-activity-azure-monitor/set-up-data-storage.png)
3. In **Name**, enter a name that helps you identify the sync, such as Azure Monitor sync. The name can be up to 128 characters.
4. In **Traces endpoint**, paste the traces endpoint that you copied earlier.
5. Select **Test connection** to confirm that Agent 365 can reach the endpoint. If the test fails, see Troubleshooting.
6. (Optional) Under **Conditions**, add conditions to limit which agents' activity is synced. For more information, see Choose which agents to sync.
7. Select **Save**.

The new sync appears in the list. Activity typically starts arriving in Application Insights within a few minutes.

### Choose which agents to sync

Conditions limit the sync to specific agents. Agent activity logs sync when all conditions are met. Each condition has three parts: **Criteria**, **Operator**, and **Value**. To add another condition, select **Add condition**. To remove a condition, select **X** next to it.

| Criteria | Operator | Value |
| --- | --- | --- |
| Agent name | is | One or more agents. Search for agents by name, or enter agent IDs. |
| Platform | is | One or more platforms, such as Copilot Studio, Amazon Bedrock, or Microsoft Foundry. Values match how the **All agents** page shows them in the Platform column. |

Because all conditions must be met, adding both an Agent name condition and a Platform condition syncs only agents that match both. If you don't add any conditions, the sync includes activity from every agent in your organization.

### Step 5: View agent activity in Application Insights

After activity starts arriving, you can explore it in your Application Insights resource:

- Go to **Search** to see a list of agent runs. Select a run to see **End-to-end transaction details**: the agent run, then each model call and tool call, with durations and token counts.

    [![Screenshot of Application Insights resource dependendies.](media/sync-agent-activity-azure-monitor/dependency.png)](media/sync-agent-activity-azure-monitor/dependency.png#lightbox)

    [![Screenshot of Application Insights search results that list agent activity, such as invoke_agent, chat, and execute_tool calls, with their durations.](media/sync-agent-activity-azure-monitor/application-insights-search.png)](media/sync-agent-activity-azure-monitor/application-insights-search.png#lightbox)
- Go to **Logs** to query the `OTelSpans`, `OTelEvents`, and `OTelResources` tables. For example, this query returns recent agent activity:

    ```kusto
    OTelSpans | where TimeGenerated > ago(1d) | take 20
    ```
- To build dashboards, use Azure Managed Grafana. Give the Grafana workspace's managed identity the **Monitoring Reader** role on the subscription or resource group that contains your Application Insights resource. Then, in Grafana, use the Azure Monitor data source, set **Service** to **Logs**, and select the Log Analytics workspace behind your Application Insights resource.

## Sync management

The **Agent activity sync** page lists every sync in your organization. You can add up to 10 syncs. To find a sync, search by name or endpoint, or filter the list by **Status**.

![Screenshot of End-to-end transaction details in Application Insights that show an agent run with its model calls, tool calls, and durations.](media/sync-agent-activity-azure-monitor/agent-activity-sync.png)

| Column | What it shows |
| --- | --- |
| Name | The name you gave the sync |
| Traces endpoint | The endpoint that receives the activity |
| Last modified | When the sync's settings were last changed |
| Status | Whether the most recent sync succeeded, for example, Success. A dash (—) means that no activity has been synced yet. |
| Most recent activity | When activity was last synced to the endpoint |

### Sync details

Select a sync in the list to open its details pane. The pane shows the sync's **Status**, its number of **Conditions**, and when it was **Last modified**. It also lists each condition and the sync's **Destination**: the **Traces endpoint** and the **Format**, OpenTelemetry (OTLP/HTTP). If a sync has no conditions, the pane shows that every agent's traces are sent. To go to your Application Insights resource, select **Open in Azure portal**.

![Screenshot of Agent activity sync page in the Microsoft 365 admin center, showing one sync named Azure Monitor sync with its traces endpoint, last modified date, Success status, and most recent activity.](media/sync-agent-activity-azure-monitor/conditions.png)

### Sync edits and deletion

1. In the list, select the sync to open its details pane.
2. To change the sync, select **Edit**. Update the name, traces endpoint, or conditions, and then select **Save**. Changes apply to activity that's synced after you save.
3. To delete the sync, select **Delete** (the trash can icon), and then confirm. Agent 365 stops sending activity to that endpoint. Activity that was already synced stays in your Application Insights resource.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Test connection fails | The endpoint is incorrect or Agent 365 doesn't have permission to write to it | Copy the traces endpoint again from OTLP connection info, and confirm the Monitoring Metrics Publisher role assignment on the data collection rule. |
| The sync saves, but no activity appears in Application Insights | The Monitoring Metrics Publisher role is missing, or no matching agent has run yet | Assign the role, wait about 10 minutes for it to take effect, and check that your conditions match agents that have recent activity. |
| OTLP connection info doesn't appear on the Overview page | OTLP support wasn't enabled when the resource was created | Create a new Application Insights resource with Enable OTLP support selected, and update the sync with the new traces endpoint. |
| You can't add another sync | Your organization already has 10 syncs | Delete a sync you no longer need, or route more agents to an existing endpoint by editing its conditions. |
| Some fields, such as user or token counts, are empty | The agent's platform doesn't send that field | This behavior is expected. Available fields depend on the agent platform. |

## Costs and data retention

Agent activity sync sends data to a resource in your own Azure subscription. Data ingestion and storage in Azure Monitor are billed to that subscription, and retention follows your Log Analytics workspace settings. Synced activity is stored in the Azure region of your Application Insights resource and Log Analytics workspace. Within Agent 365, observability data is kept for 30 days and then deleted automatically. For more information, see [Data handling, data residency, and compliance in Agent 365 observability](/en-us/microsoft-agent-365/admin/data-residency-protection-compliance).

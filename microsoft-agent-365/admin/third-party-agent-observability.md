---
source: https://learn.microsoft.com/microsoft-agent-365/admin/third-party-agent-observability
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "RV6yakzIF9DZVJQpcRZ3myyGPXU="
last_modified: Tue, 08 Dec 2026 08:08:46 GMT
learn_updated_at: 2026-12-08T07:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-agent-365/admin/third-party-agent-observability
sha256: add46f4c56b0da3ac1588c05eb133e40077edf2c0abadab58b42edddc2c9614b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Monitor third-party agent activity in Microsoft Agent 365 (preview)

Important

- This is a preview feature.
- Preview features aren't meant for production use and might have restricted functionality. These features are subject to [supplemental terms of use](/en-us/legal/microsoft-365/supplemental-terms), and are available before an official release so that customers can get early access and provide feedback.
- Preview features are rolling out gradually and might not yet be available in your region.

After Microsoft Agent 365 synchronizes agents from a connected platform, you can see how those agents are used and whether they're working, without signing in to each platform. Agent 365 reads the activity telemetry that the source platform records and shows it on the agent's **Activity** tab, next to your Microsoft agents.

Use activity data to:

- Find agents that nobody uses.
- Spot agents that fail often.
- Compare workload across agents and platforms.

This article covers the day-to-day monitoring task. For what observability is and which platforms support it, see [Observability](connected-platforms#observability).

## Before you begin

- Your organization needs a Microsoft E7 or Agent 365 license to see **Activity** tab details for third-party agents.
- You're an Agent 365 AI administrator.
- The platform supports observability. Check the [Management](connected-platforms#management) table.
- The connection has **Collect agent observability data** turned on. New connections collect data by default. See [Turn observability data collection on or off (preview)](manage-platform-connections#turn-observability-data-collection-on-or-off-preview).
- The platform administrator turns on telemetry in the source platform. Agent 365 doesn't create telemetry. See the next section.

## Prepare each platform

Each platform records activity in its own service. The platform administrator completes this setup once, as part of creating the connection.

| Platform | Where Agent 365 reads activity | Setup |
| --- | --- | --- |
| Amazon Bedrock | Agents Classic: trace capture. AgentCore: Amazon CloudWatch Logs with Transaction Search. | [Step 3: Turn on activity collection](connected-platforms-amazon-bedrock#step-3-turn-on-activity-collection) |
| Google Vertex AI | Cloud Trace, exported to BigQuery through Trace Analytics. | [Turn on telemetry for Vertex AI](connected-platforms-google-vertex-ai#step-3-turn-on-telemetry) |
| Google Gemini Enterprise | Gemini Enterprise usage logs in Cloud Logging and Cloud Trace spans linked to BigQuery. | [Turn on telemetry for Gemini Enterprise](connected-platforms-google-gemini-enterprise#step-3-turn-on-telemetry) |
| Claude Managed Agents | Session activity from the Claude API. No extra setup. | [Step 3: Generate test activity](connected-platforms-anthropic-claude#step-3-generate-test-activity) |
| Databricks | Genie: Genie agent conversations. The service principal needs **Can Manage** on each agent. Unity Gateway: MLflow traces in Unity Catalog, or the Unity AI Gateway trace table, read through a SQL warehouse. | Genie: [Step 3: Give the service principal access](connected-platforms-databricks-genie#step-3-give-the-service-principal-access-to-genie-agents) Unity Gateway: [Grant access to traces](connected-platforms-databricks-unity-gateway#grant-access-to-traces) |
| Salesforce Agentforce | Agentforce session tracing data in Data 360. | [Step 2: Turn on Agentforce session tracing](connected-platforms-salesforce-agent-force#step-2-turn-on-agentforce-session-tracing) |
| Snowflake Cortex | Cortex Agent traces from Snowflake AI observability events, read through the connection's warehouse. The role needs `MONITOR` on each agent and `USAGE` on the warehouse. | [Collect observability data](connected-platforms-snowflake-cortex#collect-observability-data) |
| Oracle Generative AI Agents | See the guide. | [Connect Oracle Generative AI Agents](connected-platforms-oracle-generative-ai) |
| OpenAI | Sessions, turns, and traces from the OpenAI Agents API. Trace export must be on for the OpenAI organization. | [Step 3: Verify the connection](connected-platforms-openai#step-3-verify-the-connection) |
| UiPath | Completed runs of autonomous agents, read with the `Traces.Api` scope. Conversational agents aren't supported yet. | [Step 1: Create an external application](connected-platforms-ui-path#step-1-create-an-external-application) |

Reading telemetry can incur data access or query charges from the source platform's provider, for example Google Cloud Logging, Google BigQuery, or Amazon CloudWatch. Review the provider's pricing before you turn on collection.

## View activity

1. In the Microsoft 365 admin center, go to **Agents** &gt; **All agents**.
2. To show only third-party agents from one platform, filter **Platform** by the platform name.
3. Select an agent, and then select the **Activity** tab.
4. To change the reporting period, adjust the date range. The default is the last 30 days.

Activity doesn't appear immediately after an agent runs. The source platform processes telemetry first, and Agent 365 collects it on its next sync. Some platforms take longer than others:

| Platform | Typical delay |
| --- | --- |
| Claude Managed Agents | 10 to 15 minutes after an interaction. |
| Google Gemini Enterprise | 15 minutes or more after an interaction. Only conversations that start after you turn on usage logs and trace collection produce activity. |
| UiPath | 10 to 15 minutes after a run completes and the connection syncs. The first sync includes runs from the previous 24 hours. |
| Salesforce Agentforce | Up to two hours for the first sessions after you turn on tracing. After that, new sessions appear at the next sync. |
| Other platforms | Activity appears after the source platform processes it and the connection syncs. To see recent activity sooner, sync the connection on demand. |

## Understand the metrics for third-party agents

The **Activity** tab shows the same metrics for third-party agents as for Microsoft agents. For full definitions, see [Agent activity](agent-details#agent-activity). The following table describes what changes when the agent comes from a connected platform.

| Metric | For third-party agents |
| --- | --- |
| **Sessions** | Counts conversational sessions and autonomous sessions. A conversational session starts when a user interacts with the agent, and a new session starts after 30 minutes of inactivity. An autonomous session starts from a trigger, such as a schedule or another agent. |
| **Exceptions** | Counts sessions that had an error, as reported by the source platform. |
| **Agent run-time** | Totals the hours that the agent spends running, from the start of a session until the agent finishes its work, as reported by the source platform. |
| **Active users** | Shows **N/A** when the source platform doesn't provide Microsoft Entra user identities. For example, Databricks and Salesforce Agentforce show **N/A**. |

Platforms use different identity systems and telemetry formats, so the metrics that are available vary by platform. When a platform doesn't send a signal that a metric needs, Agent 365 shows the metric as unavailable. It doesn't estimate or infer the missing data.

Metrics for third-party agents start when your organization activates Agent 365 licenses. Right after activation, they cover fewer than 30 days.

## Data handling

Agent 365 keeps observability data for 30 days, and then deletes it automatically. For where data is stored and how it's protected, see [Data handling, data residency, and compliance in Agent 365 observability](data-residency-protection-compliance).

When you turn off collection for a connection, Agent 365 stops collecting new data. Data that it already collected stays until the 30-day retention period ends.

## Troubleshoot activity

If an agent has no activity, activity is late, or **Active users** shows **N/A**, see [Activity doesn't appear](troubleshoot-connected-platforms#activity-doesnt-appear). For platform-specific causes, see the **Troubleshoot** section of the platform's configuration guide.

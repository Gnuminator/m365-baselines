---
source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-solutions-import-export-customer-conversation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "87iX2IjRUvO1Wz0+f0HsrlMD+Fg="
last_modified: Fri, 04 Dec 2026 11:27:19 GMT
learn_updated_at: 2026-11-17T15:20:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-solutions-import-export-customer-conversation
sha256: a18bf1ce66974061a4d60caac6abc0b5e6e887412bcbec1b195921f2f1ff3291
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Export and import an agent (Customer Conversation) - Microsoft Copilot Studio

You can export and import an agent powered by the Customer Conversation harness using [solutions](../authoring-solutions-overview), so you can move the agent across [environments](../environments-first-run-experience).

Exporting and importing an agent powered by the Customer Conversation harness uses the same solutions-based procedure as the standard harness. To learn more, see [Export and import agents using solutions](../authoring-solutions-import-export).

## Prerequisites

- You must have at least the System Customizer security role to use this feature. Learn more about [configuring user security in an environment](/en-us/power-platform/admin/database-security).
- You should be familiar with solution concepts, as described in [Solution concepts](/en-us/power-platform/alm/solution-concepts-alm), and [Create and manage solutions in Copilot Studio](../authoring-solutions-overview).

## Things to know

- You can't export managed solutions.
- Not all agent components and properties are included. For example, some bot properties such as conversation ID, environment ID, and topic-level or node-level comments don't transfer.
- The imported agent might be missing some elements, for example the agent icon and channel details might be empty.
- You must [deploy your imported agent](publication-deploy-customer-conversation) before it can be shared.

## Create a custom solution and add your agent

1. Open the solution explorer in Copilot Studio.
2. Create a new solution, or select an existing unmanaged solution.
3. Select **Add existing** &gt; **Agent** &gt; **Agent**, select the agent you want to export, and then select **Add**.
4. If your agent uses flows, custom connectors, or environment variables, add those components to the solution as well.

For detailed steps, including how to add components, custom connectors, and environment variables to your solution, see [Create a custom solution and add your agent](../authoring-solutions-import-export#create-a-custom-solution-and-add-your-agent).

## Export the solution with your agent

1. In the solution explorer, select the unmanaged solution that contains your agent.
2. Select **Export solution** and follow the Power Apps export solutions experience.

For detailed steps, see [Export the solution with your agent](../authoring-solutions-import-export#export-the-solution-with-your-agent).

## Import the solution with your agent

1. In the target environment, open the solution explorer in Copilot Studio.
2. Select **Import solution** and follow the Power Apps import solutions experience.
3. After the import finishes, select the imported solution, select **Agents**, and then select the agent's name to open it in Copilot Studio.
4. Configure [user authentication](../configuration-end-user-authentication) for the agent again.

For detailed steps, including how to troubleshoot a failed import, see [Import the solution with your agent](../authoring-solutions-import-export#import-the-solution-with-your-agent).

## Related information

- [Export and import agents using solutions](../authoring-solutions-import-export)
- [Create and manage solutions in Copilot Studio](../authoring-solutions-overview)
- [Deploy an agent (Customer Conversation)](publication-deploy-customer-conversation)

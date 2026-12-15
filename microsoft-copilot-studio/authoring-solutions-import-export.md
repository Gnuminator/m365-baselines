---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-solutions-import-export
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "y6DKV5TJUpzx2q6IG25Zzf4wsOU="
last_modified: Fri, 04 Dec 2026 02:42:16 GMT
learn_updated_at: 2026-11-27T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-solutions-import-export
sha256: 7e698446050abfb1400057a397da8477c9e9912572a65dd34ed469ae25a24810
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Export and import agents using solutions - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

Important

This article includes information about *Azure Bot Service skills*, a code-based way to extend the capabilities of an agent in the standard harness. Azure Bot Service skills are different from:

- *Agent skills*, instruction-based skills that you add to agents powered by the GitHub Copilot or Customer Conversation harness. Learn more in [Skills overview for agents](agents-experience/skills-overview).
- *Plugin skills*, a capability that a Microsoft Copilot plugin can include. Learn more in [Skills as plugin capabilities](/en-us/microsoft-365/copilot/extensibility/plugin-type-skills).

Use the following methods to export and import agents:

- [Solutions](authoring-solutions-overview), so you can move your agents across multiple [environments](environments-first-run-experience).
- [Microsoft Copilot plugin](/en-us/microsoft-365/copilot/extensibility/plugins-overview), where agents continue to package as Copilot Studio solutions, but you publish and manage the lifecycle through the Microsoft 365 admin center and Microsoft Agent 365.

First, create a custom solution and add your agent to it. Then, export the solution with your agent, and import it into another environment. You can also upgrade or update a solution with an agent, and remove an unmanaged layer from a managed agent.

Learn more in [View and manage solutions in Copilot Studio](authoring-solutions-overview).

Note

You can't export [topic-level or node-level comments](authoring-comments) when you export an agent.

## Prerequisites

- You must have at least the System Customizer security role to use this feature. Learn more about [configuring user security in an environment](/en-us/power-platform/admin/database-security).
- You should be familiar with solution concepts, as described in [Solution concepts](/en-us/power-platform/alm/solution-concepts-alm), and [Create and manage solutions in Copilot Studio](authoring-solutions-overview).

### Things to know

- You can't export managed solutions.

    - When you create a solution, it's unmanaged by default. If you [change it to a managed solution](/en-us/power-platform/alm/solution-concepts-alm#managed-and-unmanaged-solutions), you can't export it. You need to create a new solution.
- Not all agent components and properties are included.

    - The agent instructions (main prompt) are included.

        However, some components such as custom topics and knowledge sources might not be included if they're stored as separate resources or Dataverse tables, depending on how they're created or linked.
    - Some bot properties don't transfer, including:

        - Conversation ID
        - CDS Bot ID
        - Environment ID
        - [Topic-level or node-level comments](authoring-comments)

        The imported agent might be missing some elements, for example the agent icon and channel details is empty.
- Removing an agent from a solution doesn't remove its components from the solution. You should remove the components separately.

    Warning

    Don't remove unmanaged agents components, such as agent topics, directly from the solution unless you also remove the agent from the solution.

    You should only make changes to topics as part of the standard authoring process in the Copilot Studio UI. Removing or changing an agent's components directly from the solution causes the export and import to fail.
- You can't export a solution that contains an agent with periods (`.`) in the name of any of its topics.

## Create a custom solution and add your agent

1. To create a new solution in the Copilot Studio solution explorer, follow the steps in [Create and manage solutions in Copilot Studio](authoring-solutions-overview).
2. The solution you created opens automatically. If it doesn't, select it in the list of solutions.
3. Select **Add existing**, then select **Agent**, and then select **Agent** again.
4. In the **Add existing agents** list, select the agents you want to export, and then select **Add**.

Note

For a **Classic** chatbot:

If you're using [Azure Bot Service skills](advanced-use-skills), remove the skill's environment variable **Current Value** by selecting **Remove from this solution**.

![Screenshot showing the Remove from this solution button.](media/authoring-export-import-bots/envvariableremovecurrentvalue.png)

Removing an agent from a solution doesn't remove its components from the solution. You must remove the components separately.

### Add components to an agent in a custom solution

If you add components, such as topics or flows, to your agent in Copilot Studio, you must also add them to the agent in your unmanaged solution before you export.

1. [Open the solution explorer in Copilot Studio](authoring-solutions-overview#open-the-solution-explorer-in-copilot-studio).
2. Select the solution that contains your agent.
3. In the **Objects** pane, locate your agent under **Agents**.
4. Select the three dots (**⋮**), select **Advanced**, and then select **Add required objects**.

Review the instructions and requirements in the Power Apps documentation to [add an existing component to a solution](/en-us/power-apps/maker/data-platform/create-solution#add-an-existing-component-to-a-solution).

### Add custom connectors to your solution

If your agent uses custom connectors, follow the steps in [Create custom connectors in solutions](/en-us/connectors/custom-connectors/customconnectorssolutions) and learn about known limitations.

Important

You must import custom connectors first, then the connection reference with the agent solution.

### Add Power Automate flows

When you use flows and environment variables, add the required objects for flows and environment variables.

1. [Open the solution explorer in Copilot Studio](authoring-solutions-overview#open-the-solution-explorer-in-copilot-studio).
2. Select the solution that contains your agent.
3. In the **Objects** pane, locate your workflows.
4. Select the three dots (**⋮**), select **Advanced**, and then select **Add required objects**.

### Add environment variables

To add environment variables, follow these steps:

1. [Open the solution explorer in Copilot Studio](authoring-solutions-overview#open-the-solution-explorer-in-copilot-studio).
2. Select the solution that contains your agent.
3. If the solution doesn't have environment variables, select **Add existing**, select **More**, and then select **Environment variable**.

    1. Select the required environment variables.
    2. Select **Next** and then select **Add**.
4. If the solution already has all the environment variables, select the three dots (**⋮**), select **Advanced**, and then select **Add required objects** to ensure the solution has all the dependencies.

### Customize components for managed solutions

To make components customizable in a managed solution, see [View and edit table managed properties](/en-us/power-platform/alm/managed-properties-alm#view-and-edit-table-managed-properties).

Ensure your environment allows customization before importing managed solutions. Verify your environment doesn't block customizations or unmanaged solutions. Learn more in [Blocked unmanaged customizations in Dataverse](/en-us/power-platform/alm/block-unmanaged-customizations).

## Export the solution with your agent

You export and import agents by exporting and importing the solutions that contain them from one environment to another.

To export the solution with your agent, follow these steps:

1. [Open the solution explorer in Copilot Studio](authoring-solutions-overview#open-the-solution-explorer-in-copilot-studio).
2. In the list of unmanaged solutions, select the solution that contains your agent.
3. Select **Export solution**. As in the Power Apps [export solutions](/en-us/power-apps/maker/data-platform/export-solutions) experience, the **Before you export** right pane appears.
4. The rest of the steps are the same as for exporting solutions in Power Apps. To finish [exporting the solution](/en-us/power-apps/maker/data-platform/export-solutions), follow the instructions and requirements in the Power Apps documentation.

Note

Exported agents might also appear in the plugin registry when published. No setup or migration action is required. Learn more in [Manage agent registry in Microsoft 365 admin center](/en-us/microsoft-365/admin/manage/agent-registry).

Important

If your agent has a large number of components (for example, more than 250 topics or more than 100 entities), see [Export using the standard harness](/en-us/power-apps/maker/data-platform/export-solutions#export-using-the-classic-experience).

## Import the solution with your agent

To import the solution with your agent into another environment, follow these steps:

1. In the target environment, [open the solution explorer in Copilot Studio](authoring-solutions-overview#open-the-solution-explorer-in-copilot-studio).
2. Select **Import solution**. As in the Power Apps [import solutions](/en-us/power-apps/maker/data-platform/import-update-export-solutions) experience, the **Import a solution** right pane appears.
3. The rest of the steps are the same as for importing solutions in Power Apps. To finish [importing the solution](/en-us/power-apps/maker/data-platform/import-update-export-solutions), follow the instructions and requirements in the Power Apps documentation.

If the import isn't successful, select **Download log file** to download an XML file that contains details about what caused the import to fail. The most common reason an import fails is that the solution doesn't contain some required components.

1. In the solution explorer, select the new imported solution from the list.
2. In the **Objects** pane, select **Agents**. Then select the agent's name to open the agent in Copilot Studio in a new tab.
3. Configure [user authentication](configuration-end-user-authentication) for the agent again.

Important

- You must [publish your imported agent](publication-fundamentals-publish-channels) before it can be shared.
- It might take up to 24 hours for your agent's icon to appear everywhere.

Note

Imported agents integrate with the Microsoft Copilot plugin registry automatically upon publishing. Admins can control agent visibility and permissions at the registry level.

## Export and import agents in Teams

In Microsoft Teams, you can export and import agents between individual teams by using the Power Apps Teams app.

For example, if you export a working agent from a Teams team (team A), and then import it into team B, you don't have to build it from scratch for team B.

Follow the instructions in [Export customizations from Dataverse for Teams](/en-us/powerapps/teams/import-solution-in-teams#export-customizations-from-dataverse-for-teams).

When selecting the customizations to export, select the agent you want to export. Use the filter on the side pane to only show agents for a specific team.

The agent is saved to the *Downloads* folder on your computer.

To import in Teams, follow the instructions in [Import customizations into Dataverse for Teams](/en-us/powerapps/teams/import-solution-in-teams#import-customizations-into-dataverse-for-teams).

Your agent appears in the Copilot Studio app in Teams, under the team you imported it into.

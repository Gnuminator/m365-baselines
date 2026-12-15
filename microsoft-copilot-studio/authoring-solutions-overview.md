---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-solutions-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "mMUPxGevlFuPvXH4zPftJeXGyAM="
last_modified: Fri, 04 Dec 2026 02:41:23 GMT
learn_updated_at: 2026-11-18T19:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-solutions-overview
sha256: fa3740fc18352bfa8d4fa5db8ea834e47c65b8991d561d36a05733a81908891e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create and manage solutions in Copilot Studio - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

When you create an agent in Copilot Studio, the agent is created within a Power Platform [solution](/en-us/power-platform/alm/solution-concepts-alm). You can create custom solutions to manage your agents across multiple [environments](/en-us/power-platform/admin/environments-overview), or for pipeline deployments and other application lifecycle management (ALM) scenarios.

You can view, export and import solutions, set your preferred or default environment, configure pipelines, and customize and manage your solutions directly in Microsoft Copilot Studio.

Solutions can be useful if you use [different environments for different purposes](/en-us/power-platform/admin/environments-overview), or you employ ring-deployment methodologies. For example, you might have an environment to test and validate agents, another environment to test agents for only a subset of users, and a production environment where you share agents with customers.

## Prerequisites

- The solution explorer in Copilot Studio inherits the security role privileges of the user. This means a user can only perform the solution-management tasks in Copilot Studio that they can perform in the Power Apps admin center. Ensure your users have the correct roles and permissions to manage solutions. Learn more about [configuring user security in an environment](/en-us/power-platform/admin/database-security).
- Familiarity with Power Apps [solution concepts](/en-us/power-platform/alm/solution-concepts-alm).

## View solutions in Copilot Studio

A solution acts as a "carrier" for your agents. When you create an agent, the agent is automatically added to a default solution, which you can change.

You can view the solution that contains your agent in the solution explorer in Copilot Studio.

You can access the solution used by a specific agent in a couple of ways:

- From the agent's overview page in Copilot Studio:

    1. In Copilot Studio, open the agent that you want to manage the solution for.
    2. Select the three dots (**…**) just below the environment name, next to **Settings**, and then select **View solution**.
- From the agent's settings in Copilot Studio:

    1. In Copilot Studio, open the agent that you want to manage the solution for.
    2. Select **Settings**, just below the environment name. You're taken to the settings page for the agent.
    3. On the **Agent details** or **Advanced** page, select **View solution**.

## Open the solution explorer in Copilot Studio

To go to the solution explorer in Copilot Studio:

1. Select the three dots (**…**) on the side bar.
2. Select **Solutions**.

You can also access the solutions explorer from your agent.

1. Go to your agent in Copilot Studio.
2. Select the three dots (**…**) just below the environment name, next to **Settings**.
3. Select **Import agent** or **Export agent**.

In either case, the solution explorer opens in a new browser tab.

## Manage solutions in Copilot Studio

You can perform all the usual solution-related tasks directly in Copilot Studio, such as adding or removing components, exporting, and importing solutions:

- Set your preferred solution
- Create a custom solution
- Import and export solutions
- Add components to an agent in a custom solution
- Upgrade or update a solution with an agent
- Remove an unmanaged layer from a managed agent
- Create and manage solution pipelines

Tip

Ignore instructions in the Power Apps documentation that tell you to sign in to Power Apps. If you're logged in to Copilot Studio, you don't need to go to Power Apps.

### Set your preferred solution

1. Open the solution explorer in Copilot Studio.
2. Select **Set preferred solution** on the top menu bar, above the list of solutions.
3. Choose the solution in which you want agents to be created, by default.

For more information on setting your preferred solution, see the [Power Apps documentation](/en-us/power-apps/maker/data-platform/preferred-solution).

### Create a custom solution

Copilot Studio agents are created in the default solution automatically. To export, import, and manage agents between environments, you need to create and use a custom solution.

1. Open the solution explorer in Copilot Studio.
2. Select **New solution**, and follow the instructions and requirements in the Power Apps documentation to [create a solution](/en-us/power-apps/maker/data-platform/create-solution).
3. The solution you created should open automatically. If it doesn't, return to the solution explorer and select your new custom solution.

### Import and export solutions

You can export and import the solutions that contain your agents from one environment to another.

Follow the steps at [Export and import solutions in Copilot Studio](authoring-solutions-import-export) for more details on how to use solutions to export and import agents.

### Add components to an agent in a custom solution

You might need to add components to your solution if you want to export an agent.

Follow the instructions and requirements in the Power Apps documentation to [add an existing component to a solution](/en-us/power-apps/maker/data-platform/create-solution#add-an-existing-component-to-a-solution).

### Upgrade or update a solution with an agent

Follow the instructions and requirements in the Power Apps documentation to [upgrade or update a solution](/en-us/powerapps/maker/common-data-service/update-solutions).

Note

You can't delete an agent that's part of a managed solution. To remove the agent, uninstall or update the solution that contains it.

For agents powered by the Microsoft Copilot harness, if the managed solution doesn't allow customizations of the agent, the agent opens as read-only. A **Read-only** status with a lock icon appears next to the agent name in the top menu bar. **Save** isn't available, and you can't add, change, or remove connected agents. This read-only experience might not be available in all environments yet.

To change a read-only agent, update it in the environment where you created it, and then import the updated solution into the target environment.

### Remove an unmanaged layer from a managed agent

Managed and unmanaged solutions exist at different levels in a Microsoft Dataverse environment. To learn more, go to the Power Apps documentation for [Solution layers](/en-us/powerapps/maker/common-data-service/solution-layers).

1. Open your solution.
2. Select **Agents**, and then select your agent in the list.
3. Select the three dots (**⋮**), select **Advanced**, and then select **See solution layers**.

    ![Screenshot of the See solution layers option under the Commands menu in Power Apps.](media/authoring-export-import-bots/export-solution-layers.png)
4. In the **Solution Layers** page, select the unmanaged layer, and then select **Remove unmanaged layer**.

### Create and manage solution pipelines

Solution pipelines are a feature of Power Platform that you can use to automate the deployment of solutions across environments.

1. Open the solution explorer in Copilot Studio.
2. Select **Pipelines** underneath the list of solutions.

Follow the instructions and requirements in the Power Apps documentation for [creating and managing pipelines](/en-us/power-platform/alm/pipelines).

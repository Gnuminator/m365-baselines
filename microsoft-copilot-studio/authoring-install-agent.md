---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-install-agent
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "fLVDXFk9dayX1UOUkDqXJ2pQCic="
last_modified: Fri, 04 Dec 2026 04:18:36 GMT
learn_updated_at: 2026-08-03T14:59:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-install-agent
sha256: 025e9355cca02fa048448e7ccdb370c8a1e3e200bc81f2c1a2d07f67d60c2297
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Install managed agents - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

Microsoft provides a catalog of managed agents you can browse and install from within Copilot Studio. These agents are complete solutions, prebuilt with everything you need to immediately connect to related services and provide autonomous capabilities to your users.

Important

Managed agents are designed to help you get started with a custom agent. You're responsible for assessing all safety and legal implications of using a managed agent and customizing it as appropriate for your business.

Organizations must assess specific legal and regulatory requirements when using managed agents, as they might not be suitable for all industries, scenarios, or use cases. Additionally, AI services must not be used in ways prohibited by applicable terms of service and relevant codes of conduct.

You can customize these agents by using add-ons that allow them to further specialize in a specific domain. Add-ons are packages of connections and capabilities unique to each managed agent solution.

You can see what managed agents are available for your current environment on the **Agents** page, under **Install a managed agent**. Select one to learn more about its capabilities and requirements.

Note

Read and understand the requirements of a managed agent or customization before installing it. Some managed agents or customizations walk you through configuration during installation, or might require the creation of components or configurations in other services. You can find these requirements in the agent's catalog page.

## Install a managed agent

1. In Copilot Studio, select the appropriate environment, and then go to the **Agents** page.
2. Under **Install a managed agent**, select the agent you want.
3. Select **Install** and complete the installation steps.
4. When the agent finishes installing, select **Open**.

    Note

    You can close the installation window while the agent installs. A banner appears to let you know when the installation completes.
5. Find your new agent on the **Agents** page.

## Customize managed agents with add-ons

Add-ons are unique to each managed agent. They allow you to adapt managed agents to your organization's specific needs through actions, connections, and more.

To install an add-on to a managed agent:

1. On the **Agents** page, select your agent.
2. On the **Overview** page, select **Customize**.
3. Select the customization you want to add.
4. Select **Install**.

    Before installation starts, a list of services the customization connects to appears. Services with a warning require authentication details to complete the connection.
5. Authenticate any connections with a warning. To authenticate, select the three dots (**…**) for each connection, and then select **Add new connection**. After providing the details, select **Create**. You can also add multiple connections, and then choose which connection the customization should use for a service.
6. When all the connections have a checkmark, select **Next**. The customization starts to install.
7. After installation completes, select **Open**.

    Note

    You can close the installation window while the customization installs. You can find and open the customization in the agent's **Overview** page.

    You can also check the status of an agent's installation. Go to Microsoft Power Apps, and then open the **Solutions** tab. The list includes all managed agents that started installing for the selected environment. For more information, see [View the history of a solution](/en-us/power-apps/maker/data-platform/solution-history) in the Power Apps documentation.

## Manage customizations

After installing a customization, you can view and manage its details, configuration, and content by selecting the customization in the agent's **Overview** page.

The customization screen shows the installation status and package version.

### Configuration

Some managed agents allow you to quickly access and manage related configurations in the connected service.

To open the configuration, select **Manage** in the **Configuration** panel.

### Contents

Contents includes the flows, knowledge, and topics that you add to a featured agent. You can filter the list by each content type.

Note

Currently, you can't modify add-on contents. By default, all contents are **On**.

---
source: https://learn.microsoft.com/microsoft-copilot-studio/admin-network-isolation-vnet
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aM78FtUWJGbypgLf+t/aIhhFVy4="
last_modified: Fri, 04 Dec 2026 04:29:20 GMT
learn_updated_at: 2026-10-07T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-network-isolation-vnet
sha256: dc35ff0048f936a14a21013c4a6c4a2c79c305fd30b603c8b492a3fd406727b9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Virtual Network support for agent calls to private endpoints - Microsoft Copilot Studio

When you use [Virtual Network support in a Power Platform environment](/en-us/power-platform/admin/vnet-support-overview), you can securely connect to and integrate Power Platform and Dataverse components with cloud services, or services hosted inside your private enterprise network, without exposing them to the public internet.

Copilot Studio integrates with Power Platform virtual networks over a private endpoint for these scenarios:

- Agents that retrieve keys from Azure Key Vault [over HTTP](authoring-http-node)
- Agents that send telemetry to a private endpoint-enabled instance of [Application Insights](advanced-bot-framework-composer-capture-telemetry)
- Agents that use a virtual network-supported connector (like the SQL Server connector) to get data from Azure SQL Server

If you set up a virtual network for a Power Platform environment and enable Copilot Studio to [capture telemetry with Application Insights](advanced-bot-framework-composer-capture-telemetry) or [make HTTP requests with your agent](authoring-http-node) over the virtual network, calls from Power Platform to Azure resources and Application Insights go through your private network.

## Prerequisites

- Your environment must be [a Managed Environment in Power Platform](/en-us/power-platform/admin/managed-environment-overview).
- You must have [Virtual Network support enabled for your Power Platform environment](/en-us/power-platform/admin/vnet-support-overview#enable-virtual-network-support-for-your-environment). Also see [Set up Virtual Network support for Power Platform](/en-us/power-platform/admin/vnet-support-setup-configure?tabs=new) to create virtual networks and delegate subnets that can connect between Azure resources and your Power Platform environment.
- You must be a Power Platform [tenant admin](/en-us/power-platform/admin/use-service-admin-role-manage-tenant) or have the [Environment Admin role](/en-us/power-platform/admin/environments-overview#environment-permissions).

## Enable virtual network support for your environment

To connect to services through a private endpoint, you must have [virtual network support enabled for Power Platform](/en-us/power-platform/admin/vnet-support-overview#enable-virtual-network-support-for-your-environment).

You can enable virtual network support manually by following the instructions at [Set up Virtual Network support for Power Platform](/en-us/power-platform/admin/vnet-support-setup-configure?tabs=new) to create virtual networks and delegate subnets that can connect between Azure resources and your Power Platform environment.

You can also use a prebuilt Azure Resource Manager (ARM) template to configure and connect your Power Platform environment with Azure and enable virtual network support:

1. Download the [ARM template from the Microsoft Copilot Studio samples repository on GitHub](https://github.com/microsoft/CopilotStudioSamples/tree/main/infrastructure/vnet-support).
2. Open PowerShell, connect to your Azure subscription, and deploy the template with the [`New-AzDeployment`] command(/powershell/module/az.resources/new-azdeployment#description) as follows:

    ```
    Connect-AzAccount -Subscription "<Azure subscription>"
    New-AzSubscriptionDeployment -Name "<name of deployment>" -TemplateFile "<template.json>" -Location "<Azure geo>"
    ```

    where:

    - **&lt;Azure subscription&gt;** is your subscription ID.
    - **&lt;name of deployment&gt;** is the name you want to give this deployment. The name can be anything you choose, but defaults to the template's filename if you leave it blank.
    - **&lt;template.json&gt;** is the path and filename of the template file.
    - **&lt;Azure geo&gt;** is the geographic region where you want the deployment management files to go, such as `West US`. The region doesn't control where the template creates the resources.

For more information about ARM templates and management, see [Deploy resources with ARM templates and Azure PowerShell](/en-us/azure/azure-resource-manager/templates/deploy-powershell).

Note

You only need to configure your virtual network by using either the ARM template or manually. You don't need to do both.

Review the overview about [Virtual Network support for Power Platform](/en-us/power-platform/admin/vnet-support-overview#enable-virtual-network-support-for-your-environment). Then, follow the instructions at [Set up Virtual Network support for Power Platform](/en-us/power-platform/admin/vnet-support-setup-configure?tabs=new) to create virtual networks and delegate subnets that can connect between Azure resources and your Power Platform environment.

## Retrieve keys from Azure Key Vault over HTTP

When you [set up a virtual network for your Power Platform environment](/en-us/power-platform/admin/vnet-support-setup-configure), you can configure your Copilot Studio agents to retrieve information from Azure resources by using HTTP calls.

First, set up a private link and endpoint for Azure Key Vault. After validating that the link is working, add an HTTP Request node from the agent's authoring canvas in Copilot Studio to connect to Key Vault.

### Set up a private link

Follow the instructions in [Integrate Key Vault with Azure Private Link](/en-us/azure/key-vault/general/private-link-service?tabs=portal) to:

- [Create a new key vault and establish a private link](/en-us/azure/key-vault/general/private-link-service?tabs=portal##create-a-new-key-vault-and-establish-a-private-link-connection) that scopes the link to your Azure subscription and the resource group where your Key Vault is located, or [Establish a private link connection to an existing key vault](/en-us/azure/key-vault/general/private-link-service?tabs=portal#establish-a-private-link-connection-to-an-existing-key-vault).
- [Validate that the private link to Key Vault is working](/en-us/azure/key-vault/general/private-link-service?tabs=portal#validate-that-the-private-link-connection-works).

Tip

If your endpoint isn't correct, review the instructions and related articles for private links and private endpoints in the [Diagnose private links configurations issues on Azure Key Vault](/en-us/azure/key-vault/general/private-link-diagnostics) article.

### Use HTTP Request nodes to connect over a private network

After you configure the private link to Key Vault, add an HTTP Request node to an agent in Copilot Studio to connect over the private network. Specify the connection details to the private endpoint in the node. When the agent reaches that node in the conversation, it makes the request and retrieves the information.

1. In Copilot Studio, on the top menu bar, select an environment where Virtual Network support is enabled.
2. Create or open an existing agent in that environment. If you create a new agent, you can skip the initial configuration steps in the conversational canvas.
3. With the agent open, create or modify a topic in the authoring canvas.
4. To add an HTTP request node to the topic, follow the instructions in [Make HTTP requests](authoring-http-node).
5. Use the following settings in the HTTP Request node:

    - **URL**: Enter the URL for your Azure Key Vault private endpoint, for example, `https://yourkeyvault.vault.azure.net/secrets?api-version=7.3`. Replace `yourkeyvault` with the name of your Key Vault.
    - **Method**: Select `GET` to retrieve secrets from Key Vault.

        - **Headers and body**: Select **Edit**.

        ![Screenshot of the HTTP request node in Copilot Studio, showing the initial configuration fields.](media/admin-network-isolation/http-request-node.png)
    - In **HTTP Request properties**, enter `Authorization` as the **Key**, and `Bearer <access-token>` as the **Value**, where *&lt;access-token&gt;* is your Azure access token.

        ![Screenshot of the HTTP request node, with the Headers and body section open for configuration.](media/admin-network-isolation/http-request-key.png)
6. Save the topic, and test that the node works by triggering the conversation in the agent's test canvas.

## Send telemetry to a private endpoint-enabled instance of Application Insights

When you [set up a virtual network for your Power Platform environment](/en-us/power-platform/admin/vnet-support-setup-configure), you can configure your Copilot Studio agents to send telemetry to a private endpoint-enabled instance of Application Insights. By doing this, you can monitor and analyze the performance and usage of your agents without exposing the data to the public internet.

First, set up a private link and endpoint for Application Insights. Then, after validating that the link is working, connect Copilot Studio to Application Insights and it sends telemetry data over the private link.

### Set up a private link

By using an [Azure Private Link to Azure Monitor](/en-us/azure/azure-monitor/logs/private-link-security), Copilot Studio can use your virtual network to send agent telemetry to Azure Monitor over a private IP address instead of a public IP address.

Azure Monitor is the backend data platform that collects and stores telemetry data, including Application Insights data.

Follow the instructions in [Configure private link for Azure Monitor](/en-us/azure/azure-monitor/logs/private-link-configure) and:

- [Create an Azure Monitor Private Link Scope (AMPLS)](/en-us/azure/azure-monitor/logs/private-link-configure#create-azure-monitor-private-link-scope-ampls) to scope the link to your Azure subscription and the resource group where your Azure Monitor resources are located.
- [Connect Application Insights component resources to the AMPLS](/en-us/azure/azure-monitor/logs/private-link-configure#connect-resources-to-the-ampls).
- [Create a private endpoint for the Application Insights resources you added to the scope](/en-us/azure/azure-monitor/logs/private-link-configure#connect-ampls-to-a-private-endpoint) that Copilot Studio can connect to in your virtual network and over your subnet. This endpoint sends telemetry data from the agent to the AMPLS.
- [Validate that the private link to Azure Monitor is working](/en-us/azure/azure-monitor/logs/private-link-configure#validate-the-private-endpoint-connection).

You can also [configure which networks can connect to resources in your AMPLS, without using a scope, in the **Network Isolation** page for your AMPLS](/en-us/azure/azure-monitor/logs/private-link-configure#configure-network-isolation-for-ampls). Directly configuring networks is useful if you have multiple virtual networks and want to restrict access to the AMPLS to only certain networks or subnets.

Tip

If your endpoint isn't correct, review the instructions and related articles for private links and private endpoints in the [Configure private link for Azure Monitor](/en-us/azure/azure-monitor/logs/private-link-configure) article.

### Connect Copilot Studio to Application Insights

After you set up the private link, you can connect Copilot Studio to Application Insights. It uses your virtual network to send telemetry data.

Follow the instructions in [Capture telemetry with Application Insights](/en-us/microsoft-copilot-studio/advanced-bot-framework-composer-capture-telemetry?tabs=webApp).

Important

Ensure you get the correct **Connection string** for the private endpoint-enabled Application Insights.

You can validate it's the correct resource by checking the values under **Resource group** and **Subscription** on the **Overview** section for Application Insights in the Azure portal.

Telemetry from Copilot Studio agents appears in the Application Insights resource you configured. You can use the **Live Metrics Stream** to see telemetry data in real time, or use the **Logs** section to query and analyze the data.

## Use virtual network-supported connectors to get data

When you [set up a virtual network for your Power Platform environment](/en-us/power-platform/admin/vnet-support-setup-configure), you can configure your Copilot Studio agents to use virtual network-supported connectors to connect to data and services over your private network.

You can [use any connector that has native support for virtual networks](/en-us/power-platform/admin/vnet-support-overview#supported-services).

By using virtual network-supported connections, you can securely connect to your cloud-hosted data sources, such as [Azure SQL](/en-us/azure/private-link/tutorial-private-endpoint-sql-portal#create-an-azure-sql-server-and-private-endpoint) or [SQL Server](/en-us/connectors/sql#virtual-network-support), over private endpoints without exposing them to the internet.

To add and configure the connector you want to use in a topic or tool, follow the instructions in [Use Power Platform connectors in Copilot Studio](advanced-connectors).

---
source: https://learn.microsoft.com/copilot/security/developer/create-agent-tool
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "1R3T0sD2TSLWC3rud7OykYXP/+4="
last_modified: Fri, 04 Dec 2026 16:55:24 GMT
learn_updated_at: 2026-06-04T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/developer/create-agent-tool
sha256: 512c8703766eed49ac8d337c66f85655c70096cd92dabd2c81f643f606b4390f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create an agent tool

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

Tools (skills) are the capabilities that the agent can use to perform specialized tasks or interact with external systems. Microsoft Security Copilot enables developers to configure agents with a set of predefined tools. Developers can author their own tools using the agent builder or the tools provided by Security Copilot in the Tool catalog. See, [Create Security Copilot Agent](create-agent-dev).

This article provides guidance to developers on how to create a tool using the agent builder. The tool can then be added to your agent to perform tasks.

## Supported tool types in agent builder

Developers can use the agent builder to author the following tools:

- **GPT**: Write a Generative-AI prompt to use Large Language Models (LLMs) capabilities to reason over natural language or data.
- **KQL**: Query a Kusto database with custom, parameterized Kusto Query Language (KQL) queries to return data.

To build custom plugins using API and MCP:

- API, see [API](../plugin-api)
- MCP, see [MCP](../plugin-mcp)

## Create tool

You can create the following tools on the **Configure your tool** page:

- GPT
- KQL

On the **Tool details** section:

- Choose the tool **Type** from the dropdown.
- Enter a unique **Display name** and **Description** to reference the tool.

Note

The Display name is the name referenced in the portal for display.

### Create a GPT tool

Write a Generative-AI prompt to use LLM capabilities to reason over natural language or data.

On the **Inputs** section:

- Enter a **Name**, **Description** and a **Default value** as input data for the tool.

On the **Settings** section:

- Choose the LLM **Model** from the dropdown.

    [![Image of how to create a GPT tool in Security Copilot](../media/gpt-tool.png)](../media/gpt-tool.png#lightbox)
- Choose the prompt template to be used for **Template type**:

    - **Default**: Enter the prompt instructions in the **Template** section. For your prompt, you can reference the inputs defined in **Inputs** field using double curly braces: `{{InputParameterName}}`.
    - **Template URL**: Enter a URL to a `.txt` file containing the prompt template.
    - **Package URL**: Enter the file path to a `.zip` file containing one or more template files and the path to the **Package template file** inside the package that defines the prompt.

### Create a KQL tool

Query a Kusto database with custom, parameterized Kusto Query Language (KQL) queries to return data.

On the **Inputs** section:

- Enter a **Name**, **Description**, and a **Default value** as input data for the tool.

On the **Settings** section:

- For the **Environment** field, select the system or environment where the query is executed.

The following fields are populated for each of the environment type:

**Defender**:

- Enter your KQL query in the **Template type** section. Alternatively, you can enter the **Template URL** link or a **Package URL**, which links to a zip file containing one or more KQL query template files and the path to the **Package template file** inside the package.

    [![Image of how to create a KQL tool in Defender environment in Security Copilot](../media/defender-setting.png)](../media/defender-setting.png#lightbox)
- In your template, you can reference the inputs defined in the **Inputs** section using double curly braces: `{{InputParameterName}}`.

**Sentinel**:

- Enter the **Tenant ID** associated with the Microsoft Sentinel workspace. This value is required to authenticate and run the query.
- Enter the **Subscription ID** associated with the Sentinel workspace. This value is required to authenticate and run the query.
- Specify the name of the **Azure resource** group that includes your Sentinel workspace.
- Enter the name of the **workspace** where your Sentinel data resides.
- The Template type is covered under Defender.

    [![Image of how to create a KQL tool in Sentinel environment in Security Copilot](../media/sentinel-setting.png)](../media/sentinel-setting.png#lightbox)

**Kusto**:

- Enter the full Azure Data Explorer **(Kusto)** cluster URL.
- Specify the **database** that contains the relevant tables for this tool.
- The Template type is covered under Defender.

    [![Image of how to create a KQL tool in Kusto environment in Security Copilot](../media/kusto-setting.png)](../media/kusto-setting.png#lightbox)

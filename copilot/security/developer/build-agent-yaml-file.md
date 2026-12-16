---
source: https://learn.microsoft.com/copilot/security/developer/build-agent-yaml-file
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "lBQO/mt57E+NphhNazFtPYCOAAY="
last_modified: Sat, 05 Dec 2026 12:00:48 GMT
learn_updated_at: 2026-06-04T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/developer/build-agent-yaml-file
sha256: ff2953c977b347d74e20cdf762c6edc0e82a52427f75737f825876523b1bc435
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Build Security Copilot agents by uploading a YAML

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

If you prefer not to use natural language prompts or the form-based Agent builder, you can define your agent by uploading a YAML manifest. This approach gives developers the flexibility to build the agent YAML in their development environment of choice.

This is best suited for developers who want to:

- Reuse existing configurations
- Manage agent definitions through iterations
- Work outside of UI-driven or conversational experiences

This article explains how to build an agent by creating and uploading a YAML manifest to Security Copilot.

## Steps to build and upload the agent YAML manifest

The steps to build and upload the YAML are as follows:

### Step 1: YAML manifest schema

To build a custom agent using a YAML file format and understand the required attributes, see [Agent Manifest](agent-manifest).

### Step 2: Create the manifest YAML

For a sample manifest YAML, see [Agent Manifest](agent-manifest). You can also build agents using MCP tools in the MCP-compatible IDE of choice and upload the agent YAML here.

### Step 3: Upload the YAML

You'll upload your custom agent YAML as follows:

- Select the card **Upload a YAML manifest**.
- Select **Upload**.

    [![Image of the Upload Agent YAML in Security Copilot](../media/upload-yaml-1.png)](../media/upload-yaml-1.png#lightbox)
- Select your **.yaml** file from the file explorer.
- After the file is uploaded, the agent builder dislays the components of the manifest file, including tools (skills) with its details and agent overview.

### Step 4: Toggle View code to see the YAML code

- Toggle **View code** to see the YAML manifest file. Toggle to switch to the form view.

    [![Image of the Agent YAML code view in Security Copilot](../media/upload-view-code.png)](../media/upload-view-code.png#lightbox)
- You can customize any parts of the agent from here such as updating the agent overview details.
- You can also open the Tools section to:

    - **Add Tool**: Add an existing tool from the Tool catalog.
    - **Create tool**: Create a new tool.

For more details and documentation on create tool, see [Tools](create-agent-tool).

- Alternatively, you can use the Chat interface to interact with your agent and its tools.

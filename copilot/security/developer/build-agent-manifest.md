---
source: https://learn.microsoft.com/copilot/security/developer/build-agent-manifest
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "EJaBrdu74icHdA20LQbw/YA69vM="
last_modified: Fri, 04 Dec 2026 11:16:33 GMT
learn_updated_at: 2026-06-04T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/developer/build-agent-manifest
sha256: ddfc8bac57b307cb7494c22238f7263b04899beef73c7ceeae905a62d9a56cdc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Build a Security Copilot agent using the YAML manifest

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

This article provides general guidance to developers on how-to build and upload your manifest YAML file to create an agent.

To try out the YAML samples, see [Sample Collections](build-agent-api-sample).

## Create and upload an agent manifest YAML

As a developer, the agent definitions you create are available for the Security Analysts to run and see the results.

To create your agent manifest, reference the attributes in the manifest, see [Agent manifest](agent-manifest). You can build the manifest using the sample provided.

If you're building an agent on your own, follow these steps to create and upload the YAML.

## Step 1: Create a tool (skill)

You can create a tool as follows:

1. Create a file called `http_manifest.yaml`.
2. You can add any of the predefined tools such as `API`, `KQL`, `GPT`, or `AGENT`.

- For `Format`: `GPT`, `API`, `KQL`

    - Under `Skills`: define name, description, inputs (if any), settings.
- For `Format`: `AGENT`

    - Provide other details such as:
        1. **Instructions** - You can add Natural Language (NL) directions to guide how the agent should execute tasks.
        2. **Child skills** (optional) - You can define the skills the agent could use to solve your business logic. When defined, agent uses the list of skills defined in this section to create a dynamic plan and execute it.

Refer to the manifest section on Format and settings, see [Settings](agent-manifest#settings-skillgroups-field).

## Step 2: Upload the YAML as a custom plugin

After adding a custom plugin to your YAML, you must upload the file.

### Prerequisites

Uploading a custom agent YAML is only available if an Owner configures Security Copilot to allow Owners and Contributors to add and manage custom plugins for everyone in the organization.

### Upload the plugin file

You can upload the YAML as follows:

1. Select the **Sources** icon on the prompt bar.
2. In **Manage plugins**, scroll down to the **Custom** section.

    ![Screenshot of Custom section of plugin.](../media/manage-plugin-custom.png)
3. Select, **Upload plugin**.
4. From the dropdown options, specify if you want to make the plugin available to just yourself or anyone in the organization. Then choose between adding a Security Copilot plugin or an OpenAI plugin.

    ![Screenshot that shows adding a plugin as an owner.](../media/add-plugin-admin.png)

    Note

    If you choose to make a plugin available to just yourself, a private tag is added to the plugin. If you choose the option of making it available to anyone in the organization, then the plugin will be available to all Security Copilot users.

### Choose a plugin type

You can choose the plugin type as follows:

1. Depending on the plugin you'd like to add, follow the corresponding steps:

# [Security Copilot plugin](#tab/securitycopilotplugin)
1. Select **Security Copilot plugin**.
    2. You can choose to upload a file or upload as a link.

        - To upload a file:

            1. Select the **Upload file** section.
            2. Select the file to upload, then select **Add**.
        - To upload a link:

            1. Turn on **Upload as a link** toggle.
            2. Paste a link to a YAML or JSON file.
            3. Specify the file type.
            4. Select **Add**.

# [OpenAI plugin](#tab/openaiplugin)
1. Select **Open AI plugin**.
    2. Add a link to the OpenAI plugin.
    3. Select **Add**.

---

### Complete plugin setup

You can complete setting up the plugin as follows:

1. After the plugin is successfully added, some plugins might need to be set up. You can also choose to set up the plugin later.
2. Provide the appropriate values for the settings fields, then select **Setup**.

    - After completing the setup steps, your plugin will be visible in the Custom section.
    - Select the **Show # more** option at the bottom of the screen.
    - Scroll down to find your plugin.
    - You must turn on the toggle.
    - You can close the **Manage sources** dialog.

Note

You need to complete the setup steps for the plugin to be available for use and appear in the **Custom** section. The uploaded YAML or manifest is published as an agent to Active agents only if the manifest YAML has an agent definition (`AgentDefinitions`) defined.

## Step 3: Check permissions

Security Copilot role controls what activities you have access to on the platform, such as configuring settings, assigning permissions, and performing tasks. Security Copilot roles are defined and managed within Copilot and only grant access to Security Copilot features. For detailed information on permissions, see [Permissions](custom-agent-overview#role-based-access-control-in-security-copilot).

## Step 4: Discover and configure the agent

To discover agents in Security Copilot, you must search by the value specified in the `DisplayName` field from the manifest.

The Copilot owner has the option to set up, configure, and enable agents for the workspace if not already installed.

## Step 5: Test the agent (plugin)

The simplest way to test the agent is to invoke it via the **System Capabilities** as follows:

1. If you're logged into the product, select the **Microsoft Security Copilot** link at the top-left of the navigation menu &gt; Home.
2. Select **Prompts** in the "How can Security Copilot help?" prompt bar.
3. Navigate to **See all system capabilities**.
4. Use the search bar to find and select your plugin. This fills in the search bar with the agent's name and the input parameters.
5. Select **submit prompt**. This runs the agent (it will probably take around 30 - 45 seconds).
6. The response should show you the results.
7. You can validate the agent performed its function calling loop by clicking the **Agent view** button at the top-right of the screen. This displays a **decision tree** the agent used to complete the task.

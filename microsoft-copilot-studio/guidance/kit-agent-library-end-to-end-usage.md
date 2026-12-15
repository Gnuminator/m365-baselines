---
source: https://learn.microsoft.com/microsoft-copilot-studio/guidance/kit-agent-library-end-to-end-usage
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NRKQqMOC+f70NmfYi9t6izqd7Gs="
last_modified: Fri, 04 Dec 2026 11:27:27 GMT
learn_updated_at: 2026-09-18T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/kit-agent-library-end-to-end-usage
sha256: 5d9860c5fc38cadfc63da6976a289005415f22177a3559f154b28fc2ba87b3ac
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# End-to-end usage of Agent Library in Copilot Agent Kit - Microsoft Copilot Studio

This article walks you through a complete workflow: discover a template, install it, configure the agent, and extend it with components.

## Step 1: Discover a template

1. In Copilot Agent Kit, go to **Agent Library**.
2. Use the **All** tab to see what templates and components are available.
3. Switch to the **Templates** tab to browse the catalog.
4. Use search and category filters to find a template that matches your scenario.
5. Select a template card to read the full description, included features, and setup instructions.

## Step 2: Install the template

For custom agent templates:

1. Select **Install** on the template details panel. This option is recommended because it imports the solution directly.
2. If you don't have install privileges, select **Download** and follow the manual import steps in [Import a custom agent template manually](kit-agent-library-custom-agent-templates#import-a-custom-agent-template-manually).
3. Configure any required connection references during installation.

Tip

Templates authored by your organization's admins follow the same install workflow as system templates. Look for the **"Custom"** chip on the card to identify organization-specific templates.

For declarative agent templates:

1. Choose your preferred path: **Customize & download**, **Use Agent Builder**, or **Build with VS Code**.
2. Download the template package and follow the setup guide.
3. Manually upload the downloaded `.zip` file to Teams.

## Step 3: Configure the agent

1. Open the installed agent in Copilot Studio (for custom agents) or in your chosen authoring tool (for declarative agents).
2. Review and customize the agent's instructions. Define persona, tone, behavior, and escalation paths.
3. Update knowledge sources. Connect to your organization's SharePoint sites, Dataverse tables, or external data.
4. Adjust topics and triggers. Modify conversation flows and trigger phrases to match your users' language.
5. Configure authentication if the agent needs to access user-specific data.

## Step 4: Extend the agent with components

1. Return to Agent Library and browse the available components.
2. Install the components you need.
3. Add the component collections to your agent through Agent Library or Copilot Studio settings.
4. Use the agent's instructions to orchestrate when and how components are invoked.
5. Test each component in the Copilot Studio test panel before publishing.

## Step 5: Test and publish the agent

1. In Copilot Studio, select **Test your agent** and verify that all topics, components, and connections work correctly.
2. Select **Publish**.
3. Verify end-to-end behavior in your target channel (Teams, webchat, or others).

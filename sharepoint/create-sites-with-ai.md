---
source: https://learn.microsoft.com/sharepoint/create-sites-with-ai
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "X2Zl4JEdtAm2HDS+2RpBM6QgpQI="
last_modified: Fri, 04 Dec 2026 19:27:10 GMT
learn_updated_at: 2026-10-24T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/create-sites-with-ai
sha256: db9647bd64b6fe4d2253cc5eac30a441a2eb74f801a32d2fc14a3d5a1a480e5e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create sites with AI - SharePoint in Microsoft 365

Copilot in Microsoft SharePoint makes it faster and easier to create SharePoint sites and solutions using natural language. Describe what you need, and Copilot in SharePoint recommends a structure—including pages, lists, libraries, and more. You can review and adjust the AI-generated plan through chat before anything is created. Once you approve the plan, your site is ready in minutes, complete with sample data.

Important

**Create sites with AI** is still in preview.

Key benefits of building sites with AI include:

- **Plan with AI:** Describe what you need and get a proposed build plan (no SharePoint expertise required).
- **Review before you build:** Edit the outline (pages, lists, libraries) before anything is created.
- **Fast execution:** After approval, Copilot in SharePoint creates the site and configures content based on the build plan.
- **Ongoing refinement:** After the site is created, continue to use Copilot in SharePoint to improve pages, organize content, and get answers.

Note

The site creation can take up to 15 minutes. Don't close the browser while creation is progressing.

## Prerequisites

Before you start, confirm the following prerequisites:

1. **Enable Copilot in SharePoint (preview)**: A SharePoint Administrator must enable the preview for your tenant. Your tenant must opt into the preview by using the **All Sites** or **Exclude Selected Sites** configuration. If you opt in by using the **Selected Sites** or **No Sites** configuration, users in your organization can't use this feature. For enablement steps and prerequisites, see [Get started with Copilot in SharePoint](/en-us/sharepoint/copilot-in-sharepoint-get-started).
2. Microsoft Copilot license. Users need an active Copilot license to create sites with AI.
3. Users must be allowed to create SharePoint sites in your organization. [To enable users create new sites, admins must enable self-service site creation.](/en-us/sharepoint/manage-site-creation#manage-site-creation-in-the-new-sharepoint-admin-center)

Note

If users aren't enabled for self-service site creation, SharePoint administrators can create sites with AI on behalf of users.

## Create a site with AI

The easiest way to start is to send a prompt that includes **create new site** to Copilot in SharePoint. Copilot uses the prompts to build the site.

Alternatively, for users with the [new SharePoint experience](/en-us/sharepoint/enable-new-sharepoint-experience):

1. Select [Build](https://support.microsoft.com/office/getting-started-with-build-in-sharepoint-cb17406a-59ea-488a-beb5-f8160af3ecb5) in the left navigation.
2. Describe what you want to build in the prompt box or select one of the suggested prompts.

    [![Screenshot of the Build button and chat box on the SharePoint Build.](sharepointonline/media/create-sites-with-ai/create-site.png)](sharepointonline/media/create-sites-with-ai/create-site.png#lightbox)

Copilot in SharePoint uses a planning mode that you can use to review the proposed site build plan and the visual outline of pages, lists, and libraries before execution. The process doesn't create any assets until you formally approve the plan. Follow these steps to build a site with AI:

### Step 1: Provide a natural language description

In the prompt box, enter a comprehensive description of the site you want to create. Copilot in SharePoint might ask follow-up questions to clarify your requirements.

*Example: “Create a site to help my team collaborate and track project progress.”*

You might be asked a few clarifying questions if more information is needed. Copilot in SharePoint might ask follow-up questions, such as:

“*What kind of projects does your team work on? (e.g., marketing campaigns, software development, event planning, etc.)?”*

*“Do you need to track tasks with deadlines and assignments, or is it more about tracking overall project status?”*

Based on your description and answers to the clarifying questions, Copilot in SharePoint proposes an outline as well as a plan that can include pages, lists, libraries, columns, and views. These clarifying questions are necessary because they help Copilot in SharePoint understand the purpose of your site and your specific requirements.

### Step 2: Review the proposed plan and outline

Review the proposed plan and outline presented in the previous step to make sure it meets your needs. The visual outline shows the structure and description of each proposed site component. The following screenshot shows an example of the visual outline.

[![Screenshot of the visual outline of a proposed site plan.](sharepointonline/media/create-sites-with-ai/outline.png)](sharepointonline/media/create-sites-with-ai/outline.png#lightbox)

To reopen the visual outline, ask Copilot in SharePoint to show it again.

### Step 3: Refine the build plan through chat

Use chat to answer clarifying questions and refine the plan. Refine the plan by adding or removing components, renaming pages, updating lists and library columns, and more. Some examples of how to refine your plans include:

- *“Add a column for time estimate on the Tasks list.”*
- *“Remove the Team overview page.”*

The plan and visual outline update as you make changes. Copilot doesn't create anything until you request creation and select **Confirm** on the confirmation card. If a component is missing, ask Copilot to add it. Copilot in SharePoint also surfaces recommendations to strengthen and enhance your solution, drawing on its understanding of common scenarios and what’s typically needed to support them.

### Step 4: Create the site

When you’re ready, send a **create** request in chat and select **Confirm**.

[![Screenshot of the Confirm button.](sharepointonline/media/create-sites-with-ai/build-it.png)](sharepointonline/media/create-sites-with-ai/build-it.png#lightbox)

During execution, Copilot in SharePoint will follow the plan to:

- Create the site.
- Configure navigation and settings.
- Create lists and libraries (columns, views, metadata).
- Create pages with sample content.
- Add sample documents and list items.

Execution can take up to 15 minutes to complete, depending on how many components are in your site. When execution completes, you’ll see a confirmation and a link to navigate to your new site.

### Step 5: Explore the new site and provided content

The new site includes sample content and structure, such as:

- **Pages** with sample content based on your scenario.
- **Libraries** with relevant names and columns and sample files.
- **Lists** with sample items so teams can understand the structure quickly.

### Step 6: Post-creation refinement

After your site is created, Copilot in SharePoint remains available to help you continue refining, iterating, and configuring the site. When you land on the site homepage, a **Finish site setup** panel appears. The panel:

- Provides a summary of what was created (pages, lists, libraries).
- Offers quick links to key site components.
- Recommends next steps such as sharing your site with others.

    [![Screenshot of the Finish site setup pane.](sharepointonline/media/create-sites-with-ai/screenshot-finish-site-setup-pane1.png)](sharepointonline/media/create-sites-with-ai/screenshot-finish-site-setup-pane1.png#lightbox)

## Unsupported scenarios

During the preview, some SharePoint features and integrations aren't available. If you ask Copilot in SharePoint for something that isn't supported, you'll likely get a response during the planning phase that it can't automatically complete the task. Copilot in SharePoint might suggest to complete it manually after creating the site. A few unsupported features include complex Power Automate flows, permission and sharing set up, column and row formatting, advanced web parts, and third-party integrations.

## Related information

- [Get started with Copilot in SharePoint](/en-us/sharepoint/copilot-in-sharepoint-get-started)

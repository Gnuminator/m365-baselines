---
source: https://learn.microsoft.com/sharepoint/copilot-skills-sharepoint-admin-centers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "yYidA+XhNnmKC6m64MgKuhNvHXc="
last_modified: Fri, 04 Dec 2026 02:39:32 GMT
learn_updated_at: 2026-08-18T21:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/copilot-skills-sharepoint-admin-centers
sha256: d26d1bc077e3cb68e2a13c405c3d0436a376b6b1f3a6ab8ff66cf1159ff82eec
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Copilot skills in the SharePoint admin center - SharePoint in Microsoft 365

Copilot in the SharePoint admin center uses generative AI to make you more productive by simplifying administration of SharePoint and OneDrive. It helps you focus on more strategic priorities. Copilot skills in the SharePoint admin center provide natural language interactions, contextual guidance, and proactive suggestions.

You can use Copilot to help manage your organization and focus on what's important. Try using the prepopulated prompt options in the Copilot pane for the best results. Or, try using Voice input controls to dictate your question.

The following sections describe what you can do with Copilot in the SharePoint admin center.

Note

To maintain your security and privacy, Copilot doesn't make any configuration changes on your behalf.

## Prerequisites

You must have a Microsoft 365 subscription that includes SharePoint and a license for Microsoft Copilot (see [License options for Microsoft Copilot](/en-us/microsoft-365/copilot/microsoft-365-copilot-licensing)).

For more information, see [Prerequisites for SharePoint Advanced Management](sharepoint-advanced-management-prerequisites).

## Get started with Copilot in the SharePoint admin center

To use Copilot in the SharePoint admin center, follow these steps:

1. Sign in to the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219).
2. Select the **Copilot** button in the upper right shell to launch Copilot in the SharePoint admin center.

### Get step-by-step guidance with Copilot

Copilot can walk you through the exact steps required to complete common admin tasks. For example, you can ask questions like "How can I find sites that are potentially over-permissioned?"

Copilot recommends clear, sequential instructions to guide you from start to finish. It first runs the site permissions report for your organization, then runs activity-based reports, and finally initiates site access reviews for site owners to review and remediate their sites.

![Screenshot showing Copilot in the SharePoint admin center providing step-by-step guidance for finding over-permissioned sites with sequential instructions.](sharepointonline/media/copilot-skills/step-by-step-copilot-skills.png)

### Multi-criteria site search

Copilot can help you find sites by querying on multiple conditions at once. For example, you can type a query like "Find sites created in the last month that are shared externally."

Copilot generates a filtered list of sites based on your criteria. In this case, the list includes sites that were created last month and that are shared externally. You can then ask for more details or apply more filters to refine your results.

[![Screenshot showing Copilot in the SharePoint admin center displaying multi-criteria site search results with filtered list of sites that are inactive and shared externally.](sharepointonline/media/copilot-skills/multi-criteria-site-search.png)](sharepointonline/media/copilot-skills/multi-criteria-site-search.png#lightbox)

### Getting details about a specific site

You can ask Copilot to show you details about a specific site right in the chat. For example, you can type a query like "Show details about the site `site_name`."

Copilot returns details about the specific site, including site name, URL, creation date, creator, external sharing status, sensitivity labels, storage status, template, and site ID.

[![Screenshot showing Copilot in SharePoint admin center providing details about a specific site including site name, URL, creation date, creator, external sharing status, sensitivity labels, storage status, template, and site ID.](sharepointonline/media/copilot-skills/site-details.png)](sharepointonline/media/copilot-skills/site-details.png#lightbox)

## Voice input controls for Copilot in the SharePoint admin center

Voice input enables you to dictate queries into Copilot, improving accessibility and ease of use. When you use voice input with Copilot, the transcribed text appears in the Copilot chat box in real time, where you can review and edit it before submitting to Copilot.

### How to use the voice input feature

1. In the SharePoint admin center, with Copilot open, select the microphone in your chat window. The first time, you're prompted to grant permission in your browser window.

    [![Screenshot showing first use of voice in Copilot in the SharePoint admin center.](sharepointonline/media/copilot-skills/copilot-microphone-first-use.png)](sharepointonline/media/copilot-skills/copilot-microphone-first-use.png#lightbox)
2. With the microphone on, speak your query and see the transcription in the Copilot chat experience. You can modify the text during and after audio capture, and then submit your query when you're ready.

    [![Screenshot showing the Copilot experience using a transcribed query.](sharepointonline/media/copilot-skills/copilot-voice-query-experience.png)](sharepointonline/media/copilot-skills/copilot-voice-query-experience.png#lightbox)

    Copilot automatically stops transcribing if no audio is detected.

## Frequently asked questions

### How do I enable Copilot in the SharePoint admin center?

Copilot is automatically enabled for customers whose subscriptions include SharePoint and Microsoft Copilot.

### How do I disable Copilot in the SharePoint admin center?

To disable Copilot in the SharePoint admin center, set up a custom security group called `CopilotForM365AdminExclude`, and then add the administrators you don't want to have the Copilot experience. Once the group is configured, the Copilot experience is automatically disabled for those users.

### Which admin roles can use Copilot in the SharePoint admin center?

The feature is available to SharePoint administrators. Copilot in the SharePoint admin center respects role-based access controls and only shows information and controls that the user has access to. Copilot doesn't make any configuration changes on your behalf.

### Does Copilot in the SharePoint admin center support audit logging?

Yes. Copilot in the SharePoint admin center aligns with Microsoft's commitment to providing enterprise-grade compliance capabilities for all Copilot products. These capabilities include features such as auditing, eDiscovery, legal hold, and data retention controls.

### How much does Copilot in the SharePoint admin center cost?

This feature is included with a Microsoft Copilot license. When you purchase and assign Microsoft Copilot licenses for your tenant, admin users who have a Copilot license can use Copilot in the SharePoint admin center.

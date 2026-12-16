---
source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "tnl/kFPJ2uEgkkUPR23JaGIQtuQ="
last_modified: Mon, 14 Dec 2026 18:43:42 GMT
learn_updated_at: 2026-12-14T18:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
sha256: a005594cd95cef21e26b8909f7a82d69885d93a7f434ff4e1d178476be64d63d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Copilot - Service Descriptions

[Microsoft Copilot](https://www.microsoft.com/microsoft-365/blog/2023/03/16/introducing-microsoft-365-copilot-a-whole-new-way-to-work/) is an AI-powered productivity tool that uses large language models (LLMs) and integrates your data with the Microsoft Graph and Microsoft 365 apps and services. It works alongside popular Microsoft 365 apps such as Word, Excel, PowerPoint, Outlook, Teams, and more. Microsoft Copilot provides real-time intelligent assistance, enabling users to enhance their creativity, productivity, and skills.

## Available plan

Microsoft 365 Copilot is an add-on plan with [specific licensing prerequisites](https://www.microsoft.com/licensing/terms/productoffering/Microsoft365/EAEAS#clause-2213-h3-1). To learn more, refer to [License Options for Microsoft 365 Copilot](/en-us/copilot/microsoft-365/microsoft-365-copilot-licensing).

Detailed plan information for subscriptions that enable users for Microsoft Copilot is available through the [Microsoft 365 Business plan comparison](https://aka.ms/M365BusinessPlans), [Microsoft 365 Enterprise plan comparison](https://aka.ms/M365EnterprisePlans), and [Microsoft 365 Government plan comparison](https://aka.ms/M365GovernmentPlans).

## Feature availability

The table below shows **availability as of the last update date** for the Service Description (visible at the bottom of this page). Feature launch timelines across cloud environments, where available, can be found in the public [Microsoft 365 Roadmap](https://www.microsoft.com/microsoft-365/roadmap).

| Feature | Commercial/Worldwide | GCC | GCCH | DoD |
| --- | --- | --- | --- | --- |
| **Grounding** |  |  |  |  |
| [Web data, referenced files, uploaded files](/en-us/microsoft-365/copilot/manage-public-web-access), referenced files, uploaded files | Yes | Yes^1^ | Yes^1^ | Yes^1^ |
| [Work data and organizational context](/en-us/microsoft-365/copilot/microsoft-365-copilot-overview)^2^ | Yes | Yes | Yes | Yes |
| **Microsoft Copilot app^3^** |  |  |  |  |
| [Chat](https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-microsoft-365-copilot-chat) | Yes | Yes | Yes | Yes |
| [Copilot Search](https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-search-in-the-microsoft-365-copilot-app)^3^ | Yes | Yes | Yes | Yes |
| [Copilot Notebooks](https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-microsoft-365-copilot-notebooks)^2^ | Yes | Yes | Yes | Yes |
| [Pages](https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-microsoft-365-copilot-pages) | Yes | Yes | Yes | Yes |
| [Create](https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-create-in-the-microsoft-365-copilot-app)^3^ | Yes | Yes | Yes | Not currently available |
| [Researcher](https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-researcher-in-microsoft-365-copilot)^2^ | Yes | Yes | Yes | Not currently available |
| [Analyst](https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-analyst-in-microsoft-365-copilot)^2^ | Yes | Yes | Yes | Yes |
| [Word, Excel, and PowerPoint Agents](https://support.microsoft.com/topic/get-started-with-word-excel-and-powerpoint-agents-in-microsoft-365-copilot-76691f5e-bb19-4029-a34d-33a00e0a0c4f) | Yes | Not currently available | Not currently available | Not currently available |
| [Copilot Prompt Gallery](/en-us/microsoft-365/copilot/copilot-prompt-gallery) | Yes | Yes | Yes | Not currently available |
| [Scheduled Prompts](/en-us/microsoft-365/copilot/scheduled-prompts) | Yes | Not currently available | Not currently available | Not currently available |
| **Copilot in Microsoft 365 Apps** |  |  |  |  |
| [Copilot in Outlook](https://support.microsoft.com/Outlook/copilot-outlook/chat-with-copilot-in-outlook) | Yes | Yes^4^ | Yes^4^ | Yes^4^ |
| [Copilot Chat in Word, Excel, PowerPoint, and OneNote](https://support.microsoft.com/Microsoft-365-Copilot/how-copilot-chat-works-in-microsoft-365-apps)^5^ | Yes | Yes^5^ | Yes^5^ | Yes^5^ |
| [Edit with Copilot in Word, Excel, PowerPoint, and OneNote](https://support.microsoft.com/office/copilot-frontier/get-started-editing-with-copilot-in-office)^2^ | Yes | Not currently available | Not currently available | Not currently available |
| [Copilot in Teams (Chat, Channel, Meetings)](/en-us/microsoftteams/copilot-ai-agents-overview) | Yes | Yes | Not currently available | Yes |
| **Copilot in Edge** |  |  |  |  |
| Copilot in Edge Sidepane | Yes | Not currently available | Not currently available | Not currently available |
| [Copilot in New Tab Page](https://support.microsoft.com/Microsoft-365-Copilot/how-copilot-chat-works-in-microsoft-365-apps)^6^ | Yes | Not currently available | Not currently available | Not currently available |
| **Copilot in SharePoint & OneDrive** |  |  |  |  |
| [Copilot in SharePoint](https://support.microsoft.com/office/microsoft-365-copilot-in-sharepoint-help-learning-44e981e7-dcef-4422-977d-967f3dcfe796) | Yes | Yes | Not currently available | Yes |
| [SharePoint agents](https://support.microsoft.com/office/get-started-with-agents-in-sharepoint-69e2faf9-2c1e-4baa-8305-23e625021bcf) | Yes | Yes | Not currently available | Yes |
| **Agents & extensibility^6^** |  |  |  |  |
| [Declarative agents](/en-us/microsoft-365/copilot/extensibility/overview-declarative-agent) | Yes | Yes | Yes^7^ | Not currently available |
| [Agent Builder](/en-us/microsoft-365/copilot/extensibility/agent-builder-build-agents) | Yes | Yes | Yes | Not currently available |
| [Microsoft 365 Copilot Connectors](/en-us/microsoft-365/copilot/connectors/overview) | Yes | Yes^8^ | Yes^8^ | Yes^8^ |
| Power Platform Connectors^9^ | Yes | Yes | Not currently available | Not currently available |
| **Security & insights** |  |  |  |  |
| [Enterprise Data Protection (EDP)](/en-us/microsoft-365/copilot/enterprise-data-protection) | Yes | Yes | Yes | Yes |
| [Microsoft Purview controls for Microsoft Copilot & Copilot chat](/en-us/purview/ai-microsoft-purview)^10^ | Yes | Yes | Yes | Yes |
| [Copilot Analytics in Viva Insights](/en-us/viva/insights/copilot-analytics-introduction) | Yes | Yes^11^ | Not currently available | Not currently available |

^1^**Web grounding:** Web grounding isn't enabled by default for government clouds. For more information on web grounding, see [Data, privacy, and security for web queries in Copilot for Microsoft 365](/en-us/microsoft-365/copilot/manage-public-web-access).^2^**Microsoft 365 Copilot (Premium) features:** A Microsoft 365 Copilot license is required to access this feature.^3^**Microsoft Copilot App:** AI-powered features in the Search and Create modules are only available with a Microsoft 365 Copilot license. The Microsoft Copilot app isn't available as a Mac desktop app for GCC/GCCH/DoD cloud environments.^4^**Copilot in Outlook:** Schedule with Copilot and Themes by Copilot scenarios are not yet available in GCC, GCCH, or DOD.^5^**Copilot Chat in Word, Excel, PowerPoint, and OneNote:** Available for M365 Copilot (Basic) and M365 Copilot (Premium) users. Copilot Chat is currently not available in Web apps for M365 Copilot (Basic) users in GCC, GCC-High and DoD. Copilot's ability to analyze structured Excel data is impacted until Edit with Copilot in Excel is released in GCC, GCC-High and DoD.^6^**Agents & extensibility:** For more information, see [Known Issues in Microsoft Copilot Extensibility](/en-us/microsoft-365/copilot/extensibility/known-issues).^7^**Declarative agents:** GCC-High currently only supports declarative agents created using Agent Builder and those published via admin controls.^8^**Microsoft 365 Copilot Connectors:** External connections and partner connectors aren't enabled by default for government clouds.^9^**Power Platform Connectors:** Power Platform licenses aren't included with Microsoft 365 Copilot. [Learn more about Power Platform licensing](/en-us/power-platform/admin/pricing-billing-skus).^10^**Microsoft Purview controls:** Requires license for Microsoft Purview, available as part of Microsoft 365 G3/G5 or as a standalone. Insider Risk Management isn't currently available for GCC-High.^11^**Copilot Analytics in Viva Insights:** A limited set of core metrics is currently available in GCC.

## Learn more

For more information about Microsoft Copilot, check out the following resources:

- [Get admin documentation on Copilot for Microsoft](/en-us/microsoft-365-copilot/).
- [Learn about Microsoft Copilot through this video playlist](https://aka.ms/M365CopilotMechanics).
- [Tips for driving adoption of Microsoft Copilot on our Adoption hub](https://adoption.microsoft.com/Copilot/).

## Messaging

To stay informed of upcoming changes, including new and changed features, planned maintenance, or other important announcements, visit the [Message center](/en-us/microsoft-365/admin/manage/message-center).

## Licensing terms

For licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/).

## Accessibility

Microsoft remains committed to the security of your data and the [accessibility](https://www.microsoft.com/en-in/trust-center/compliance/accessibility) of our services. For more information, see the [Microsoft Trust Center](https://www.microsoft.com/en-in/trust-center) and the [Office Accessibility Center](https://support.office.com/article/ecab0fcf-d143-4fe8-a2ff-6cd596bddc6d).

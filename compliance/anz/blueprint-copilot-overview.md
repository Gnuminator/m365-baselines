---
source: https://learn.microsoft.com/compliance/anz/blueprint-copilot-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YeWhKwlR2YMoCZI8jdjA+qxWGbg="
last_modified: Fri, 04 Dec 2026 23:17:53 GMT
learn_updated_at: 2026-09-11T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/blueprint-copilot-overview
sha256: 9f6b2eddb7bb88d632ccb42ab31f84b50d8129dc3e992ce61bf0be807a114099
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Copilot configuration planning guide overview

## Introduction

[Microsoft Copilot](https://www.microsoft.com/microsoft-365/copilot) is a strategic suite of AI-powered capabilities embedded within Microsoft’s Modern Work solutions. It's designed to support the evolving needs of public sector and other regulated organizations. At the forefront is Microsoft Copilot, which integrates generative AI into core productivity tools such as Word, Excel, PowerPoint, Outlook, and Teams. These tools enable users to streamline document creation, enhance data analysis, and improve communication workflows. They free up time for higher-value, citizen-focused work. Complementing this capability is Microsoft Copilot Chat (Copilot Chat), a secure, conversational interface that allows users to interact with their data and systems using natural language. Copilot Chat offers an exceptional method for searching the Internet and analyzing web-based information by utilizing the secure framework of Microsoft Copilot. Together, these tools empower agencies to deliver more responsive, efficient, and transparent public services.

This configuration planning guide addresses the considerations necessary for the successful deployment of Microsoft Copilot within a sensitive operational framework. It offers a comprehensive overview of the service architecture and essential integration considerations for a sensitive environment. This guidance assumes access to Microsoft Copilot subscription licensing and Microsoft 365 Enterprise E5, in alignment with the [Australian Signals Directorate (ASD) Blueprint for Secure Cloud](https://blueprint.asd.gov.au/) configuration guidance for Microsoft 365.

### Microsoft Copilot

[Microsoft Copilot](/en-us/copilot/microsoft-365/) provides users with a generative AI-powered assistant that interacts in natural language to streamline your workflow. Examples include:

- Summarizing emails and documents,
- Providing recaps of meetings,
- Creating new content, and
- Answering questions, among other capabilities, integrated directly into the everyday Microsoft 365 applications (Office) such as Word, Excel, and Outlook. Copilot provides a natural language interface onto a sophisticated AI assistant within Office, built within the constraints of [Microsoft’s AI Principles](https://www.microsoft.com/ai/responsible-ai).

![An image that shows the AI principles.](../media/blueprint-responsible.png)

### Microsoft Copilot Chat (Copilot Chat)

Complementing Microsoft Copilot is [Copilot Chat](https://www.microsoft.com/microsoft-365/copilot/chat), a secure, conversational interface that allows users to interact with their data and systems using natural language. Copilot Chat offers a transformative alternative to traditional web searching in the federal government context by enabling staff to retrieve information, insights, and guidance through secure, natural language interactions. Unlike conventional search engines, it can synthesize documents, policies, and datasets - providing tailored, context-aware answers without leaving the workflow and without the need for extensive navigating of search links, which can expose staff to misinformation and disinformation and can take significant time. The ability to ask specific questions and get the answer with the required references to validate better aligns with government’s *need to know* principles, especially when performing web searches. Copilot Chat uses the same architectural components of the Microsoft Copilot service, adhering to the highest security standards. Copilot Chat operates within a robust security framework, safeguarding sensitive data while providing powerful AI-driven assistance, all in the context of Microsoft’s AI Principles.

## IRAP assessed productivity service

An Australian Government Protected Infosec Registered Assessors Program (IRAP) assessment of Microsoft 365 with Microsoft Copilot is in the scope of assessed services and is available at [Microsoft Service Trust Portal](https://servicetrust.microsoft.com/Viewpage/AustraliaIRAP). Microsoft 365 (Copilot included) is assessed to store information at the *Protected* level and is the highest level of security assessment applicable to a public cloud service in Australia. However, as with any new service deployed into a sensitive environment, introducing Copilot requires some specific configuration. Copilot Chat is a subset of the Microsoft Copilot service, as described in the [architecture](blueprint-copilot-servicecom#service-architecture-and-information-flow), and is also covered by the same IRAP assessment.

## AI service responsibility model for sensitive and regulated agencies

Copilot enhances productivity by offering intelligent, context-aware assistance within the familiar Office environment. However, Copilot isn't a replacement for human judgment or expertise. It's a tool to augment and support users, not to make decisions independently. It also doesn't operate outside the secure and compliant framework established by Microsoft 365, ensuring that all interactions remain within the bounds of organizational policies and data protection standards.

| **Copilot is…** | **Copilot is not…** |
| --- | --- |
| Your AI assistant | Your AI replacement |
| Human controlled | An independent coworker |
| Boosting your productivity | Eliminating your role |
| Drafting content | Selecting *Send* or *Save*, without your explicit instruction |
| Helping you to find answers | Automated decision making |
| Enriched by your content | Trained on your data |
| Ready-to-go | An app dev component |
| An AI system | An AI model |

When you consider integrating Microsoft Copilot, evaluate it within the context of the Microsoft [AI Shared Responsibility Model](/en-us/azure/security/fundamentals/shared-responsibility-ai). The model covers:

- **Customer responsibility**: You solely address these items. Microsoft doesn't have a responsibility to address these components.
- **Microsoft responsibility**: Microsoft solely addresses these items. You don't have a responsibility to address these components.
- **Shared responsibility**: For items of shared responsibility in this model, you're responsible for configuring the service to meet your specific needs, while Microsoft ensures the platform’s integrity and enforces the customer configured controls. You're responsible for nontechnical aspects of these items, such as adopting and adapting policies and procedures, establishing recurring patterns and practices, and making decisions about the configurations to apply.

This approach mirrors the considerations made for other cloud services across Infrastructure, Platform, and Software as a Service models. AI services have a similar distinction, and the due considerations and focus of a consumer of such services should be similarly informed.

Microsoft compliance with these requirements is demonstrated by the Microsoft 365 [IRAP assessment report](https://servicetrust.microsoft.com/Viewpage/AustraliaIRAP), ensuring that Microsoft Copilot operates within the established data security and compliance parameters of the Microsoft 365 environment.

You can better understand the specific [architecture of Microsoft Copilot and Copilot Chat](blueprint-copilot-servicecom#service-architecture-and-information-flow) in this context, as Microsoft Copilot is a Software-as-a-Service (SaaS) product seamlessly embedded within Microsoft 365.

## Customer responsibilities

### Customer user enablement and training accountability

Within the AI Shared Responsibility Model, customers have **full responsibility** for user enablement and training accountability.

As with any new technology, effective training is essential to enable users to understand and confidently apply generative AI in the flow of their work. Good training reduces the chance of errors or inappropriate user behavior and ensures the AI-assisted outputs are fit for purpose. Microsoft developed the [Microsoft Copilot Skilling Center](https://adoption.microsoft.com/copilot/skilling-center/) to assist with user training needs.

For more information about initiating the appropriate change management, adoption, and user training for IT professionals, see the various courses available at [Microsoft Training](/en-us/training/browse/?products=microsoft-365-copilot%2Cmicrosoft-365-copilot-chat%2Cms-copilot&amp;expanded=m365) and [Product documentation](/en-us/copilot/microsoft-365/). Agents can also transform the productivity landscape with a department and [extensibility](/en-us/microsoft-365-copilot/extensibility/) should be an integral part of every IT enablement conversation.

For information on how to plan a Microsoft Copilot rollout, consider [adoption guidance for Leaders](https://aka.ms/Copilot/ImplementationSummaryGuide). Success Kits for both [Microsoft Copilot](https://adoption.microsoft.com/copilot/) and [Copilot Chat](https://adoption.microsoft.com/copilot-chat) are available, with specific guidance on how to drive agent adoption. Guidance on the use of [Copilot Scenario Framework (CSF)](https://aka.ms/CopilotScenarioFramework) using the [Modern Collaboration Architecture (MOCA)](https://aka.ms/moca) can guide alignment to the agency’s use of the Microsoft 365 tools.

#### Usage policy, admin controls

Within the AI Shared Responsibility Model, customers have **full responsibility** for usage policy and the application of admin controls.

Individual organizations need to establish a usage policy that fits their legal, contractual, and regulatory frameworks, work patterns, and stakeholder expectations. Consider factors such as:

- Internal use expectations versus guests
- Use in the creation of external communications
- Acceptance of AI involvement in personalized interactions
- Stakeholder demographics

This configuration planning guide focuses on admin controls. For more information, see the [recommended configuration](/en-us/compliance/anz/blueprint-copilot-recconfig) article.

## Shared responsibility

### Identity, device, and access management

Within the AI Shared Responsibility Model, identity, device, and access management are shared responsibilities.

Microsoft Copilot is designed to integrate seamlessly with the existing identity, device, and access management configurations within a customer’s Microsoft 365 environment. This guide focuses on additional controls specific to Microsoft Copilot and highlights existing controls that are relevant for organizations implementing Microsoft Copilot.

For further configuration guidance in the deployment of a sensitive Microsoft 365 environment, consult the [ASD Blueprint for Secure Cloud](https://blueprint.asd.gov.au/) that offers comprehensive recommendations and protocols for secure configuration.

### Data governance

Within the AI Shared Responsibility Model, data governance is a **shared responsibility**. Effective data governance is essential for managing knowledge and information, enhancing discoverability, and boosting productivity within any organization that is undergoing digital transformation. This document outlines the crucial data governance mechanisms and practices that are integral to the successful implementation of Microsoft Copilot.

For more information on data governance within the broader Microsoft 365 ecosystem, see:

- [Microsoft Purview Information Protection Guide for Australian Government compliance with PSPF](pspf-overview)
- [SharePoint Advanced Management (SAM)](/en-us/sharepoint/get-ready-copilot-sharepoint-advanced-management) and [features in Microsoft 365 Copilot licenses](/en-us/sharepoint/advanced-management)

### Copilot extensibility

### AI plugin and data connections

Within the AI Shared Responsibility Model, plugins and data connections are a **shared responsibility**. Connectors and plugins enable you to broaden the capabilities of Microsoft Copilot, allowing it to interface with systems and data beyond your Microsoft 365 environment. Therefore, you need to consider both the responsibility to manage the risks with using external data and systems, and the integration itself, as these might be Microsoft developed, customer developed, or non-Microsoft in origin. You're responsible for any non-Microsoft or custom developed connectors and plugins.

IT professionals should become acquainted with [Microsoft Copilot extensibility](/en-us/microsoft-365-copilot/extensibility/) options and architectures.

Plugins, such as Bing, differ from connectors in that they operate in real-time to augment Copilot with new abilities and insights. For a more detailed description of plugins and connectors, see [Service components](blueprint-copilot-servicecom).

#### Agents

Within the AI Shared Responsibility Model, agents are a **shared responsibility**. [Copilot agents](/en-us/microsoft-365-copilot/extensibility/ecosystem) are specialized AI assistants that enhance the capabilities of Copilot by adding specialized skills and knowledge while automating specific tasks. These agents can handle a wide range of tasks, from simple, mundane activities to complex, multistep business processes. They're designed to work seamlessly with Microsoft 365 applications, providing users with real-time information and insights, and helping to streamline business processes. They can interact with external data sources, both in the cloud and on-premises with the help of connectors.

---
source: https://learn.microsoft.com/copilot/manage/use-case-classification-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "YgZ0johVINHxIU/FIbWBif7GYaM="
last_modified: Fri, 04 Dec 2026 04:21:47 GMT
learn_updated_at: 2026-11-18T21:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/use-case-classification-overview
sha256: 2e2172141360bcb174ba7df9115d340b70c7dc6551e85b48731cdb4b7189a359
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use case classification overview

Important

This feature is part of the [Frontier preview program](/en-us/microsoft-agent-365/admin/business-use-case-for-agents#how-classifications-are-assigned). Frontier connects you directly with Microsoft's latest AI innovations. Frontier previews are subject to the existing preview terms of your customer agreements. As these features are still in development, their availability and capabilities might change over time.

Note

This article describes use case classification for activity in Microsoft products such as Microsoft 365, Copilot, and Cowork. For use case classification of agent sessions in Microsoft Agent 365, see [Understand business use cases for agents in the Microsoft 365 admin center (Frontier)](/en-us/microsoft-agent-365/admin/business-use-case-for-agents).

Use case classification is an AI-based capability in Microsoft Frontier that identifies and classifies the use cases people commonly work on (for example, go-to-market planning, project scheduling, or executive summary writing) based on their activity in Microsoft 365, Copilot, Copilot agents, Cowork, and other Microsoft AI experiences.

Use case classification uses signals from a user's work activity to classify that activity against a built-in taxonomy of use cases. The resulting use case data is shared with these products to provide personalized experiences and aggregated insights.

## How use case data is used

Use case classification helps users understand their own activity, and it helps Copilot and other AI experiences recommend personalized prompts, workflows, and learning content that fit the work people do. At the organizational level, aggregated insights help leaders understand AI usage and costs across their organization, including which use cases consume the most AI credits.

## How use case classification works

An AI classification engine analyzes signals from a user's work activity across Microsoft 365, Copilot, Copilot agents, Cowork, and other Microsoft AI experiences and maps them to the predefined use case that most closely represents the work performed.

The classification system:

- Uses a predefined taxonomy containing thousands of use cases. To learn more about the taxonomy, see [Understand use case taxonomy](/en-us/microsoft-agent-365/admin/business-use-cases-for-agents-taxonomy).
- Aggregates results across users and time periods.
- Uses the same classification methodology in each customer tenant.

The taxonomy is organized into three levels (domain, category, and use case), so you can move from broad areas to specific types of work. For example: Software and application work (domain) &gt; Quality engineering (category) &gt; Load and stress testing (use case).

The predefined taxonomy provides a consistent framework for grouping use cases across supported environments.

Signals used for use case classification include:

- **Profile information**: Your role, job title, and function in Microsoft 365.
- **Work activity in Microsoft 365**: Key phrases from email, meetings, and documents in Microsoft 365.
- **AI tool usage data**: Usage data and context from AI tools such as Copilot, Cowork, Microsoft agents and other Microsoft AI experiences.

Note

The signals used for use case classification, and the use cases available in the taxonomy, might change over time.

Use case classifications provide directionally accurate insights rather than an audit record of every activity. Some activity might be assigned to a closely related use case, so trends across many activities are more reliable than any single classification.

## Privacy by design

Microsoft does not see the underlying content used to classify use cases or the use cases that AI identifies for a user. A user's individual use case classifications are not visible to other people; organization leaders see use case data only as aggregated insights. Use case classification is not designed for behavioral monitoring, performance management, or employment decisions. It classifies only work-related use cases from a standardized use case taxonomy.

Classifications use the built-in taxonomy instead of creating categories from your organization's content. For example, if a user writes documentation for a confidential internal project, that activity might be *classified as Requirements documentation* instead of using the project name.

- Users can choose whether AI classifies their work activity.
- Admins can turn off use case classification for specific users or groups.

To learn more, see [Manage use case classification privacy](manage-use-case-classification-privacy). For answers to common questions about responsible AI, see [Responsible AI for use case classification FAQ](use-case-classification-responsible-ai-faq).

## Licensing and eligibility

- Use case classification is available only to Microsoft Frontier public tenants.
- Within Frontier public tenants, use case classification is available only to users with a Microsoft 365 Copilot premium license.
- Use case classification is on by default for all eligible users. Admins can turn it off for specific users or groups by using **Feature access management** in the Microsoft 365 admin center. Users can opt out of use case classification from their profile editor.

---
source: https://learn.microsoft.com/copilot/manage/copilot-search-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "DG1p8dq+/0Yzm5OoCa9XiR5uU2Y="
last_modified: Tue, 08 Dec 2026 04:04:27 GMT
learn_updated_at: 2026-12-08T03:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/copilot-search-overview
sha256: 4fc870da3fadf41ae54dfd249f0bde3f065082a6699dd94d8654838d3b801a4f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Copilot Search

Microsoft Copilot Search is an AI-powered universal search experience optimized for your organization. It provides a familiar search experience that helps users quickly find relevant results from your organization. It offers a simple user experience that helps you find what you need, when you need it in a fast and secure unified search.

**Unified search across all applications:** Copilot Search delivers comprehensive insights into your organization's data by interpreting content across Microsoft 365 applications and beyond. With over 100 connectors now in the Microsoft Catalog, support for custom connectors, and hundreds of connectors from integrated software vendors (ISVs), Copilot Search is the single place for quick information across all your Microsoft and non-Microsoft data sources. Learn more about the [Microsoft 365 Copilot connectors gallery](/en-us/microsoftsearch/connectors-gallery).

**What to use when:** Because it's integrated with Microsoft Copilot, users can find the results they need with search, then seamlessly transition to chat for deeper exploration or follow-up task completion.

[![Screenshot that shows Microsoft Copilot Search.](media/copilot-search/copilot-search-home-ex.png)](media/copilot-search/copilot-search-home-ex.png#lightbox)

## How Copilot Search works with Microsoft Copilot

Copilot Search is integrated into the Microsoft Copilot app as a dedicated **Search** module. This integration makes Copilot Search:

- **Comprehensive**: A universal search experience that allows users to search across all their Microsoft 365 and third-party data sources to find what they need quickly
- **Fast**: Delivers fast responses at scale across your organizational content
- **Relevant**: Uses semantic understanding for highly contextual and precise results
- **Simple**: Features an intuitive, modern user experience
- **Connected**: Copilot answers and summaries link Search to Chat
- **Personalized**: Tailored to individual users and tenants
- **Secure**: Offers enterprise-grade security and privacy

This design positions search as the organizing layer for AI, while chat remains the workspace for task execution and deeper interactions. For example, if a user searches for **what's the status of the Q2 report**, Copilot Search may return a summarized answer and offer to continue the conversation in chat for more nuanced exploration or follow-up actions.

[![Screenshot that shows Microsoft Copilot Search results.](media/copilot-search/copilot-search-landing-ex.png)](media/copilot-search/copilot-search-landing-ex.png#lightbox)

## Access and eligibility

Copilot Search is available to users with an eligible Microsoft Copilot license at no extra cost. Access it through the Microsoft Copilot app on desktop, web, and mobile platforms. Users with Entra accounts (work or school) can use the app.

Admins and users don't need to take any action to set up Copilot Search. If a user has an eligible Microsoft Copilot license, Copilot Search appears as a tab in the Microsoft Copilot app.

## Privacy and security

Microsoft Copilot Search follows the same data protection, privacy standards, and security configurations as Microsoft Copilot. To learn more, see [data, privacy, and security in Microsoft Copilot](../plan/microsoft-365-copilot-privacy).

## Natural language search

Copilot Search supports natural language queries, so you can type questions or requests in everyday language. For example, you can search for, **show me emails from John about Q4 forecasting sent last week** or **where is the spreadsheet that breaks down marketing ROI by region?**, and Copilot Search understands your intent and returns relevant results from across Microsoft 365, including emails, files, chats, meetings, and more.

Copilot Search goes beyond keyword matching by using AI to interpret context, relationships, and meaning. It helps you find what you need faster and more intuitively. It also supports traditional keyword queries for specific words or short phrases, relying on exact or partial matches. But a natural language query can engage AI to better interpret the context of the query, leading to more relevant results.

## Answer types

A Copilot Answer in Microsoft Copilot Search is a concise, AI-generated response that's powered by Microsoft Copilot Chat. It appears at the top of the search results page when you enter specific natural language queries.

Copilot Answers might include references and information from external sources, including optional connected cloud-backed services and the web. Its grounding is consistent with the grounding you enable for Copilot Chat. To learn more about how Copilot Search and Copilot Chat [use the Bing search service](../plan/privacy-and-protections#privacy-and-security-of-generated-search-queries) to ground some answers and responses in the latest information from the web.

Copilot Search also allows admins to curate answers that provide concise, authoritative results that are especially relevant to your organization. These answers appear directly in search results and convey information about your organization's acronyms, bookmarks, and people.

- **Acronyms:** Define terminology used in the workplace.
- **Bookmarks:** Promote key resources in your organization.
- **People:** Surface coworkers' roles and show how they fit into the organization.

For more information, see [how to curate answers for Copilot Search](/en-us/microsoftsearch/setup-microsoft-search#step-2-create-answers).

## How is Microsoft Copilot Search different from Microsoft Copilot Chat?

The following table shows some of the key differences between Microsoft Copilot Search and Microsoft Copilot Chat.

| Feature | Microsoft Copilot Search | Microsoft Copilot Chat |
| --- | --- | --- |
| Best for | Find what you need quickly | Generate deeper answers, create content, and get the task done |
| Interaction style | Query-based (search box) | Conversational (chat-based) |
| Data sources | Microsoft Graph and third-party connectors | Microsoft Graph, third-party connectors, web |

## How is Microsoft Copilot Search different from Microsoft Search?

The following table shows a summary of key comparisons between Microsoft Copilot Search (paid) and Microsoft Search (free), focusing on the most relevant features:

| Feature/Capability | Microsoft Copilot Search (paid) | Microsoft Search (free) |
| --- | --- | --- |
| UI entry point | Microsoft Copilot app (web, desktop, mobile) | Microsoft Copilot app (web, desktop, mobile), SharePoint (organizational tab) |
| User eligibility | Requires Microsoft Copilot license | Available to unpaid Entra ID users |
| Search experience | AI-powered, semantic search; universal search across M365 and non-M365 sources; modern UX | Keyword-based search; interleaved results; Teams and Outlook in Messages vertical |
| Graph connector support (third-party) | Instant support for all tenant-enabled connectors with semantic search and personalization | Requires admin setup for connectors to appear as verticals with result-types and filters. No semantic search. |
| Integration with Copilot Chat | Deep integration with Chat via Copilot Chat answers | No integration |
| Security & Privacy | Enterprise-grade security and privacy; sensitivity labels in UX | Same baseline security; sensitivity labels in UX. Already available as default |
| Integrations | Native Edge integration (people-centric, tenant-scoped search) | Native Edge integration (people-centric, tenant-scoped search) |
| Administration | No setup required; admin can configure bookmarks and acronyms; admin analytics reports will be available starting August 2025 | Admin config for bookmarks and acronyms; admin analytics available |
| Future updates | Document-level AI summary, enhanced people search, ranking/relevance and natural language improvements, and more | N/A |

## Microsoft Copilot Search and US government cloud environments

Microsoft Copilot Search is available to users in US government cloud environments (GCC), but the following features aren't available yet:

| Feature | Environment | Estimated availability |
| --- | --- | --- |
| Feedback | GCC-H, DoD | 2026 |
| Connectors | DoD | 2026 |
| Copilot Search tab in the admin center | All US government clouds | 2026 |
| Admin analytics | All US government clouds | 2026 |
| Admin-ingested acronyms | GCC-H, DoD | 2026 |
| AI Views (AI-powered document overviews) | All US government clouds | TBD |

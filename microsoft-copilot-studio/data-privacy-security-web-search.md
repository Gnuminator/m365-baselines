---
source: https://learn.microsoft.com/microsoft-copilot-studio/data-privacy-security-web-search
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xYmCIHbZo9+tN2XFVi9sNH1cjAE="
last_modified: Fri, 04 Dec 2026 02:30:24 GMT
learn_updated_at: 2026-12-04T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/data-privacy-security-web-search
sha256: b004f688e08c02e91917fc72b365afed95e6f44e11ef91ae93c5216e041a2efc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data, privacy, and security for web search - Microsoft Copilot Studio

Copilot Studio agents have an optional feature that allows them to reference web content when responding to user prompts. Allowing Copilot Studio agents to reference web content improves the quality of agent responses by grounding them in the latest information from the web.

## Copilot Studio web search functionality

Copilot Studio agents access the web via Bing APIs through three different mechanisms: specific URLs, open web search, or custom search. You can use these capabilities individually or in combination. Specific URLs act as [individual knowledge sources](knowledge-add-public-website). Open web search is available via the [Web Search setting](knowledge-source-settings#use-information-from-the-web). Or you can use a custom search in [a generative answers node](nlu-generative-answers-bing). Depending on the maker's configuration, all or a subset of public websites indexed by Bing are searched using the [Grounding with Bing Search or Grounding with Bing Custom Search APIs](https://www.microsoft.com/bing/apis/grounding-pricing).

## How web search works

When you enable **Web Search** and a user asks a question, the Copilot Studio agent generates a search query. This query is a brief, focused keyword query derived from the user's question. The Copilot Studio agent then sends this query to the Bing search service. This generated query isn't the full user prompt or conversation, but a distilled set of terms the system determines retrieves relevant info. For example, if the user asks, "What are the latest trends in electric vehicle sales worldwide?", the Copilot Studio agent might send a query such as "latest global electric vehicle sales statistics 2025" to Bing.

Bing processes this query and returns relevant search results (web page titles, snippets, citations). The Copilot Studio agent uses the information from these results to compose a summarized final answer given to the user. It integrates the web content with any other active knowledge sources or actions. The user sees a unified answer combining all relevant information and the cited websites (including links to those websites) that informed the generation of the summary output.

## Web search query logging

Search queries that Copilot Studio agents send to Bing aren't associated with the customer's tenant ID. The query doesn't include any cookies or tracking tokens that could link it to a user session. The Bing service treats the query as an anonymous request from Copilot Studio, preventing any customer-specific profiling.

### For Entra ID authenticated users

For Microsoft Entra ID-authenticated use, the Microsoft Copilot Studio service-specific section of the Microsoft Product Terms provides the following commitments about the generated search queries sent to the Bing search service:

- Microsoft has no rights to them other than as needed to provide the service.
- They aren't used to improve Bing.
- They aren't used to create advertising profiles or to track user behavior.
- They aren't shared with advertisers.
- They aren't used to train generative AI foundation models.
- They're treated as customer confidential information and protected by appropriate technical and organizational measures.

### For all other use cases

If the user isn't Entra ID authenticated, the content of the query is logged to Bing's systems and used according to the [Microsoft Privacy Statement](https://aka.ms/privacy) including to improve the search service—for example, to refine Bing's ranking algorithms or results quality. Because the queries lack identifiers, this logging can't single out an organization or users. Bing uses the data in aggregate to tune search results but can't attribute any query to any individual or organization.

## Terms governing Bing web search in Copilot Studio

Copilot Studio's web search capabilities are governed by the [Terms of Use for Grounding with Bing Search and Grounding with Bing Custom Search](https://www.microsoft.com/en-us/bing/apis/grounding-legal) and the [Microsoft Privacy Statement](https://aka.ms/privacy). These terms specify that the Microsoft Privacy Statement applies to any data sent to Bing and that the Microsoft Products and Services Data Protection Addendum (DPA) doesn't apply to that data. Copilot Studio service's own terms (which include Microsoft's Online Services Terms for enterprise) carve out Bing queries from the usual enterprise customer data protections. This exception exists because the data leaves the controlled enterprise boundary and enters Bing's consumer service. Microsoft is committed to compliance with all applicable laws as a data controller for this information, including GDPR and other privacy regulations. As noted previously, for Entra ID authenticated usage, the Microsoft Copilot Studio service-specific section of the Microsoft Product Terms provides additional commitments about the generated search queries sent to the Bing search service.

## Controls available to manage web search

Admins can enable or disable Bing search in Power Platform admin center. Calls to the Grounding with Bing Search and Grounding with Bing Custom Search APIs introduce cross-geo data flows.

## Extra resources

- [Terms of Use for Grounding with Bing Search and Grounding with Bing Custom Search](https://www.microsoft.com/en-us/bing/apis/grounding-legal)
- [Microsoft Privacy Statement](https://aka.ms/privacy)
- [Add a public website as a knowledge source](knowledge-add-public-website)
- [Use information from the web](knowledge-source-settings#use-information-from-the-web)
- [Search public data or use a Bing Custom Search for generative answers nodes](nlu-generative-answers-bing)

---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-create-custom-search
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+NEy539J7pHu4++EoUVTLGEkEIM="
last_modified: Fri, 04 Dec 2026 11:27:39 GMT
learn_updated_at: 2026-10-15T19:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-create-custom-search
sha256: d89c69c81766315f82b1cda294d2bc0df91bb4a352ecbb008d7712a1083d317f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Perform custom search - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

**Custom search** is a topic-level tool that your agent can use to perform a search, based on an input query. The search is grounded on a customized set of data sources. The tool returns raw, unsummarized results as an output variable. You can process the results and use them in downstream tasks.

## When to use custom search

Use **Custom search** when you want to have full control to process the search output. For example, you can use the search results to filter out sensitive information before summarizing the results.

## Add a custom search tool

1. Select the **Add node** icon under the node after which you want your agent to perform a custom search.
2. Select **Add a tool** and **New tool (custom search)**.

    ![Screenshot of new node creation, highlighting the Add a tool selection and focused on custom search.](media/authoring-create-custom-search/select-custom-search.png)

    A **Custom search** node appears on the canvas.

    ![Screenshot of custom search node.](media/authoring-create-custom-search/custom-search-node.png)

## Configure custom search tool

1. Under **Input**, enter the search query. The query can include variables, formulas, and plain text. To use the user message as input, set input to the System variable `Activity.text`.
2. Under **Output**, select a variable to store the search results.
3. Under **Data sources**, select **Edit** to specify knowledge sources and search properties. The **Custom search properties** pane appears.

    ![Screenshot of custom search properties.](media/authoring-create-custom-search/custom-search-properties.png)

    The **Custom search properties** pane provides you with several options to customize the search:

    - Select the **Search only selected sources** toggle to limit the search to only the selected knowledge sources.
    - Select **Add knowledge** to add a new knowledge source.
    - Select the **Web search** toggle to enable web search. This option lets the custom search tool query the web for additional information, in addition to the configured knowledge sources.
    - Select the **Content moderation level** checkbox to configure the content moderation level for the search query.
    - Select the **Latency Message** checkbox to configure a latency message.

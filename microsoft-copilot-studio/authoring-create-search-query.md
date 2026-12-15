---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-create-search-query
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "0yf19n1p1DfqNA6ALcfPUKPfGDE="
last_modified: Fri, 04 Dec 2026 11:27:35 GMT
learn_updated_at: 2026-08-19T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-create-search-query
sha256: 639ec855221f0adb00a5e4e22ead008b12b711d168e0bab1c720f901caf6e45f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create search query - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

**Create search query** is a topic-level tool that your agent can use to capture a rewritten version of a user's input, enriched with conversation history. You can use the rewritten query in downstream tasks, such as search or summarization. This rewritten string gives makers a structured and clarified version of the original query, which you can repurpose to fit your agent's purposes.

This functionality is especially powerful for [custom search](authoring-create-custom-search) scenarios. Your agent can take full control over how queries are matched to indexed content, passed to external systems, or logged for analytics.

As agents evolve from simple question and answer bots to tailored business agents, reshaping user queries becomes essential. Query rewriting bridges the gap between user intent and domain-specific language to generate more relevant and accurate results.

## When to use Create search query

Use **Create search query** when you want to perform the following actions:

### Drive custom search experiences

Use the rewritten query string as an input for your own search logic. Examples include querying a non-Microsoft API, filtering internal knowledge bases, or crafting dynamic prompts.

**Example**: Feed the rewritten query into a custom SharePoint or SQL-based search system.

### Enhance relevance with context

Use conversation history to rewrite vague queries into something more targeted.

**Example**: Turn "show me the form" into "employee onboarding request form" based on previous user questions.

### Power domain-specific retrieval

Tailor the rewritten query to match how your organization categorizes or indexes information.

**Example**: Add tags like department, timeframe, or user role to make search queries more precise.

## How Create search query works

1. Select the **Add node** icon under the node after which you want your agent to perform a custom search.
2. Select **Add a tool**, then **Create search query**.

    ![Screenshot after a node was added, highlighting the Add a tool selection and focused on Create search query.](media/authoring-create-search-query/select-create-search-query.png)

    A **Create search query** node appears on the canvas.

    The **Create search query** tool rewrites the user's input based on:

    - The original input
    - Any relevant conversation history or context variables

    The tool outputs a cleaned and enriched search string as a variable for use in downstream logic.

    ![Screenshot of the Create search query dialog.](media/authoring-create-search-query/create-search-query-dialog.png)

## Use case example: employee handbook copilot

A user might say: "Tell me about the leave policy."

The agent enriches this request with:

1. The type of leave
2. Whether the leave is for themselves or someone else
3. Whether they want the current policy or a historical policy

### Dialog flow (simplified YAML representation)

```yaml
# Compose the custom search input

- kind: SetVariable

  variable: Topic.SearchQueryInput

  value: = "Leave policy: " & PlainText(Topic.LeaveType) &

           If(Topic.ForSelf, "; for self", "; for someone else") &

           "; version: " & PlainText(Topic.IsCurrentPolicy) &

           "; original query: " & PlainText(Topic.UserOriginalInput)

# Generate a rewritten query using CreateSearchQuery

- kind: CreateSearchQuery

  userInput: =Topic.SearchQueryInput

  result: Topic.SearchQuery

# Use it in any way you want

- kind: CustomSearchOrAPI

  input: =Topic.SearchQuery
```

### Final rewritten query example

Leave policy: sick; for self; version: current; original query: I want to know about sick leave

This rewritten string can now be:

- Passed into a custom search engine.
- Used in an external API call.
- Logged for analytics or tuning.
- Displayed back to the user for confirmation.

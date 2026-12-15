---
source: https://learn.microsoft.com/purview/data-security-investigations-investigation-full-draft-mode
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Jb4KyMPZB8juF3MszSkMk0Lt26s="
last_modified: Wed, 09 Dec 2026 06:49:08 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/data-security-investigations-investigation-full-draft-mode
sha256: a9dc3d3bbe0f7b61982d9042f4d12322378f67b6327c010fcd79f488c69c17c3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create an investigation using full draft mode in Data Security Investigations

When you create an investigation by using full draft mode in Data Security Investigations, you get the most flexibility and options for analyzing a data security incident. With this process, you can customize the data sources and query in your investigation.

## Use full draft mode

Complete the following steps to create an investigation and configure the investigation scope by using the *full draft mode*. The user who creates the investigation is automatically added as a member. Members of the investigation can access the investigation in the Microsoft Purview portal and perform Data Security Investigations tasks.

1. Go to [Data Security Investigations](https://purview.microsoft.com/dsi) in the Microsoft Purview portal and sign in with the credentials for a user account assigned [Data Security Investigations permissions](data-security-investigations-permissions). Members of the *Compliance Administrator*, *Organization Management*, *Data Security Management*, and *Insider Risk Management* role groups can also create investigations.
2. Select **Investigations** in the left navigation.
3. Select **Create investigation**.
4. On the **Create an investigation** dialog, complete the following fields:

    - **Title**: Enter a name for the investigation (required). The investigation name must be unique in your organization.
    - **Description**: Add an optional description to help others understand this investigation.
    - **Additional context for AI**: Enter [additional context](data-security-investigations-investigation#ai-context-for-investigations) to help AI focus your investigation on specific areas and issues.
5. Select **Switch to full draft mode**.
6. Select **Add data sources**
7. On the **Manage data sources** flyout pane, search and add data sources for your investigation query. You can filter to scope data sources to help you choose one or more users or group sources to add to the investigation.

    Use one or more of the following options in the **Search for people, groups, locations, or tenant locations** field to select from the following default filters:

    - *All people and groups (default)*
    - *All apps*
    - *All public folders*

    If needed, enter specific people, groups, locations, or tenant locations to reduce the scope of sources to specific resources in your organization.
8. Select **Save**.
9. Use the [query builder](data-security-investigations-search#use-the-query-builder) to create a new search query for the investigation.
10. Select **Review scope** to review statistics about the results from the query
11. Select **Add to scope** to add data items to the investigation scope.

---
source: https://learn.microsoft.com/sharepoint/manage-result-sources
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gEUAQhfYvSv5fXWt3b/Vihu8NXw="
last_modified: Fri, 04 Dec 2026 19:27:43 GMT
learn_updated_at: 2026-06-25T03:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/manage-result-sources
sha256: fd095446c39213483de17a52fd4a298a4822a69ce505bfb7a1197bdba70c4f21
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage result sources - SharePoint in Microsoft 365

Result sources limit searches to certain content or to a subset of search results. You can also use result sources to send queries to external providers such as Bing.

A [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) or [above](/en-us/microsoft-365/admin/add-users/about-admin-roles) can manage result sources for all site collections and sites in the tenant. A site collection administrator or a site owner can manage result sources for a site collection or a site, respectively.

SharePoint has both a classic and a modern search experience. The modern search experience gets results from the default result source. If you change the default result source, this impacts both the classic and modern search experiences. [Learn more about the differences between the classic and modern search experiences in SharePoint](differences-classic-modern-search).

For the classic search experience, you can create your own result sources, or use the predefined result sources. After you create a result source, you configure Search Web Parts and query-rule actions to use it.

## Create a new result source

1. Go to the **Manage Result Sources** page for the tenant, for a site collection, or a site:

    - For a tenant, in the new SharePoint admin center, select [**More features**](https://go.microsoft.com/fwlink/?linkid=2185077). Under **Search**, select **Open**, and then on the search administration page, select **Manage Result Sources**.
    - For a site collection, in your site collection, select **Settings**![Settings icon.](sharepointonline/media/a47a06c3-83fb-46b2-9c52-d1bad63e3e60.png), and then select **Site settings**. If you don't see **Site settings**, select **Site information**, and then select **View all site settings**. Under **Site Collection Administration**, select **Search Result Sources**.
    - For a site, select **Settings**![Settings icon.](sharepointonline/media/a47a06c3-83fb-46b2-9c52-d1bad63e3e60.png), and then select **Site settings**. If you don't see **Site settings**, select **Site information**, and then select **View all site settings**. Under **Search**, select **Result Sources**.
2. On the **Manage Result Sources** page, select **New Result Source**.
3. In the **General Information** section, type a name and a description for the new result source.
4. In the **Protocol** section, select one of the following protocols for retrieving search results:

    - **Local SharePoint**, the default protocol, provides results from the search index of this tenant (Search Service).
    - **Remote SharePoint** (retired) provides results from the index of a search service in a different farm (external source). In the **Remote Service URL** box, type the address of the root site collection of the remote SharePoint farm.
    - **OpenSearch 1.0/1.1** (retired) provides results from a search engine that uses the OpenSearch 1.0/1.1 protocol.
    - **Exchange** provides results from Microsoft Exchange Server. Select **Use AutoDiscover** to have the search system find an Exchange Server endpoint automatically, or type the URL of the Exchange web service to retrieve results from — for example, `https://contoso.com/ews/exchange.asmx`

Important

As of September 2024, for SharePoint Online Microsoft 365 Result Sources, the OpenSearch and Remote SharePoint protocol options have been retired and will soon be removed from the Result Source configuration UI. Any SharePoint Online Result Source currently configured to use these options will have zero results returned.

Note

The Exchange Web Services Managed API must be installed on the computer where the search service is running.

1. If you choose **Local SharePoint** or **Remote SharePoint** for protocol, choose a **Type**:

    - **SharePoint Search Results** to search the whole index.
    - **People Search Results** to search in people profiles and enable query processing that is specific to people search, such as phonetic name matching or nickname matching.
2. In the **Query Transform** section, you can change incoming queries to use a new query text instead. Choose one of these options:

    - Leave the default query transform ( **searchTerms**) as is. The query will be unchanged since the previous transform.
    - Type a different query transform in the box. See [Understanding query transforms](https://support.office.com/article/b31631a5-0c1f-436e-8061-fd807bb96ae1).
    - Build your own query. Select **Launch Query Builder** and build your query by specifying filters on the **BASICS**, sorting on the **SORTING** tab, and then testing the query on the **TEST** tab. Each of these tabs are described in the following sections.
3. In the **Credentials Information** section, choose an authentication type for users to connect to the result source.
4. Select **Save**.

### The BASICS tab

| Choose this option | To do this |
| --- | --- |
| Keyword filter | Use keyword filters to add predefined query variables to the query transform. Select query variables from the list, and add them to the query by clicking **Add keyword filter**. |
| Property filter | Use property filters to query the content of managed properties that are set to **queryable** in the search schema.  Select managed properties from the **Property filter** list. Click **Add property filter** to add the filter to the query. **NOTE**: Custom managed properties are not shown in the **Property filter** list. To add a custom managed property to your query, in the **Query text** box, enter the name of your custom managed property followed by the query condition, for example *MyCustomColorProperty:Green* |

### The SORTING tab

| Choose this option | To do this |
| --- | --- |
| Sort results | Define sorting for results. The **Sort by** list contains managed properties that are set as sortable in the search schema.  Select a property to sort by, and then select **Descending** or **Ascending**. To sort by relevance, select **Rank**.  Click **Add sort level** if you want to specify more levels of sorting. |
| Dynamic ordering | Click **Add dynamic ordering rule** to specify additional ranking by adding rules that change the order of results within the result block when certain conditions are met. You can add conditions by choosing from the lists that appear. |

### The TEST tab

| Choose this option | To do this |
| --- | --- |
| Query text | See the final query text, which is based on the original query template, the applicable query rules, and the variable values. |
| Show more | Click the link to show more options. |
| Query template | See the query as it is defined in the **BASICS** tab or in the text box in the **Query transform** section on the Add Result Source page. |
| Query template variables | Test the query template by specifying values for the query variables. Click **Test query** to see the results. |

## Set a result source as default

The default result source is **Local SharePoint Results**, but you can choose to set a different one as the default. By doing this, it will be easier to edit the query in Search Web Parts. For example, when you add a Content Search Web Part to a page, the Web Part automatically uses the default result source.

1. Go to the **Manage Result Sources** page for the tenant, for a site collection, or a site:

    - For a **tenant**, in the new SharePoint admin center, select [**More features**](https://go.microsoft.com/fwlink/?linkid=2185077). Under **Search**, select **Open**, and then on the search administration page, select **Manage Result Sources**.
    - For a site collection, in your site collection, select **Settings**![Settings icon.](sharepointonline/media/a47a06c3-83fb-46b2-9c52-d1bad63e3e60.png), and then select **Site settings**. If you don't see **Site settings**, select **Site information**, and then select **View all site settings**. Under **Site Collection Administration**, select **Search Result Sources**.
    - For a site, select **Settings**![Settings icon.](sharepointonline/media/a47a06c3-83fb-46b2-9c52-d1bad63e3e60.png), and then select **Site settings**. If you don't see **Site settings**, select **Site information**, and then select **View all site settings**. Under **Search**, select **Result Sources**.
2. On the **Manage Result Sources** page, point to the result source that you want to set as the default, select the arrow that appears, and then select **Set as Default**.

## Delete a result source

A result source might be no longer needed. The following procedure provides the steps for removing a result source.

1. Go to the **Manage Result Sources** page for the tenant, for a site collection, or a site:

    - For a **tenant**, in the new SharePoint admin center, select [**More features**](https://go.microsoft.com/fwlink/?linkid=2185077). Under **Search**, select **Open**, and then on the search administration page, select **Manage Result Sources**.
    - For a site collection, in your site collection, select **Settings**![Settings icon.](sharepointonline/media/a47a06c3-83fb-46b2-9c52-d1bad63e3e60.png), and then select **Site settings**. If you don't see **Site settings**, select **Site information**, and then select **View all site settings**. Under **Site Collection Administration**, select **Search Result Sources**.
    - For a site, select **Settings**![Settings icon.](sharepointonline/media/a47a06c3-83fb-46b2-9c52-d1bad63e3e60.png), and then select **Site settings**. If you don't see **Site settings**, select **Site information**, and then select **View all site settings**. Under **Search**, select **Result Sources**.
2. On the **Manage Result Sources** page, point to the result source that you want to remove, select the arrow that appears, select **Delete**, and then select **Ok** in the confirmation dialog.

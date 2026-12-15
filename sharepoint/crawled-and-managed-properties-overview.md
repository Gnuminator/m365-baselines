---
source: https://learn.microsoft.com/sharepoint/crawled-and-managed-properties-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "7WeSoa9Ry/OuqPSZY9QS88Pmfys="
last_modified: Fri, 04 Dec 2026 19:27:09 GMT
learn_updated_at: 2026-06-25T03:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/crawled-and-managed-properties-overview
sha256: 5096a7786a2dabfe3ffee3bd55d41cdbfad605745042d2fd4f0cd10bb7f8af41
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of crawled and managed properties in SharePoint Online - SharePoint in Microsoft 365

A *crawled property* is content and metadata that is extracted from an item, such as a document or a URL, during a crawl. A crawled property can be an author, title, or subject. To include the content and metadata of crawled properties in the search index, you map crawled properties to managed properties. Managed properties can have a large number of settings, or attributes. These attributes determine how the contents are shown in search results. The search schema contains the attributes on managed properties and the mapping between crawled properties and managed properties. For more information, see [Overview of the search schema in SharePoint Server](search/search-schema-overview) and [Manage the search schema in SharePoint Online](manage-search-schema).

## Managed properties overview

For a list of default managed properties and their attributes inherited from SharePoint Server see [Overview of crawled and managed properties in SharePoint Server](technical-reference/crawled-and-managed-properties-overview).

The following table lists the default managed properties and their attributes specific to SharePoint Online. For each managed property that by default is mapped to one or several crawled properties, these crawled properties are listed in the **Mapped Crawled Properties** column.

### Managed properties for SharePoint in Microsoft 365.

| Property name | Type | Multi-valued | Queryable | Searchable | Retrievable | Refinable | Sortable | Mapped crawled properties | Comment |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DepartmentId | Text | No | Yes | No | Yes | Yes | No | ows\_DepartmentId | Site ID of the hub of the immediate hub. Applies to all items in the hub/associated sites. |
| RelatedHubSites | Text | Yes | Yes | No | Yes | No | No | ows\_RelatedHubSites | Site IDs of associated hubs including hub hierarchies. Can be used instead of DepartmentId for most scenarios. Applies to all items in the hub/associated sites. |
| IsHubSite | Yes/No | No | Yes | No | Yes | No | No | ows\_IsHubSite | Applies to the site result of a hub (contentclass=STS\_Site) |
| ModifierAADIDs | Text | Yes | Yes | No | Yes | Yes | Yes |  | Semi-colon separated list of AADIDs for modifiers of a file or page ordered in date descending order. (\*) |
| ModifierDates | Date and Time | Yes | No | No | Yes | No | No |  | Semi-colon separated list of modification dates for modifiers of a file or page ordered in date descending order. (\*) |
| ModifierNames | Text | Yes | Yes | No | Yes | No | No |  | Semi-colon separated list of the names for modifiers of a file or page ordered in date descending order. (\*) |
| ModifierUPNs | Text | Yes | No | No | Yes | No | No |  | Semi-colon separated list of UPNs for modifiers of a file or page ordered in date descending order. (\*) |
| ChapterTitle | Text | Yes | Yes | Yes | Yes | No | No | ChapterTitle | Semi-colon separated list of [auto-generated chapters on Teams meeting videos](https://support.microsoft.com/en-us/office/auto-generated-chapters-on-teams-meeting-videos-7af781d3-ed33-4aae-bb66-0abd4c6c4c98). (\*) |
| ChapterOffset | Text | Yes | No | No | Yes | No | No | ChapterOffset | Semi-colon separated list of time codes matching the chapter titles for [auto-generated chapters on Teams meeting videos](https://support.microsoft.com/office/auto-generated-chapters-on-teams-meeting-videos-7af781d3-ed33-4aae-bb66-0abd4c6c4c98). (\*) |

\* Property is not guaranteed to contain data.

See [Manage search schema - Default unused managed properties](manage-search-schema#default-unused-managed-properties) for a list of the reusable managed properties available in SharePoint Online.

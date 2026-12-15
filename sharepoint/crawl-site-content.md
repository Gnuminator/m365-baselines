---
source: https://learn.microsoft.com/sharepoint/crawl-site-content
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "B5XdIkVtXLl3IHkgnaTRhCdAquw="
last_modified: Fri, 04 Dec 2026 04:02:28 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/crawl-site-content
sha256: e95913e89997a7bc102a7669a9b0108ac4602a3544e192ce01b0a2445b9e066c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manually request crawling and reindexing of a site, a library or a list - SharePoint in Microsoft 365

In SharePoint, content is automatically crawled based on a defined crawl schedule. The crawler picks up content that has changed since the last crawl and updates the index. You'll want to manually request crawling and full reindexing of a site, a document library, or a list after a schema change has occurred.

Caution

Reindexing a site can cause a massive load on the search system. Don't reindex your site unless you've made changes that require all items to be reindexed.

## Reindex after changing managed properties

When people search for content on your SharePoint sites, what's in your search index decides what they find. The search index contains information from all documents and pages on your site.

The search index is built up by crawling the content on your SharePoint site. The crawler picks up content and metadata from the documents in the form of [crawled properties](/en-us/sharepoint/manage-search-schema#about-the-search-schema). To get the content and metadata from the documents into the search index, the crawled properties must be mapped to managed properties. Only managed properties are kept in the index. This means that users can only search on managed properties.

When you change a managed property, or when you change the mapping of crawled and managed properties, the site must be recrawled before your changes are reflected in the search index. Because your changes are made in the search schema, and not to the actual site, the crawler won't automatically reindex the site. To make sure that your changes are crawled and fully reindexed, you must request a reindexing of the site. The site content is recrawled so that you can start using the managed properties in queries, query rules and display templates.

You can also choose to only reindex a document library or a list. When you've changed a managed property that's used in a library or list, or changed the mapping of crawled and managed properties, you can specifically request a reindexing of that library or list only. All of the content in that library or list is marked as changed, and the content is picked up during the next scheduled crawl and reindexed.

Learn more about search and crawled and managed properties in [Manage the search schema in SharePoint](manage-search-schema).

See also: [Enable content on a site to be searchable](make-site-content-searchable)

## Reindex a site

1. On the site, select **Settings**![Settings icon.](sharepointonline/media/a47a06c3-83fb-46b2-9c52-d1bad63e3e60.png), and then select **Site settings**. If you don't see **Site settings**, select **Site information**, and then select **View all site settings**.
2. Under **Search**, select **Search and offline availability**.
3. In the **Reindex site** section, select **Reindex site**.
4. A warning appears, check the box before **Please check this box to acknowledge and agree to the statement above.** Select **Reindex site** again to confirm. The content is reindexed during the next scheduled crawl.

## Reindex a document library or a list

1. On the site, go to the list or library that you want to reindex.
2. In the upper right corner, select **Settings**, and then choose **Library Settings** or **List Settings**.
3. On the Settings page, under **General Settings**, choose **Advanced settings**. If you don't see the **Settings** page, you may need to choose **More library settings** or **More List settings**.
4. Scroll down to **Reindex Document Library** or **Reindex List**, and select the button. A warning appears. Select the button again to confirm. The content is reindexed during the next scheduled crawl.

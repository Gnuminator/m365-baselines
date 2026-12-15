---
source: https://learn.microsoft.com/sharepoint/overview-of-search
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hrM8gUQ3oh0qa7a3Yd1ifkzkJXw="
last_modified: Fri, 04 Dec 2026 15:16:20 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/overview-of-search
sha256: 24bb59a3e4110413fa5716f90890f395d5103cb98c92bab34d2c99bdbb70c510
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of search in SharePoint - SharePoint in Microsoft 365

If you're responsible for search in your organization, learn how you can tailor the search experience to your organization and make search even better for your users.

SharePoint in Microsoft 365 has both a classic and a modern search experience, where [Microsoft Search in SharePoint](/en-us/microsoftsearch/overview-microsoft-search) is the modern search experience. As a search admin, you can’t enable or disable either search experience, both are enabled by default.

Users get the classic search experience on publishing sites, classic team sites, and in the Search Center. Users get the Microsoft Search experience on the SharePoint start page, hub sites, communication sites, and modern team sites. The most visible difference is that the Microsoft Search box is placed at the top of SharePoint, in the header bar. Another difference is that Microsoft Search is personal. The results one user sees are different from what other users see, even when they search for the same words. Users see results before they start typing in the search box, based on their previous activity and trending content in Microsoft 365, and the results update as they type. The search results are easy to explore without any effort from you as an admin. Learn more about the Microsoft Search experience for users in [Find what you need with Microsoft Search](https://support.office.com/article/d5ed5d11-9e5d-4f1d-b8b4-3d371fe0cb87).

Both search experiences use the same search index to find search results. You can customize and tailor the classic search experience more than Microsoft Search in SharePoint. Some classic search settings can impact both experiences, [learn how to avoid impacting Microsoft Search](differences-classic-modern-search). Read [When to use which search experience](get-started-with-modern-search-experience) to decide which experience is best for your organization.

See the following main areas where you can customize and impact the search experience and make sure that search is performing the way you want. The high-level overview of [How search works](overview-of-search#howsearchworks) can also help you understand where and how you can impact the search experience in SharePoint.

Many of the classic search features are available on the [search administration page](manage-search-the-admin-center) in the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219).

## 1. Make sure the content can be found

The content must be crawled and added to the search index for your users to find what they're looking for when they search in SharePoint. Microsoft Search uses the same index of SharePoint content as classic search does.

See how you can make content searchable, and how you can crawl content to get it into the search index. Also, see how you can help users search for content across Microsoft 365 and on-premises SharePoint Server at the same time. [Learn more](make-sure-content-can-be-found)

## 2. Make the search results look great

Presenting the search results the right way makes content easier to find.

See how you can manage the classic experience in the Search Center in SharePoint, and how you can use the different search Web Parts to help each user find what they're looking for. [See Make the search results look great](make-search-results-look-great)

## 3. Show relevant search results

All search results are not relevant to everyone all the time.

See how you can show each user exactly the results they're looking for. [See Show the right search results](show-relevant-search-results)

## 4. Check logs, limits and reports

See how you can check if the crawler has added content to the search index, and if your users are finding what they're looking for. Look up the limits for search, for example how many entries you can have in a custom search dictionary. [See Check logs, limits and reports](check-logs-limits-and-reports)

## How search works

This high-level overview of how search works can help you understand where and how you can customize the search in SharePoint.

In lists and libraries, site columns store detailed information about each document.

1. Search **crawls** the lists and libraries and adds the site columns and values to the search index.
2. In the **search index**, site columns are mapped to [managed properties](/en-us/sharepoint/manage-search-schema#managed-properties-and-search).
3. When a user enters a **query** in a search box, the query is sent to the search index.
4. The search engine finds **matching results**, and sends them to a search results page.

![A schematic diagram showing the flow from lists/libraries to index, and from search page to index to search results page.](sharepointonline/media/33dc2915-da17-4276-b8eb-79609d485d33.png)

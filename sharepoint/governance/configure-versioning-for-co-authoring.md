---
source: https://learn.microsoft.com/sharepoint/governance/configure-versioning-for-co-authoring
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "kPdZ3ooCg/pcvY1yNPR9Zc+pxp4="
last_modified: Fri, 04 Dec 2026 19:27:16 GMT
learn_updated_at: 2025-03-31T15:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/governance/configure-versioning-for-co-authoring
sha256: 9289162e5e7db9d2e8eaf42cb87d1cb0ff582aa85e2ee425d4946569c504c114
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure versioning for co-authoring in SharePoint 2013 - SharePoint Server

**APPLIES TO:**![yes-img-13](../sharepointserver/media/yes.png)2013 ![yes-img-16](../sharepointserver/media/yes.png)2016 ![yes-img-19](../sharepointserver/media/yes.png)2019 ![yes-img-se](../sharepointserver/media/yes.png)Subscription Edition ![no-img-sop](../sharepointserver/media/no.png)SharePoint in Microsoft 365

Document library versioning is the method by which successive iterations of a document are numbered and saved. By default, versioning is disabled in SharePoint Server 2013 document libraries . We recommend that you enable this feature for document libraries in which users plan to co-author documents or presentations.

Before you configure versioning for co-authoring, review [Overview of co-authoring in SharePoint Server](co-authoring-overview).

## Configure versioning for co-authoring in SharePoint Server 2013

SharePoint versioning helps protect documents and prevent data loss by allowing authors to roll back to a previous document version when the current version contains unwanted changes.

Do not enable minor versioning in document libraries that contain OneNote notebooks. Minor versioning can result in synchronization errors that prevent edits from being saved.

When multiple authors work on the same document, edits are retained on the server as document versions. To limit server storage usage, you can limit the number of retained versions. If you enable major versioning in a document library that contains OneNote notebooks, we recommend that you specify the maximum number of versions so you can use disk space more efficiently.

**To enable versioning**

1. Browse to the document library that you want to configure.
2. In the toolbar, on the **LIBRARY** tab, in the **Settings** group, choose **Library Settings**.
3. In **General Settings**, choose **Versioning settings**.
4. In **Document Version History**, select **Create major versions**.
5. To specify a version retention limit, select **Keep the following number of major versions** and in the text box, type the number of versions.

## Configure Require Check Out in SharePoint Server 2013

When a document is checked out of a document library, the document is locked. This makes it unavailable for co-authoring. Therefore, the **Require Check Out** setting should not be enabled in document libraries that are used for co-authoring. By default, for SharePoint Server 2013 document libraries, this setting is not enabled.

**To disable Require Check Out**

1. Browse to the document library that you want to configure.
2. In the toolbar, on the **LIBRARY** tab, in the **Settings** group, choose **Library Settings**.
3. In **General Settings**, choose **Versioning settings**.
4. In **Require Check Out**, select **No** (default).

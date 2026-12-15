---
source: https://learn.microsoft.com/sharepoint/word-email-summaries
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "uOX+X2PUBZmMFl0EQwgIL3X/D6E="
last_modified: Fri, 04 Dec 2026 19:28:51 GMT
learn_updated_at: 2024-10-08T05:28:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/word-email-summaries
sha256: 2366b0c6ffcbe7249dae9855c555e781643d9bbca3da65a23594ca7097521ed3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Summaries in sharing emails for Word docs - SharePoint in Microsoft 365

Important

As of May 2024, we are no longer send summaries in sharing emails for Word documents.

When users share a Word document in SharePoint or OneDrive, recipients get an email that shows:

- The key points in the doc (derived from content extracted from the document by artificial intelligence)
- An estimated time to read the doc (based on the word count and the average reading speed in English)

This summary info helps recipients plan for the work that the doc will require. Currently, this feature only works if the selected links are "Anyone" or "People in my organization."

![A sharing email with summary info.](sharepointonline/media/sharing-email.png)

Note

Files that have been marked as sensitive by DLP do not include the summary info. The summary info that appears in sharing emails also [appears on file cards in SharePoint and OneDrive](https://support.microsoft.com/office/87a23bbc-a516-42e2-a7b6-0ecb8259e026).

If you, as a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) or [above](/en-us/microsoft-365/admin/add-users/about-admin-roles) in Microsoft 365, don't want recipients to receive summary info in sharing emails, you can disable it.

1. [Download the latest SharePoint Online Management Shell](https://go.microsoft.com/fwlink/p/?LinkId=255251).

    Note

    If you installed a previous version of the SharePoint Online Management Shell, go to Add or remove programs and uninstall "SharePoint Online Management Shell."
2. Connect to SharePoint as a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) or [above](/en-us/microsoft-365/admin/add-users/about-admin-roles) in Microsoft 365. To learn how, see [Getting started with SharePoint Online Management Shell](/en-us/powershell/sharepoint/sharepoint-online/connect-sharepoint-online).
3. Run the following command:

    ```PowerShell
    Set-SPOTenant -IncludeAtAGlanceInShareEmails $false
    ```

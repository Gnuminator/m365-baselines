---
source: https://learn.microsoft.com/sharepoint/sites/new-text-web-part-editing-experience-powered-by-editor-lib-five
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZPiVJh2ihaPtr5EgRNP3yqDp8ns="
last_modified: Fri, 04 Dec 2026 19:28:18 GMT
learn_updated_at: 2025-09-05T20:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/sites/new-text-web-part-editing-experience-powered-by-editor-lib-five
sha256: 2cc971d0e3c5fa9b3e78dd26ed8a1e7cd060219bbe23d915f63a6c26b4fe0915
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# New web part editing experience powered by CKEditor lib v5 - SharePoint Server

**APPLIES TO:**![no-img-13](../sharepointserver/media/no.png)2013 ![no-img-16](../sharepointserver/media/no.png)2016 ![no-img-19](../sharepointserver/media/no.png)2019 ![yes-img-se](../sharepointserver/media/yes.png)Subscription Edition ![no-img-sop](../sharepointserver/media/no.png)SharePoint in Microsoft 365

The CKEditor4 (CK4), which was the core text editor in SharePoint Server, reached its end-of-life as of 2023. This means that it no longer receives updates, security patches, or technical support. Given the increasing reliance on modern web technologies and the need for enhanced security, performance, it is important to migrate to a newer, supported version of the text editor. CKEditor5 (CK5) is the natural successor, offering significant improvements over its predecessor.

In this upgrade, we replaced CK4 with CK5 as the core text editor in both the Text Web Parts and the Events Web Parts. The functional interface remains unchanged, ensuring a seamless transition for users.

Note

Currently, we only replace the text editor to CK5 in new-create web parts, and stay using CK4 in the old web parts. In the future, we will replace all the web parts based on CK4 to CK5.

## How to Use

### Text web part

1. Create a modern site page.
2. Click "+" to add new web part, choose Text.
3. Verify that this web part is based on CK5.

![Text web part interface showing the CKEditor 5 text editor](../sharepointserver/media/text-webpart-with-editor-core.png)

### Events web part

1. Create a modern site page.
2. Click "+" to add new web part, choose Events.
3. Fill the title in this web part, then publish this page.
4. Click "Add event".
5. Verify that in the "About this event" area, the Text Editor is based on CK5.

![Event description form showing the CKEditor 5 text editor in the About this event section](../sharepointserver/media/event-description-with-editor-core.png)

## The Impact on User Interface/Interaction

The upgrade to CK5 introduces the following changes:

### Format toolbar position

In text web part based on CK4, the position of the toolbar changes with the text you select. ![CKEditor 4 toolbar appearing near selected text](../sharepointserver/media/toolbar-display-in-old-editor.png)

If you select text in the text web part based on CK5, the toolbar appears in the upper left corner of the editor's viewable area. ![CKEditor 5 toolbar positioned in the upper left corner of the editor](../sharepointserver/media/toolbar-display-in-new-editor.png)

### Table

When you create table in CK4 web part, the width of this table column is fixed and does not change as the width of the editor changes. ![Table in CKEditor 4 with fixed column widths](../sharepointserver/media/table-display-in-old-editor.png)

When you create a table in CK5 web part, the width of the table column varies proportionally with the width of the editor. And you can manually adjust the width of the table column. ![Table in CKEditor 5 with responsive column widths and manual adjustment capabilities](../sharepointserver/media/table-display-in-new-editor.png)

### Image paste

When you paste an image in CK4 web part, it splits this web part to three web parts: text web part 1 with the content before the position you paste, image web part with the image you paste, text web part 2 with the content after the position you paste.

When you paste an image in CK5 web part, it pastes into the editor directly. See [New enhancements for the Text web part](new-enhancements-for-the-text-web-part).

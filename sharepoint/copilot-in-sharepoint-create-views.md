---
source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-create-views
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZiZ1eCDU/NquBLWB7yRrk+dQiew="
last_modified: Fri, 04 Dec 2026 19:27:08 GMT
learn_updated_at: 2026-09-25T11:57:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/copilot-in-sharepoint-create-views
sha256: 64970c5bd6b60398c0b3ec04731226eb908591be137a5b68fe7d78a6ce1e7d43
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create views in a SharePoint document library - SharePoint in Microsoft 365

Copilot in SharePoint helps you create custom views of your document libraries. By showing and hiding columns, sorting, and filtering, these capabilities can configure your library to highlight what’s most important to you.

## Launch the quick action

1. In the lower-right corner of your document library, select the Copilot in SharePoint icon.
2. From the **quick actions** menu, select **Create new view**.
3. The chat panel opens and displays a list of suggested actions related to custom views.

    Note

    If this is the first time using Copilot in SharePoint in the library, it automatically generates up to three suggested columns based on the available files. These columns are auto-populated with metadata about your files and can be useful when creating views.

## Use a suggested prompt

1. From the chat panel, select an action. For this example, use **Show recently updated files first**.
2. In the chat box, review the instruction provided. If needed, modify the text to better suit your intent. When ready, select **Send** (![Screenshot of the send icon in the chat box.](sharepointonline/media/knowledge-agent/chat-box-send-icon.png)) to submit your action.
3. Based on your prompt, a view is generated. The view parameters are summarized in the chat panel.

    ![Sort column modified prompt_jpg](sharepointonline/media/knowledge-agent-create-views/sort-column-modified-prompt.jpg)

## Enter a custom prompt

1. In the chat panel’s text box, enter your own custom view instruction. When describing a view, consider what you want to see (filters) and how you want it grouped or sorted. This consideration helps ensure the view meets your needs.

    ![Show me files were product_advanced prompt_jpg](sharepointonline/media/knowledge-agent-create-views/show-me-files-were-product-advanced-prompt.jpg)

    Tip

    You can use Copilot in SharePoint to show and hide columns, sort, filter, and group. Here are some sample prompts that you can use on libraries containing different document types:

    - **Invoices**: Show me past due invoices, grouped by vendor and sorted by amount due.
    - **Product specs**: Show me products with a release date in 2020 and sort by market positioning.
    - **HR policy documents**: Display HR policies by category showing only those that are already in effect.
    - **Project plans**: I want to see project plans grouped by phase and sorted by start date. Show the owner column and hide the location column.
2. Select **Send** (![Screenshot of the send icon in the chat box.](sharepointonline/media/knowledge-agent/chat-box-send-icon.png)) to submit your action.
3. Based on your prompt, a view is created and summarized in the chat panel.

    ![Show me files were product with chat response](sharepointonline/media/knowledge-agent-create-views/show-me-files-were-product-with-chat-response.jpg)

    Tip

    In the chat panel, you can see a full description of the view created. The view is also reflected in the document library.

    [![Filter on Athletics and group by product_advanced prompt_jpg.](sharepointonline/media/knowledge-agent-create-views/filter-on-athletics-and-group-by-product-advanced-prompt.jpg)](sharepointonline/media/knowledge-agent-create-views/filter-on-athletics-and-group-by-product-advanced-prompt.jpg#lightbox)

    The generated view might also apply visual cues to help highlight important information in the library. For example, filtered results or grouped items might appear together, making it easier to quickly identify relevant files. These visual changes are part of the view configuration and reflect filters, grouping, and sorting defined by the prompt.

    Tip

    Copilot in SharePoint can generate views from library metadata. In this example, it groups files by product line, sorts by document type, and filters to display only graphene mesh content.

    [![Doc screenshot - views _ last tip complex prompt.](sharepointonline/media/knowledge-agent-create-views/doc-screenshot-views-last-tip-complex-prompt.jpg)](sharepointonline/media/knowledge-agent-create-views/doc-screenshot-views-last-tip-complex-prompt.jpg#lightbox)

## Save your changes

1. When you're ready to save the view you created and any other changes you made, select **Save changes**.
2. On the **Save changes to library?** confirmation screen, verify that you want to update the **current library view** or save as a **new view**, and then select **Apply changes**.

    Tip

    If you create a new view, the name of the library is appended with a numerical value. Future updates will improve the naming experience, but for now you can rename the view from the library command bar.
3. You're returned to the updated library and the view you created. Views created by using Copilot in SharePoint are public views and are visible to everyone who uses the document library.

## Requirements and limitations

- **Supported view actions**: Show column, Hide column, Sort, Filter, and Group-By.
- **Supported column types for filtering**: Choice, Number, Text, DateTime, Boolean, Currency, and MMD.
- **Supported column types for column creation**: Choice, Number, Text, DateTime, Boolean, Note, Currency, URL, and MMD.
- **Supported languages**: All languages supported through [Microsoft Copilot](https://support.microsoft.com/topic/26de43a1-c176-4908-bef7-29c8c37ac7ce) for text-based prompts and responses, but it can only process files in English.
- **Limitations**:

    - Encrypted files can't be analyzed to generate metadata for views.
    - Copilot in SharePoint doesn't yet support column ordering, column width changes, or conditional formatting of views.
    - Personal views aren't currently supported. Views created by using Copilot in SharePoint are public views that are visible to everyone who uses the document library.

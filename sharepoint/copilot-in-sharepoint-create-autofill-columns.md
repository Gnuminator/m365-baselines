---
source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-create-autofill-columns
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aAA0oxASmwFGTwZdx8IEzNtuoXg="
last_modified: Fri, 04 Dec 2026 03:16:18 GMT
learn_updated_at: 2026-10-06T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/copilot-in-sharepoint-create-autofill-columns
sha256: 20fbdd5c2dda4009171f77fc89993365f920c526309e1dd8637f8254e3a79213
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create autofill columns - SharePoint in Microsoft 365

Copilot in SharePoint helps you automatically generate metadata for your document libraries using autofill columns.

The Create autofill columns capability analyzes files in the library and suggests metadata columns and extraction prompts. These columns automatically populate metadata from file content, helping organize libraries, improve discovery, and support automation scenarios.

## Get suggested columns and metadata

To get suggested columns and metadata based on the first 20 files in your document library, follow these steps.

1. Launch the quick action.
2. Use a suggested prompt or enter a custom prompt.
3. Save your changes.

### Launch the quick action

1. Select the Copilot in SharePoint icon in the lower-right corner of your document library.
2. From the quick actions menu, select **Create autofill columns**.
3. The chat panel opens and displays a list of suggested prompts related to the creation of columns.

    Note

    If this is the first time using Copilot in SharePoint in the library, it will automatically suggest up to three columns based on the available files.
4. You can also request your own column in the chat panel.

### Use a suggested prompt

1. From the chat panel, select an action. For this example, we use create autofill columns or add autofill columns.
2. In the chat box, review the instruction provided. If needed, you can modify the text to better suit your intent. Once you're ready, select **Send** to submit your action.
3. AI analyzes up to 20 recent files in the document library to generate column suggestions. These files are selected across supported file types (such as Office documents and PDF files) to provide representative analysis.

    If you select specific files before running Autofill, AI analyzes only the selected files.

    The suggested columns appear highlighted and marked as AI-generated. This might take a few moments.

    [![Create autofill columns - suggestions.](sharepointonline/media/knowledge-agent-organize-files/create-autofill-columns-suggestions.jpg)](sharepointonline/media/knowledge-agent-organize-files/create-autofill-columns-suggestions.jpg#lightbox)

    Tip

    The suggested column information is summarized in the chat panel. [![Create autofill columns - suggestions chat panel](sharepointonline/media/knowledge-agent-organize-files/create-autofill-columns-suggestions-chat-panel.jpg)](sharepointonline/media/knowledge-agent-organize-files/create-autofill-columns-suggestions-chat-panel.jpg#lightbox)
4. Review the suggested columns and the associated metadata to make sure they're appropriate for your content.
5. To remove a suggested column:

    - From the document library page, select the column name, and then select **Remove column**.
    - From the chat panel, on the column card, select **Remove**.
6. To rename the column or to refine the metadata in a suggested column:

    - From the document library page, select the column name, and then select **Edit column**.
    - From the chat panel, on the column card, select **Edit**.
7. On the **Edit column** panel, you can change the column name or modify the instruction that generates the metadata. After you edit the instruction, test it on up to 10 files to make sure it gives you the information you want. When you're done making changes for that column, select **Save**.

### Enter a custom prompt

1. In the chat panel's text box, enter your own instruction.

    Tip

    When requesting a column, be sure to specify a clear name and what type of information you would like to capture (for example, reason for document creation or project rationale), as well as any specifics around format and length. This helps ensure the column meets your needs. [![Create autofill columns - complex prompt](sharepointonline/media/knowledge-agent-organize-files/create-autofill-columns-complex-prompt.jpg)](sharepointonline/media/knowledge-agent-organize-files/create-autofill-columns-complex-prompt.jpg#lightbox)
2. Select **Send** to submit your action.

### Save your changes

1. When you're ready to save all of the column changes, select **Save changes**.
2. On the **Save and apply your changes?** confirmation screen, verify that you want to update the current library view or save as a new view, and then select **Apply changes**.

    Tip

    If you create a new view, it will be the name of the library appended with a numerical value. The naming experience will be improved in future updates, but for now you can rename the view from the library command bar.
3. You're returned to the updated library, and processing begins for up to the first 20 files in the library. You can verify and monitor the progress in the [activity panel](copilot-in-sharepoint-file-processing-status#view-the-activity-panel).
4. After these prompts are saved on a column, any new files uploaded to the library are automatically processed, and the extracted information is saved to the corresponding columns.

### Newly uploaded files

After you save the changes and create autofill metadata columns for a library, all newly uploaded files are automatically processed with metadata. This applies regardless of whether the uploader has a Copilot license. Any new file added to the library will have metadata applied automatically.

All newly added files are also included as part of your Copilot benefits. Even if the library is connected to a pay-as-you-go meter, new files in this library are not charged at a pay-as-you-go rate and are instead covered by the Copilot license.

### Apply changes to existing files

You can apply the same metadata logic to existing files in the library by selecting the files you want to process. Once selected, select the **Autofill** button to get documents processed and updated with metadata.

[![Autofill menu](sharepointonline/media/knowledge-agent-organize-files/autofill-menu.png)](sharepointonline/media/knowledge-agent-organize-files/autofill-menu.png#lightbox)

## Advanced Autofill

Advanced Autofill uses Copilot Credits to process documents faster when you need additional processing capacity. It’s available only to organizations that have turned on usage-based billing for Copilot in SharePoint.

Site admins can turn on Advanced Autofill for all site members by sharing their Copilot Credits with the site. Once turned on, Autofill uses advanced processing whenever it runs on the site.

If Copilot Credits are unavailable, Autofill uses the processing capacity included with each user’s Microsoft 365 Copilot license until credits are available again.

## Set up Advanced Autofill

Only site admins can change the Advanced Autofill setting.

To turn on Advanced Autofill on a SharePoint site:

1. On the SharePoint site, select **Settings**.
2. Open the **Site AI** panel.
3. Under **Advanced Autofill columns**, turn on **Share credits for advanced autofill columns**.

Note

Site admins can only share Copilot Credits from their own account.

## Requirements and limitations

- **Supported file types:** .csv, .docx, .pdf, .xlsx, and other Microsoft 365-compatible formats.
- **Supported languages:** All languages supported through [Microsoft Copilot](https://support.microsoft.com/topic/26de43a1-c176-4908-bef7-29c8c37ac7ce) for text-based prompts and responses, but can only process files in English.
- **Supported column types:** Text, Multiple lines of text, Number, Yes/No, Date and time, Choice, Hyperlink, Currency, and Managed metadata.
- **Limitations:**
    - Person or Group, Location, Image, and Lookup column types are currently unsupported.
    - For optimal performance, we recommend adding no more than 10 columns per library and processing files no larger than 65 pages.
    - Copilot in SharePoint can process files only, not folders. If files within a folder are used to configure the library, the configuration applies to the entire library.
    - Copilot in SharePoint processes up to 20 files during initial column configuration. To extract information from additional files, select the files and choose **Autofill columns** &gt; **Autofill** from the command bar. You can monitor progress by selecting **Autofill columns** &gt; **View autofill activity**.
- If a managed metadata column type is used, it can only use the first 100 terms of a mapped term set. If a preferred term or synonym matches, the preferred term is saved to the column.
- Encrypted files cannot be analyzed, and their metadata is not included in the results. If encrypted files are present, they may appear as not processed.
- Copilot in SharePoint can configure document libraries only. The following library types aren't supported: FormServerTemplates, SitePages, Style Library, and SiteAssets.
- This service is available only for SharePoint sites — including hub sites, sites associated to a hub site, and the primary site of a site collection. Subsites aren't supported.

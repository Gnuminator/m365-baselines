---
source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-file-processing-status
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Tpi44ZS+QHUaZPR3u5CAOWngc3k="
last_modified: Fri, 04 Dec 2026 19:27:08 GMT
learn_updated_at: 2026-09-25T11:57:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/copilot-in-sharepoint-file-processing-status
sha256: 21653861e7ba315a079ef81cdae8584d33e4f35f3ddb43a24345bf34160de6bc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Monitor file processing status - SharePoint in Microsoft 365

You can monitor real-time updates on files processed in a SharePoint library. This feature lets you:

- See when a file is being processed.
- Check the status of the file: **In progress**, **Completed**, or **Failed**.
- Understand what worked, what didn’t, and why.

You can view the processing status for a file that is being processed, for a selected file or for all files in a document library.

## Prerequisites

To use this feature, you need:

- [Microsoft Copilot license](/en-us/microsoft-365/copilot/microsoft-365-copilot-licensing)
- [Copilot in SharePoint](copilot-in-sharepoint-get-started)

## Monitor the status of a file being processed

When you submit an on-demand request to process a file:

1. A message bar appears at the top of the library, indicating the action is in progress.
2. On the right side of the message bar, select **View status** to open the activity panel.
3. The activity panel shows the current action being processed.

## Monitor the status of any file

To view the processing status of one or more files:

1. In a SharePoint document library, select the files.
2. From the **More options** (**...**) menu next to the file name or on the command bar, select the service, and then select **View recent activity**.
3. The activity panel shows the current action being processed.

## Monitor the status of all files

To view the processing status of all files in the library:

1. In a SharePoint document library, on the command bar, select **More options** (**...**), select the service, and then select **View recent activity**.
2. The activity panel shows the current actions being processed.

## View the activity panel

The activity panel displays a list of file processing events, including:

- File name
- Summary of the action that was performed, or information about why it failed
- Processing status: **In progress**, **Completed**, or **Failed**
- Date and time of the event

Note

If you select no files or more than 30 files, the activity pane displays the processing status for the entire library, rather than for individual files.

### Filter activity options

By default, the panel shows activity for the last 60 days.

- To filter by date, select **Filter** &gt; **Date range**.
- To show only failed files, select **Filter** &gt; **Failed status**.

### Status definitions

| Status | Description |
| --- | --- |
| In progress | The service starts processing the file. A timestamp is displayed. |
| Completed | The service finishes processing successfully. A description of the completed actions is provided. |
| Failed | The service encounters an error. A description of the cause of the failure is provided. |

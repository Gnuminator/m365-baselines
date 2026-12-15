---
source: https://learn.microsoft.com/sharepoint/files-on-demand-mac
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1HqfUodmR1jEz7KeofzGdLXi6/s="
last_modified: Fri, 04 Dec 2026 07:02:43 GMT
learn_updated_at: 2025-11-17T04:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/files-on-demand-mac
sha256: cf33f2f623653f194cb27ad65d8fd80a2b9b5331d6c06a0615485e028f470ed9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set Files On-Demand states on Mac - SharePoint in Microsoft 365

With OneDrive Files On-Demand, files can be in one of three states. Each of these states corresponds to a file attribute state.

To query the current state of a file or folder, use the following command:

- /Applications/OneDrive.App/Contents/MacOS/OneDrive /getpin &lt;Path to file or folder&gt;

## Scriptable commands

Use the following commands to set file and folder states. Quit the OneDrive sync app before running these commands.

| **Files On-Demand state** | **File attribute state** | **Command** |
| --- | --- | --- |
| Always available | Pinned | /Applications/OneDrive.App/Contents/MacOS/OneDrive /pin &lt;path&gt; |
| Locally available | Clearpin | /Applications/OneDrive.App/Contents/MacOS/OneDrive /clearpin &lt;path&gt; |
| Online-only | Unpinned | /Applications/OneDrive.App/Contents/MacOS/OneDrive /unpin &lt;path&gt; |

Note

To set the file attribute state for all items within a folder, add the /r parameter. Pinning an online-only file makes the sync app download the file contents, and unpinning a downloaded file frees up space on the device by not storing the file contents locally. To set an online-only file or folder to "locally available," you must first set it to "always available."

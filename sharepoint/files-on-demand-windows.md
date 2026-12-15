---
source: https://learn.microsoft.com/sharepoint/files-on-demand-windows
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "A1mEIuO61O/MT6KxqOhNrxYGnAI="
last_modified: Fri, 04 Dec 2026 03:49:16 GMT
learn_updated_at: 2025-11-17T04:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/files-on-demand-windows
sha256: ce896886e292d8aea6142ed789bc77f9ed87e5cf944db52c9ee05970ce79eb4d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set Files On-Demand states in Windows - SharePoint in Microsoft 365

With OneDrive Files On-Demand, files can be in one of three states. Each of these states corresponds to a file attribute state. To query the current state of a file or folder, use the following command:

- attrib &lt;Path to file or folder&gt;

## Scriptable commands

Use the following commands to set file and folder states.

| **Files On-Demand state** | **File attribute state** | **Command** |
| --- | --- | --- |
| Always available | Pinned | attrib +p &lt;path&gt; |
| Locally available | Clearpin | attrib -p &lt;path&gt; |
| Online-only | Unpinned | attrib +u &lt;path&gt; |

Note

Pinning an online-only file makes the sync app download the file contents, and unpinning a downloaded file frees up space on the device by not storing the file contents locally. To set an online-only file or folder to "locally available," you must first set it to "always available." If you meet the [Sync app requirements](https://support.office.com/article/cc0cb2b8-f446-445c-9b52-d3c2627d681e) and still can't see the Files On-Demand option under "Settings", make sure the service "Windows Cloud Files Filter Driver" start type is set to 2 (AUTO\_START). Enabling this feature sets the following registry key value to 2.`[HKLM\SYSTEM\CurrentControlSet\Services\CldFlt]"Start"="dword:00000002"`

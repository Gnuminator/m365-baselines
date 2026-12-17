---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-application-generated
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "CXbSPKLO0wdU2VWNJYnqfs1x1us="
last_modified: Sun, 06 Dec 2026 06:34:37 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-application-generated
sha256: 9feb86cfe76fe68d5c25f9e3f5075a3f452874f362c8c4447ae78ee1369a08e6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Application Generated - Windows 10

Audit Application Generated generates events for actions related to Authorization Manager [applications](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc770563%28v=ws.11%29).

Audit Application Generated subcategory is out of scope of this document, because [Authorization Manager](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc726036%28v=ws.11%29) is very rarely in use and it is deprecated starting from Windows Server 2012.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | IF | IF | IF | IF | IF – if you use [Authorization Manager](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc726036%28v=ws.11%29) in your environment and you need to monitor events related to Authorization Manager [applications](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc770563%28v=ws.11%29), enable this subcategory. |
| Member Server | IF | IF | IF | IF | IF – if you use [Authorization Manager](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc726036%28v=ws.11%29) in your environment and you need to monitor events related to Authorization Manager [applications](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc770563%28v=ws.11%29), enable this subcategory. |
| Workstation | IF | IF | IF | IF | IF – if you use [Authorization Manager](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc726036%28v=ws.11%29) in your environment and you need to monitor events related to Authorization Manager [applications](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc770563%28v=ws.11%29), enable this subcategory. |

**Events List:**

- 4665: An attempt was made to create an application client context.
- 4666: An application attempted an operation.
- 4667: An application client context was deleted.
- 4668: An application was initialized.

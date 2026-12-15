---
source: https://learn.microsoft.com/windows/deployment/usmt/usmt-technical-reference
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "BG7PZRcSniZMwuboIGPnlbBjTp0="
last_modified: Fri, 04 Dec 2026 09:40:37 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/usmt/usmt-technical-reference
sha256: 3b266e67dc5eac649e7ebcb372234b93c7ba1d6512ad959b98b9c87680d7508f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# User State Migration Tool (USMT) Technical Reference

The User State Migration Tool (USMT) is included with the Windows Assessment and Deployment Kit (Windows ADK). USMT provides a highly customizable user-profile migration experience for IT professionals.

The Windows ADK can be downloaded from the [Download and install the Windows ADK](/en-us/windows-hardware/get-started/adk-install) website.

USMT includes three command-line tools:

- ScanState.exe
- LoadState.exe
- UsmtUtils.exe

USMT also includes a set of three modifiable **.xml** files:

- MigApp.xml
- MigDocs.xml
- MigUser.xml

Additionally, custom **.xml** files can be created to support the organization's migration needs. A `Config.xml` file can also be created to specify files or settings to exclude from the migration.

USMT tools can be used on several versions of Windows operating systems. For more information, see [USMT requirements](usmt-requirements). For more information about previous releases of the USMT tools, see [User State Migration Tool (USMT) overview](/en-us/previous-versions/windows/hh825227%28v=win.10%29).

## USMT support for Microsoft Office

USMT in the currently supported versions of the Windows ADK supports migration of user settings for installations of Microsoft Office 2013 and 2016.

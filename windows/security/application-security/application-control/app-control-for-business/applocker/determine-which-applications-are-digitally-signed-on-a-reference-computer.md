---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/determine-which-applications-are-digitally-signed-on-a-reference-computer
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "468dSHi5KsFTvOPRqliUNuj7FEA="
last_modified: Fri, 04 Dec 2026 03:28:45 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/determine-which-applications-are-digitally-signed-on-a-reference-computer
sha256: ce6742b83dc5ae5fb0f906ea094d11dca50129172a3789b86eecff9ecf8844f8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Find digitally signed apps on a reference device

This article for the IT professional describes how to use AppLocker logs and tools to determine which applications are digitally signed.

The Windows PowerShell cmdlet **Get-AppLockerFileInformation** can be used to determine which apps installed on your reference devices are digitally signed. Perform the following steps on each reference computer that you used to define the AppLocker policy. The device doesn't need to be joined to the domain.

Membership in the local **Administrators** group, or equivalent, is the minimum required to complete this procedure.

## To determine which apps are digitally signed on a reference device

1. Run **Get-AppLockerFileInformation** with the appropriate parameters.

    The **Get-AppLockerFileInformation** cmdlet retrieves the AppLocker file information from a list of files or from an event log. File information that is retrieved can include publisher information, file hash information, and file path information. File information from an event log might not contain all of these fields. Files that aren't signed don't have any publisher information.
2. Analyze the publisher's name and digital signature status from the output of the command.

For command parameters, syntax, and examples, see [Get-AppLockerFileInformation](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/ee460961%28v=technet.10%29).

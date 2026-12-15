---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/executable-rules-in-applocker
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3zp8YPDpTwpQBXv6oSJLZmr5U3Q="
last_modified: Fri, 04 Dec 2026 03:29:17 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/executable-rules-in-applocker
sha256: 13beca2018410ebbaadb97c7aaa8b1bbbef3606b333a7fa525e2c7d1a5e0b79a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Executable rules in AppLocker

This article describes the file formats and available default rules for the executable rule collection.

AppLocker executable rules conceptually apply to files with the .exe and .com extensions that are associated with an app. However, AppLocker executable rules actually apply to any portable executable (PE) file, regardless of the file's extension. Because all of the default rules for the executable rule collection are based on folder paths, all files under those paths can run. The following table lists the default rules that are available for the executable rule collection.

| Purpose | Name | User | Rule condition type |
| --- | --- | --- | --- |
| Allow members of the local Administrators group access to run all executable files | (Default Rule) All files | BUILTIN\Administrators | Path: \* |
| Allow all users to run executable files in the Windows folder | (Default Rule) All files located in the Windows folder | Everyone | Path: %windir%\* |
| Allow all users to run executable files in the Program Files folder | (Default Rule) All files located in the Program Files folder | Everyone | Path: %programfiles%\* |

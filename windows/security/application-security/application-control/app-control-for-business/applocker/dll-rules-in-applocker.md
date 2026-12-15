---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/dll-rules-in-applocker
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+WFLCOD3TzGwKjlfaeV/YTrtDEU="
last_modified: Fri, 04 Dec 2026 03:29:22 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/dll-rules-in-applocker
sha256: 0b5affc87114e71f71458173bf086e4f215cbadc3b24a477b2c35b90a700cc96
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# DLL rules in AppLocker

This article describes the file formats and available default rules for the DLL rule collection.

AppLocker defines DLL rules to include only the following file formats:

- .dll
- .ocx

Important

If you use DLL rules, a DLL allow rule has to be created for each DLL that is used by all of the allowed apps, including Windows system files.

The following table lists the default rules that are available for the DLL rule collection.

| Purpose | Name | User | Rule condition type |
| --- | --- | --- | --- |
| Allows members of the local Administrators group to run all DLLs | (Default Rule) All DLLs | BUILTIN\Administrators | Path: \* |
| Allow all users to run DLLs in the Windows folder | (Default Rule) Microsoft Windows DLLs | Everyone | Path: %windir%\* |
| Allow all users to run DLLs in the Program Files folder | (Default Rule) All DLLs located in the Program Files folder | Everyone | Path: %programfiles%\* |

Caution

When DLL rules are used, AppLocker must check each DLL that an app loads. Therefore, users may experience a reduction in performance if DLL rules are used on computers that are resource constrained.

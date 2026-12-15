---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/understanding-applocker-rule-collections
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "RFgFTzoYizlsC/+Vj9vS+1guaPA="
last_modified: Fri, 04 Dec 2026 03:29:02 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/understanding-applocker-rule-collections
sha256: bfe19aca4f53c7af1d1ea41cf54c7c22b6cab926c139e5b28955b7c2bb50cfab
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understanding AppLocker rule collections

This article explains the five different types of AppLocker rule collections used to enforce AppLocker policies.

An AppLocker rule collection is a set of rules that apply to one of five types:

- Executable files: .exe and .com
- Windows Installer files: .msi, mst, and .msp
- Scripts: .ps1, .bat, .cmd, .vbs, and .js
- DLLs: .dll and .ocx
- Packaged apps and packaged app installers: .appx

Important

Each app can load several DLLs, and AppLocker must check each DLL before it's allowed to run. Be sure you create DLL allow rules for every DLL that is used by any of the allowed apps. Denying some DLLs from running can also create app compatibility problems.

DLL rules might cause performance problems on some computers which are already resource constrained.

As a result, the DLL rule collection isn't enabled by default.

For info about how to enable the DLL rule collection, see [Enable the DLL rule collection](enable-the-dll-rule-collection).

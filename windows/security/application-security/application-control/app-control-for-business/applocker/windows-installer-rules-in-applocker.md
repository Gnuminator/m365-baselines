---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/windows-installer-rules-in-applocker
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "wgFZARN1+yZh7ECrYz/8/decqPA="
last_modified: Fri, 04 Dec 2026 03:29:19 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/windows-installer-rules-in-applocker
sha256: e9438728f948013801cd70a17be82fce7ca62a6971af9eade23705df2a2c92f1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Installer rules in AppLocker

This article describes the file formats and available default rules for the Windows Installer rule collection.

AppLocker defines Windows Installer rules to include only the following file formats:

- .msi
- .msp
- .mst

The purpose of this collection is to allow you to control the installation of files on client computers and servers through Group Policy or the Local Security Policy snap-in. The following table lists the default rules that are available for the Windows Installer rule collection.

| Purpose | Name | User | Rule condition type |
| --- | --- | --- | --- |
| Allow members of the local Administrators group to run all Windows Installer files | (Default Rule) All Windows Installer files | BUILTIN\Administrators | Path: \* |
| Allow all users to run Windows Installer files that are digitally signed | (Default Rule) All digitally signed Windows Installer files | Everyone | Publisher: \* (all signed files) |
| Allow all users to run Windows Installer files that are located in the Windows Installer folder | (Default Rule) All Windows Installer files in %systemdrive%\Windows\Installer | Everyone | Path: %windir%\Installer\* |

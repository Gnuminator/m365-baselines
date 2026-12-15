---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/requirements-to-use-applocker
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jb6HIs0tlHHgQM0dE+Bvf40EfKQ="
last_modified: Fri, 04 Dec 2026 02:44:11 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/requirements-to-use-applocker
sha256: 54a11c7f4a7f1300090827c775c0bc452cf3cd4f00b7e4e4aca01da3d2455008
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Requirements to use AppLocker

This article for the IT professional lists software requirements to use AppLocker on the supported Windows operating systems.

## General requirements

To use AppLocker, you need:

- A device running a supported operating system to create the rules. The computer can be a domain controller.
- For Group Policy deployment, at least one device with the Group Policy Management Console (GPMC) or Remote Server Administration Tools (RSAT) installed to host the AppLocker rules.
- Devices running a supported operating system to enforce the AppLocker rules that you create.

Note

As of [KB 5024351](https://support.microsoft.com/help/5024351), Windows 10 versions 2004 and newer and all Windows 11 versions no longer require a specific edition of Windows to enforce AppLocker policies.

## Operating system requirements

The following table shows the Windows versions on which AppLocker features are supported.

| Version | Can be configured | Can be enforced | Available rules | Notes |
| --- | --- | --- | --- | --- |
| Windows 10 and Windows 11 | Yes | Yes | Packaged apps  Executable  Windows Installer  Script  DLL | Policies are supported on all editions Windows 10 version 2004 and newer with [KB 5024351](https://support.microsoft.com/help/5024351).  Windows versions older than version 2004, including Windows Server 2019: <br>- Policies deployed through GP are only supported on Enterprise and Server editions.<br>- Policies deployed through MDM are supported on all editions. |
| Windows Server 2019  Windows Server 2016  Windows Server 2012 R2 | Yes | Yes | Packaged apps  Executable  Windows Installer  Script  DLL |  |
| Windows 8.1 Pro | Yes | No | N/A |  |
| Windows 8.1 Enterprise | Yes | Yes | Packaged apps  Executable  Windows Installer  Script  DLL |  |

AppLocker isn't supported on versions of the Windows operating system not listed in the preceding table.

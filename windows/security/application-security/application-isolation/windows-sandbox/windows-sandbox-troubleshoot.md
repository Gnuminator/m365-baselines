---
source: https://learn.microsoft.com/windows/security/application-security/application-isolation/windows-sandbox/windows-sandbox-troubleshoot
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Qn29wv5/ty3kvtsn6ZdjTNew090="
last_modified: Fri, 04 Dec 2026 13:37:25 GMT
learn_updated_at: 2025-07-21T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/windows-sandbox-troubleshoot
sha256: 11b251b54a16d178b68dc33551e0abffdae37db4b8530bcd9901134b917e3435
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot Windows Sandbox

This article lists some common issues with Windows Sandbox and possible solutions. To submit feedback about Windows Sandbox, see [Where can I provide feedback?](windows-sandbox-faq#where-can-i-provide-feedback)

| Error | Possible Solution |
| --- | --- |
| `WININET_E_NAME_NOT_RESOLVED` `WU_E_PT_ENDPOINT_UNREACHABLE` | Upgrade to Windows Sandbox app fails because user isn't connected to internet or network adapter is connected but no internet connection. Check your internet connection. |
| `ERROR_FILE_NOT_FOUND` | `.wsb` config file provided by the user doesn't exist. Make sure that the path to the `.wsb` file is correct. |
| `E_INVALIDARG` | The `.wsb` file provided by the user is invalid or has errors. Check the `.wsb` file. |
| `REGDB_E_IIDNOTREG` | Verify if Windows Sandbox component is enabled under 'Turn Windows features on or off'. For more information, see [Install Windows Sandbox](windows-sandbox-install) |
| `The following settings are enforced by your IT administrator.` | `.wsb` file has a setting enabled that is controlled via group policy. |
| `No hypervisor was found. Please enable hypervisor support.` | Windows Sandbox only supports Hyper-V Hypervisor. Third-party hypervisors are not supported. Ensure that Hyper-V is enabled. |
| `Cannot upgrade to the latest version of Windows Sandbox` | Ensure that your device has access to the Internet, Windows Update and Microsoft Store. Beginning with Windows 11, version 24H2, the old Windows Sandbox app attempts to download the latest version from the Store. If the upgrade fails initially, installation continues in the background while the user can still use the app. Additionally, the app is queued in the "Updates & downloads" section of the Microsoft Store app for users who wish to install it manually. |
| `E_FAIL`, or `E_UNEXPECTED` or general failure during installation. | Possible causes: - Installing Windows Sandbox is disabled via group policy. Check with your IT Admin. - Timeout error where we can't reach the Microsoft Store. Try again later. |
| `Error 0x80070005 Access is Denied` | Windows Sandbox uses the WDAGUtilityAccount, which has somme restrictions. Trying to map a Host folder to the Sandbox Desktop will trigger this error, for example. Mapping to a new subfolder of the Desktop will not. |

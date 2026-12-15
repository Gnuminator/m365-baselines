---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/applocker-functions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1CUlyv9YypJTeSyZMBNLGrTfab0="
last_modified: Fri, 04 Dec 2026 03:29:28 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/applocker-functions
sha256: 9f868cc7921fe6df71fb68eff611d526760a42a324e81d998db202f14c4812be
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# AppLocker functions

This article for the IT professional lists the functions and security levels for AppLocker.

## Functions

- [SaferGetPolicyInformation Function](/en-us/windows/win32/api/winsafer/nf-winsafer-safergetpolicyinformation)
- [SaferCreateLevel Function](/en-us/windows/win32/api/winsafer/nf-winsafer-safercreatelevel)
- [SaferCloseLevel Function](/en-us/windows/win32/api/winsafer/nf-winsafer-safercloselevel)
- [SaferIdentifyLevel Function](/en-us/windows/win32/api/winsafer/nf-winsafer-saferidentifylevel)
- [SaferComputeTokenFromLevel Function](/en-us/windows/win32/api/winsafer/nf-winsafer-safercomputetokenfromlevel)
- [SaferGetLevelInformation Function](/en-us/windows/win32/api/winsafer/nf-winsafer-safergetlevelinformation)
- [SaferRecordEventLogEntry Function](/en-us/windows/win32/api/winsafer/nf-winsafer-saferrecordeventlogentry)
- [SaferiIsExecutableFileType Function](/en-us/windows/win32/api/winsafer/nf-winsafer-saferiisexecutablefiletype)

## Security level ID

AppLocker uses the security level IDs to specify the access requirements to files listed in policies. The following table shows those security levels supported in AppLocker.

| Security level ID | AppLocker |
| --- | --- |
| SAFER\_LEVELID\_FULLYTRUSTED | Supported |
| SAFER\_LEVELID\_NORMALUSER | Not supported |
| SAFER\_LEVELID\_CONSTRAINED | Not supported |
| SAFER\_LEVELID\_UNTRUSTED | Not supported |
| SAFER\_LEVELID\_DISALLOWED | Supported |

Note

URL zone ID isn't supported in AppLocker.

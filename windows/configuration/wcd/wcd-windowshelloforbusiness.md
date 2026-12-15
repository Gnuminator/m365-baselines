---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-windowshelloforbusiness
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "mL1VZ9JFvc2Mpcrs8464GgAqWEo="
last_modified: Sat, 05 Dec 2026 08:59:53 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-windowshelloforbusiness
sha256: 6988dd1122e77f6e981a0faf9050abb9ef876ed6af0b33fb61a04c186886b035
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# WindowsHelloForBusiness

Use WindowsHelloForBusiness settings to specify whether [FIDO2 security keys for Windows Hello](https://blogs.windows.com/business/2018/04/17/windows-hello-fido2-security-keys/) can be used to sign in to a Windows device configured for [Shared PC mode](wcd-sharedpc).

## Applies to

| Setting groups | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| SecurityKeys | ✅ |  |  |  |

## SecurityKeys

Select the value:

- `0`: Security keys for Windows Hello are disabled.
- `1`: Security keys for Windows Hello are enabled on [Shared PCs](wcd-sharedpc).

---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-stickers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "D191YuAaCKe6XT5aapKda50EaNQ="
last_modified: Fri, 04 Dec 2026 05:48:51 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-stickers
sha256: 669c91e4e1d9da87bd758259201ee09810087b47dc4bc60d26dd7196adb7449e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Stickers Policy CSP

## EnableStickers

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ❌ Pro  ❌ Enterprise  ❌ Education  ❌ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 22H2 [10.0.22621] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Stickers/EnableStickers
```

This policy setting allows you to control whether you want to allow stickers to be edited and placed on Desktop.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Disabled. |
| 1 | Enabled. |

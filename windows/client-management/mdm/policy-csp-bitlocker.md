---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-bitlocker
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/mx9ahkEcOBFlmpRMPgIkXOj0RU="
last_modified: Fri, 04 Dec 2026 05:48:09 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-bitlocker
sha256: 1a28e103ba281f2384561e8154de9c79600c2f75827a47f29058a80486fe7cfc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Bitlocker Policy CSP

Note

To manage encryption of PCs and devices, use [BitLocker CSP](bitlocker-csp).

## EncryptionMethod

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1607 [10.0.14393] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Bitlocker/EncryptionMethod
```

This policy specifies the BitLocker Drive Encryption method and cipher strength.

The following list shows the supported values:

- 3 - AES-CBC 128-bit
- 4 - AES-CBC 256-bit
- 6 - XTS-AES 128-bit
- 7 - XTS-AES 256-bit

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Allowed Values | Range: `[0-4294967295]` |
| Default Value | 6 |

---
source: https://learn.microsoft.com/windows/configuration/keyboard-filter/wekf-scancodeadd
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UPkJqgIu7d2R3KOuMhA2NtOZWVA="
last_modified: Sat, 05 Dec 2026 08:59:30 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/keyboard-filter/wekf-scancodeadd
sha256: 9f680e3af73b54bc731f766c271578fe7f382ff47555e0f76667206ac5f05d5b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# WEKF_Scancode.Add

**Supported Editions** ✅ IoT Enterprise LTSC✅ IoT Enterprise ✅ Enterprise LTSC✅ Enterprise ✅ Education

This method adds a new custom scan code combination and enables Keyboard Filter to block the new combination.

## Syntax

```powershell
[Static] uint32 Add(
    [In] string Modifiers,
    [In] uint16 Scancode
);
```

## Parameters

**Modifers** The modifier keys that are part of the key combination to block.

**Scancode** The hardware scan code of the key to block.

## Return Value

Returns an HRESULT value that indicates [WMI non-error constant](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error constant](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

**WEKF\_Scancode.Add** creates a new **WEKF\_Scancode** object and sets the **Enabled** property of the new object to **true**.

If a **WEKF\_Scancode** object already exists with same *Modifiers* and *Scancode* properties, then **WEKF\_Scancode.Add** returns an error code and doesn't create a new object or modify any properties of the existing object. If the existing **WEKF\_Scancode** object has the **Enabled** property set to **false**, Keyboard Filter doesn't block the scan code.

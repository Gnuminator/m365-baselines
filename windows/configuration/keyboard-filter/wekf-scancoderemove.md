---
source: https://learn.microsoft.com/windows/configuration/keyboard-filter/wekf-scancoderemove
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "cpFaEuMP3udCF18kKjYzD49XpzQ="
last_modified: Sat, 05 Dec 2026 08:59:31 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/keyboard-filter/wekf-scancoderemove
sha256: a880d8a87426a83b24573889f8177fa66549002a6a53f89d0bb7a08ce8b5863b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# WEKF_Scancode.Remove

**Supported Editions** ✅ IoT Enterprise LTSC✅ IoT Enterprise ✅ Enterprise LTSC✅ Enterprise ✅ Education

This method removes a custom scan code key combination, causing Keyboard Filter to stop blocking the removed combination.

## Syntax

```powershell
[Static] uint32 Remove(
    [In] string Modifiers,
    [In] uint16 Scancode
);
```

## Parameters

**Modifiers** The modifier keys of the combination to remove.

**Scancode** The scan code of the combination to remove.

## Return Value

Returns an HRESULT value that indicates [WMI non-error constant](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error constant](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

**WEKF\_Scancode.Remove** removes an existing **WEKF\_Scancode** object. If the object doesn't exist, **WEKF\_Scancode.Remove** returns an error with the value 0x8007007B.

Because this method is static, you can't call it on an object instance, but must instead call it at the class level.

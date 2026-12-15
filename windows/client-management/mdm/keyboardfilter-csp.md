---
source: https://learn.microsoft.com/windows/client-management/mdm/keyboardfilter-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "yKEeeX/0R+b7OPVcOFdkaei9PZ4="
last_modified: Fri, 04 Dec 2026 05:46:46 GMT
learn_updated_at: 2026-12-02T18:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/keyboardfilter-csp
sha256: 61358bc0e54aa3ce5fb9c6088ebf32f16d514ad5217fbc20e01e200ca58a7758
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# KeyboardFilter CSP

![Logo of Windows Insider.](images/insider.png)

Important

This CSP contains some settings that are under development and only applicable for [Windows Insider Preview builds](/en-us/windows-insider/). These settings are subject to change and may have dependencies on other features or services in preview.

The following list shows the KeyboardFilter configuration service provider nodes:

- ./Device/Vendor/MSFT/KeyboardFilter
    - BlockedKeys
    - BlockedScancodes
    - BreakoutKeyScancode
    - DisableAccessibilitySettings
    - DisableKeyboardFilterForAdministrators
    - Status

## BlockedKeys

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/KeyboardFilter/BlockedKeys
```

Get operations return a comma-delimited string of keys and key combinations that are currently blocked. Returned list doesn't include scancodes that have been blocked. Use BlockedScancodes to retrieve blocked scancodes and modifier+scancode combinations.

Replace operations expect a comma-delimited string of keys or modifier(s)+key values and sets them as blocked keys. Invalid keys result in an error. All keys are case-insensitive; to block upper-case letters, specify shift+letter. To block comma, space, tab, or other special characters, specify the key name. Examples of valid key names and modifier names can be found here: [Keyboard Filter key names](/en-us/windows/configuration/keyboard-filter/keyboardfilter-key-names).

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Get, Replace |
| Allowed Values | List (Delimiter: `,`) |
| Default Value | "" |

## BlockedScancodes

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/KeyboardFilter/BlockedScancodes
```

Get operations return a comma-delimited string of scancodes and modifier+scancode combinations that are currently blocked in hexadecimal format without the "0x" prefix. Returned list doesn't include keys that have been blocked. Use GetBlockedKeys to retrieve blocked keys and key combinations.

Replace operations expect a comma-delimited string of scancodes or modifier(s)+scancode values in hexadecimal and sets them as blocked scancodes. When specifying hexadecimal values, don't include the "0x" prefix. Invalid inputs result in an error. Examples of modifier names can be found here: [Keyboard Filter key names](/en-us/windows/configuration/keyboard-filter/keyboardfilter-key-names). Valid scancodes can be found here: [Scan codes](/en-us/windows/win32/inputdev/about-keyboard-input#scan-codes).

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Get, Replace |
| Allowed Values | List (Delimiter: `,`) |
| Default Value | "" |

## BreakoutKeyScancode

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/KeyboardFilter/BreakoutKeyScancode
```

Get or set the scancode that forces the device to the login screen when pressed five times consecutively. The value is the string representation of the hexadecimal scancode (without the "0x" prefix). Defaults to "5b", the scancode for the "left windows key". Only set a single scancode; scancode combinations aren't supported. After setting this value, a reboot is required for the change to take effect.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Get, Replace |
| Default Value | 5b |

## DisableAccessibilitySettings

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/KeyboardFilter/DisableAccessibilitySettings
```

Determines if Accessibility settings (e.g. Ease of Access) are disabled. Defaults to false.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `bool` |
| Access Type | Get, Replace |
| Default Value | false |

**Allowed values**:

| Value | Description |
| --- | --- |
| false (Default) | Accessibility settings are honored. |
| true | Accessibility settings are disabled. |

## DisableKeyboardFilterForAdministrators

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/KeyboardFilter/DisableKeyboardFilterForAdministrators
```

Determines if Keyboard Filter should be disabled for administrators. Defaults to false. If an admin is currently signed in when this value is set, it will take effect on the next sign-in.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `bool` |
| Access Type | Get, Replace |
| Default Value | false |

**Allowed values**:

| Value | Description |
| --- | --- |
| false (Default) | Blocked keys and scancodes are blocked for Administrators. |
| true | Blocked keys and scancodes aren't blocked for Administrators. |

## Status

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/KeyboardFilter/Status
```

Returns the current status of the Keyboard Filter feature 0: Status unknown (default) 1: Keyboard Filter is currently enabled 2: Keyboard Filter is currently disabled 3: Keyboard Filter isn't available on this OS.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Get |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Unknown (default). |
| 1 | Enabled. |
| 2 | Disabled. |
| 3 | Not supported on this OS edition. |
| 4 | Reboot required to enable. |

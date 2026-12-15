---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-kioskbrowser
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Snn2vnZHu3fVH+J202umaIKY40w="
last_modified: Fri, 04 Dec 2026 05:48:28 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-kioskbrowser
sha256: 6730e999fef21b895f79d3e81a5b105471e6135b4d933d0b03a96ccc863c0845
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# KioskBrowser Policy CSP

## BlockedUrlExceptions

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1803 [10.0.17134] and later |

```User
./User/Vendor/MSFT/Policy/Config/KioskBrowser/BlockedUrlExceptions
```

```Device
./Device/Vendor/MSFT/Policy/Config/KioskBrowser/BlockedUrlExceptions
```

List of exceptions to the blocked website URLs (with wildcard support). This is used to configure URLs kiosk browsers are allowed to navigate to, which are a subset of the blocked URLs.

Note

This policy only applies to the Kiosk Browser app in Microsoft Store.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Allowed Values | List (Delimiter: `0xF000`) |

## BlockedUrls

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1803 [10.0.17134] and later |

```User
./User/Vendor/MSFT/Policy/Config/KioskBrowser/BlockedUrls
```

```Device
./Device/Vendor/MSFT/Policy/Config/KioskBrowser/BlockedUrls
```

List of blocked website URLs (with wildcard support). This is used to configure blocked URLs kiosk browsers can't navigate to.

Note

This policy only applies to the Kiosk Browser app in Microsoft Store.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Allowed Values | List (Delimiter: `0xF000`) |

## DefaultURL

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1803 [10.0.17134] and later |

```User
./User/Vendor/MSFT/Policy/Config/KioskBrowser/DefaultURL
```

```Device
./Device/Vendor/MSFT/Policy/Config/KioskBrowser/DefaultURL
```

Configures the default URL kiosk browsers to navigate on launch and restart.

Note

This policy only applies to the Kiosk Browser app in Microsoft Store.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

## EnableEndSessionButton

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1803 [10.0.17134] and later |

```User
./User/Vendor/MSFT/Policy/Config/KioskBrowser/EnableEndSessionButton
```

```Device
./Device/Vendor/MSFT/Policy/Config/KioskBrowser/EnableEndSessionButton
```

Enable/disable kiosk browser's end session button.

When the policy is enabled, the Kiosk Browser app shows a button to reset the browser. When the user selects the button, the app will prompt the user for confirmation to end the session. When the user confirms, the Kiosk browser will clear all browsing data (cache, cookies, etc.) and navigate back to the default URL.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 1 | Enable. |
| 0 (Default) | Disable. |

## EnableHomeButton

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1803 [10.0.17134] and later |

```User
./User/Vendor/MSFT/Policy/Config/KioskBrowser/EnableHomeButton
```

```Device
./Device/Vendor/MSFT/Policy/Config/KioskBrowser/EnableHomeButton
```

Enable/disable kiosk browser's home button.

Note

This policy only applies to the Kiosk Browser app in Microsoft Store.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 1 | Enable. |
| 0 (Default) | Disable. |

## EnableNavigationButtons

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1803 [10.0.17134] and later |

```User
./User/Vendor/MSFT/Policy/Config/KioskBrowser/EnableNavigationButtons
```

```Device
./Device/Vendor/MSFT/Policy/Config/KioskBrowser/EnableNavigationButtons
```

Enable/disable kiosk browser's navigation buttons (forward/back).

Note

This policy only applies to the Kiosk Browser app in Microsoft Store.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 1 | Enable. |
| 0 (Default) | Disable. |

## RestartOnIdleTime

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1803 [10.0.17134] and later |

```User
./User/Vendor/MSFT/Policy/Config/KioskBrowser/RestartOnIdleTime
```

```Device
./Device/Vendor/MSFT/Policy/Config/KioskBrowser/RestartOnIdleTime
```

Amount of time in minutes the session is idle until the kiosk browser restarts in a fresh state.

The value is an int 1-1440 that specifies the number of minutes the session is idle until the kiosk browser restarts in a fresh state. The default value is empty, which means there's no idle timeout within the kiosk browser.

Note

This policy only applies to the Kiosk Browser app in Microsoft Store.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Allowed Values | Range: `[1-1440]` |
| Default Value | 0 |

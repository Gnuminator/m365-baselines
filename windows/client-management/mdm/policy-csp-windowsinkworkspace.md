---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-windowsinkworkspace
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9jbKDJAivcDpDvYB82t1V2FrDMM="
last_modified: Fri, 04 Dec 2026 05:49:04 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-windowsinkworkspace
sha256: 1c785a907dc3af6776169076d8e32545741e182ab717c7f1147e1c4f9050e64c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# WindowsInkWorkspace Policy CSP

## AllowSuggestedAppsInWindowsInkWorkspace

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1607 [10.0.14393] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/WindowsInkWorkspace/AllowSuggestedAppsInWindowsInkWorkspace
```

Allow suggested apps in Windows Ink Workspace.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Not allowed. |
| 1 (Default) | Allowed. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | AllowSuggestedAppsInWindowsInkWorkspace |
| Friendly Name | Allow suggested apps in Windows Ink Workspace |
| Location | Computer Configuration |
| Path | Windows Components &gt; Windows Ink Workspace |
| Registry Key Name | Software\Policies\Microsoft\WindowsInkWorkspace |
| Registry Value Name | AllowSuggestedAppsInWindowsInkWorkspace |
| ADMX File Name | WindowsInkWorkspace.admx |

## AllowWindowsInkWorkspace

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1607 [10.0.14393] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/WindowsInkWorkspace/AllowWindowsInkWorkspace
```

Allow Windows Ink Workspace.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 2 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Access to ink workspace is disabled. The feature is turned off. |
| 1 | Ink workspace is enabled (feature is turned on), but the user can't access it above the lock screen. |
| 2 (Default) | Ink workspace is enabled (feature is turned on), and the user is allowed to use it above the lock screen. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | AllowWindowsInkWorkspace |
| Friendly Name | Allow Windows Ink Workspace |
| Element Name | Choose one of the following actions. |
| Location | Computer Configuration |
| Path | Windows Components &gt; Windows Ink Workspace |
| Registry Key Name | Software\Policies\Microsoft\WindowsInkWorkspace |
| ADMX File Name | WindowsInkWorkspace.admx |

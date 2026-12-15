---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-education
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "EuqWr/taBK47p6K/PQ0abpe+vXk="
last_modified: Fri, 04 Dec 2026 05:48:21 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-education
sha256: 1249deefb910ef3184fe83d7b6447798b9c4a1d21f52e1fe4592a24f992bea4f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Education Policy CSP

## AllowGraphingCalculator

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 [10.0.19041] and later |

```User
./User/Vendor/MSFT/Policy/Config/Education/AllowGraphingCalculator
```

This policy setting allows you to control whether graphing functionality is available in the Windows Calculator app.

- If you disable this policy setting, graphing functionality won't be accessible in the Windows Calculator app.
- If you enable or don't configure this policy setting, users will be able to access graphing functionality.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Disabled. |
| 1 (Default) | Enabled. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | AllowGraphingCalculator |
| Friendly Name | Allow Graphing Calculator |
| Location | User Configuration |
| Path | Windows Components &gt; Calculator |
| Registry Key Name | Software\Microsoft\Windows\CurrentVersion\Policies\Calculator |
| Registry Value Name | AllowGraphingCalculator |
| ADMX File Name | Programs.admx |

## DefaultPrinterName

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1709 [10.0.16299] and later |

```User
./User/Vendor/MSFT/Policy/Config/Education/DefaultPrinterName
```

This policy sets user's default printer.

The policy value is expected to be the name (network host name) of an installed printer.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

## EnableEduThemes

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 22H2 [10.0.22621] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Education/EnableEduThemes
```

This policy setting allows you to control whether EDU-specific theme packs are available in Settings &gt; Personalization.

- If you disable or don't configure this policy setting, EDU-specific theme packs won't be included.
- If you enable this policy setting, users will be able to personalize their devices with EDU-specific themes.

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

## IsEducationEnvironment

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 22H2 [10.0.22621] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Education/IsEducationEnvironment
```

This policy setting allows tenant to control whether to declare this OS as an education environment.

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

## PreventAddingNewPrinters

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1709 [10.0.16299] and later |

```User
./User/Vendor/MSFT/Policy/Config/Education/PreventAddingNewPrinters
```

Prevents users from using familiar methods to add local and network printers.

- If this policy setting is enabled, it removes the Add Printer option from the Start menu. (To find the Add Printer option, click Start, click Printers, and then click Add Printer). This setting also removes Add Printer from the Printers folder in Control Panel.

Also, users can't add printers by dragging a printer icon into the Printers folder. If they try, a message appears explaining that the setting prevents the action.

However, this setting doesn't prevent users from using the Add Hardware Wizard to add a printer. Nor does it prevent users from running other programs to add printers.

This setting doesn't delete printers that users have already added. However, if users haven't added a printer when this setting is applied, they can't print.

Note

You can use printer permissions to restrict the use of printers without specifying a setting. In the Printers folder, right-click a printer, click Properties, and then click the Security tab.

- If this policy is disabled, or not configured, users can add printers using the methods described above.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Allow user installation. |
| 1 | Prevent user installation. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | NoAddPrinter |
| Friendly Name | Prevent addition of printers |
| Location | User Configuration |
| Path | Control Panel &gt; Printers |
| Registry Key Name | Software\Microsoft\Windows\CurrentVersion\Policies\Explorer |
| Registry Value Name | NoAddPrinter |
| ADMX File Name | Printing.admx |

## PrinterNames

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1709 [10.0.16299] and later |

```User
./User/Vendor/MSFT/Policy/Config/Education/PrinterNames
```

This policy provisions per-user network printers.

The policy value is expected to be a `&#xF000;` separated list of printer names. The OS will attempt to search and install the matching printer driver for each listed printer.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Allowed Values | List (Delimiter: `0xF000`) |

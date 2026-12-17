---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/diagnosticdata
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "cbALQG9APQ8l1RF2pHmJug4MKSI="
last_modified: Fri, 04 Dec 2026 05:07:49 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/diagnosticdata
sha256: 1735f71dbbfb1746efa4040b9649fa6fa7586c1045340c73ecfca1ea7bf19d4e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation DiagnosticData

## Send required and optional diagnostic data about browser usage

## Supported versions

- Windows: ≥ 122
- macOS: ≥ 86
- Android: Not supported
- iOS: Not supported

## Description

This policy controls sending required and optional diagnostic data about browser usage to Microsoft.

Required diagnostic data is collected to keep Microsoft Edge secure, up to date and performing as expected.

Optional diagnostic data includes data about how you use the browser, websites you visit, and crash reports to Microsoft for product and service improvement.

Up to Microsoft Edge version 121, this policy isn't supported on Windows 10 devices. To control this data collection on Windows 10 for 121 and previous, IT admins must use the Windows diagnostic data group policy. This policy can either be 'Allow Telemetry' or 'Allow Diagnostic Data', depending on the version of Windows. Learn more about Windows 10 diagnostic data collection: https://go.microsoft.com/fwlink/?linkid=2099569

For Microsoft Edge version 122 and later, this policy is supported on Windows 10 devices to allow controlling Microsoft Edge data collection separately from Windows 10 diagnostics data collection.

Use one of the following settings to configure this policy:

'Off' turns off required and optional diagnostic data collection. This option isn't recommended.

'RequiredData' sends required diagnostic data but turns off optional diagnostic data collection. Microsoft Edge sends required diagnostic data to keep Microsoft Edge secure, up to date and performing as expected.

'OptionalData' sends optional diagnostic data includes data about browser usage, websites that are visited, crash reports sent to Microsoft for product and service improvement.

On Windows 7/macOS, this policy controls sending required and optional data to Microsoft.

If you don't configure this policy or disable it, Microsoft Edge defaults to the user's preference.

Policy options mapping:

- Off (0) = Off (Not recommended)
- RequiredData (1) = Required data
- OptionalData (2) = Optional data

Use the preceding information when configuring this policy.

## Policy options mapping:

>
> Use this information when configuring this policy.

- Off (0) = Off (Not recommended)
- RequiredData (1) = Required data
- OptionalData (2) = Optional data

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: No - Requires browser restart
- Per Profile: No
- Applies to a profile that is signed in with a Microsoft account: Yes

## Data type

- Integer

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: DiagnosticData
- GP name: Send required and optional diagnostic data about browser usage
- GP path (Mandatory): Administrative Templates/Microsoft Edge
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
Optional data
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): N/A
- Value name: DiagnosticData
- Value type: REG\_DWORD

#### Example registry value

```
0x00000002
```

## Mac information and settings

- Preference Key name: DiagnosticData
- Example value:

```xml
<integer>2</integer>
```

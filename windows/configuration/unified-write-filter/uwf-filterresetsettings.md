---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-filterresetsettings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bpu8sscjcR5bYPl0TYc4QKIqAhw="
last_modified: Fri, 04 Dec 2026 10:52:49 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-filterresetsettings
sha256: 39ccb49b57c9af3973938075bb511fdec59e032b2b99b98258c1ec99258f8e82
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Filter.ResetSettings

Restores UWF settings to the original configuration settings.

## Syntax

```powershell
UInt32 ResetSettings();
```

## Parameters

None.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

You must use an administrator account to reset UWF settings.

The original configuration settings are captured the first time that you enable UWF after you add UWF to your device by using **Turn Windows features on or off**. You can change the original configuration settings by using **Turn Windows features on or off** to remove and then add UWF, and then modifying the configuration to the desired state before you enable UWF.

If you added UWF to your device by using SMI settings in an unattend.xml file, the original configuration settings are captured when Windows 10 Enterprise is installed on your device.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |

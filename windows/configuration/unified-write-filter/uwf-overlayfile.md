---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-overlayfile
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GlM0hWBGHCk9ze3NklEygbMY4yY="
last_modified: Sat, 05 Dec 2026 08:59:41 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-overlayfile
sha256: a9ea2f61c463bf22b3252667e2a376e0c7a52d9367016c4bf9e3bef17ee88818
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_OverlayFile

Contains a file that is currently in the overlay for a volume protected by Unified Write Filter (UWF).

## Syntax

```powershell
class UWF_OverlayFile {
    [read] string FileName;
    [read] UInt64 FileSize;
};
```

## Members

The following table lists any properties that belong to this class.

### Properties

| Property | Data type | Qualifier | Description |
| --- | --- | --- | --- |
| FileName | string | [read] | The name of the file in the file overlay. |
| FileSize | UInt64 | [read] | The size of the file in the file overlay. |

### Remarks

You cannot use the **UWF\_ OverlayFile** class directly to get overlay files. You must use the **UWF\_Overlay.GetOverlayFiles** method to retrieve **UWF\_ OverlayFile** objects.

For more information about specific limitations and conditions when using the **GetOverlayFiles** method, see the **Remarks** section in the [UWF_Overlay.GetOverlayFiles](uwf-overlaygetoverlayfiles) topic in the UWF WMI provider technical reference.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |

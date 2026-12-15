---
source: https://learn.microsoft.com/windows/client-management/mdm/universalprint-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/0JKoNvVkkrmkkO+sRLnBiIYxpg="
last_modified: Fri, 04 Dec 2026 05:49:17 GMT
learn_updated_at: 2024-07-29T22:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/universalprint-csp
sha256: 0e5fc892fc2be6f15b399133120e020ffc41b11e320cd0883aa0d99b9bd455c4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UniversalPrint CSP

The table below shows the applicability of Windows:

| Edition | Windows 11 | Windows 10 |
| --- | --- | --- |
| Home | No | No |
| Pro | Yes | Yes |
| Windows SE | Yes | Yes |
| Business | Yes | Yes |
| Enterprise | Yes | Yes |
| Education | Yes | Yes |

The UniversalPrint configuration service provider (CSP) is used to add Universal Print-compatible printers to Windows client endpoints. Universal Print is a cloud-based printing solution that runs entirely in Microsoft Azure. It doesn't require any on-premises infrastructure. For more specific information, see [Discover Universal Print](/en-us/universal-print/discover-universal-print).

This CSP was added in Windows 11 and in Windows 10, version 21H2 July 2022 update [KB5015807](https://support.microsoft.com/topic/july-12-2022-kb5015807-os-builds-19042-1826-19043-1826-and-19044-1826-8c8ea8fe-ec83-467d-86fb-a2f48a85eb41).

The following example shows the UniversalPrint configuration service provider in tree format.

```console
./Vendor/MSFT
PrinterProvisioning
----UPPrinterInstalls
--------<GUID> (PrinterSharedID)
--------CloudDeviceID
--------PrinterSharedName
--------Install
--------Status
--------ErrorCode
```

**./Vendor/MSFT/PrinterProvisioning** The root node for the Universal Print PrinterProvisioning configuration service provider.

**UPPrinterInstalls**

This setting will install or uninstall a specific printer to a targeted user account.

Valid values:

- Install (default) - The printer is installed.
- Uninstall - The printer is uninstalled.

The data type is node (XML node). Supported operation is Get.

**`<GUID>` (PrinterSharedID)**

The Share ID is used to identify the Universal Print printer you want to install on the targeted user account. You can get the printer's Share ID in the printer's properties in the [Universal Print portal](/en-us/universal-print/reference/portal/navigate-azure-portal).

The data type is node (XML node). Supported operations are Get, Add, and Delete.

Note

The targeted user account must have access rights to the printer and to the Universal Print service.

**CloudDeviceID**

The Printer ID is used to identify the Universal Print printer you want to install on the targeted user account. You can get the printer's Printer ID in the printer's properties in the [Universal Print portal](/en-us/universal-print/reference/portal/navigate-azure-portal).

The data type is string/text (GUID). Supported operations are Get, Add, Delete, and Replace.

Note

The targeted user account must have access rights to the printer and to the Universal Print service.

**PrinterSharedName**

The Share Name is used to identify the Universal Print printer you want to install on the targeted user account. You can get the printer's Share Name in the printer's properties in the [Universal Print portal](/en-us/universal-print/reference/portal/navigate-azure-portal).

The data type is string/text. Supported operations are Get, Add, Delete, and Replace.

Note

The targeted user account must have access rights to the printer and to the Universal Print service.

**Install**

Installs the Universal Print printer. Supports async execute.

The data type is string/text (empty string). Supported operations are Get and Execute.

**Status**

The result status of the printer installation.

Valid values:

- 1 (default) - Installation completed successfully.
- 2 - Installation is in progress after receiving execute cmd.
- 4 - Installation failed.
- 8 - Installation initial status
- 32 - Unknown (not used)

The data type is int. Supported operations is Get.

**ErrorCode**

HRESULT of the last installation returned code.

The data type is int. Supported operation is Get.

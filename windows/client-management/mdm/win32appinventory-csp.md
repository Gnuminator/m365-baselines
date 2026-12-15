---
source: https://learn.microsoft.com/windows/client-management/mdm/win32appinventory-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JWYZ5uUf1RNBxGJ0WbaVCY8l1nQ="
last_modified: Fri, 04 Dec 2026 05:49:19 GMT
learn_updated_at: 2024-01-18T23:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/win32appinventory-csp
sha256: 40cf4da329235d22d3e7b934ab98f6d7f41631b4c6c983c46f79deec0522a3dd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Win32AppInventory CSP

The table below shows the applicability of Windows:

| Edition | Windows 10 | Windows 11 |
| --- | --- | --- |
| Home | No | No |
| Pro | Yes | Yes |
| Windows SE | No | Yes |
| Business | Yes | Yes |
| Enterprise | Yes | Yes |
| Education | Yes | Yes |

The Win32AppInventory configuration service provider is used to provide an inventory of installed applications on a device.

The following example shows the Win32AppInventory configuration service provider management objects in tree format as used by Open Mobile Alliance Device Management (OMA DM), OMA Client Provisioning, and Enterprise DM.

```
./Vendor/MSFT/Win32AppInventory
----Win32InstalledProgram
--------InstalledProgram
------------Name
------------Publisher
------------Version
------------Language
------------RegKey
------------Source
------------MsiProductCode
------------MsiPackageCode
```

**./Vendor/MSFT/Win32AppInventory** The root node for the Win32AppInventory configuration service provider.

The supported operation is Get.

**Win32InstalledProgram** This represents an inventory of installed Win32 applications on the device.

The supported operation is Get.

**Win32InstalledProgram/*InstalledProgram*** A node that contains information for a specific application.

**Win32InstalledProgram/*InstalledProgram*/Name** A string that specifies the name of the application.

The supported operation is Get.

**Win32InstalledProgram/*InstalledProgram*/Publisher** A string that specifies the publisher of the application.

The supported operation is Get.

**Win32InstalledProgram/*InstalledProgram*/Version** A string that specifies the version of the application.

The supported operation is Get.

**Win32InstalledProgram/*InstalledProgram*/Language** A string that specifies the language of the application.

The supported operation is Get.

**Win32InstalledProgram/*InstalledProgram*/RegKey** A string that specifies product code or registry subkey.

For MSI-based applications, this string is the product code.

For applications found in Add/Remove Programs, this string is the registry subkey.

The supported operation is Get.

**Win32InstalledProgram/*InstalledProgram*/Source** A string that specifies where the application was discovered, such as MSI or Add/Remove Programs.

The supported operation is Get.

**Win32InstalledProgram/*InstalledProgram*/MsiProductCode** A GUID that uniquely identifies a particular MSI product.

The supported operation is Get.

**Win32InstalledProgram/*InstalledProgram*/MsiPackageCode** A GUID that identifies an MSI package. Multiple products can make up a single package.

The supported operation is Get.

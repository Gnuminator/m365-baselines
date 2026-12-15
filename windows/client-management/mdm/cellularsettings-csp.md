---
source: https://learn.microsoft.com/windows/client-management/mdm/cellularsettings-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "eXVxZmWBvKEadoUdKSKIBIceD2g="
last_modified: Fri, 04 Dec 2026 05:46:31 GMT
learn_updated_at: 2024-01-18T23:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/cellularsettings-csp
sha256: c4fa824ee5caab3736354b6837bc13b52394f4daf16209da39eef3fe4bec3ec6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# CellularSettings CSP

The table below shows the applicability of Windows:

| Edition | Windows 10 | Windows 11 |
| --- | --- | --- |
| Home | Yes | Yes |
| Pro | Yes | Yes |
| Windows SE | No | Yes |
| Business | Yes | Yes |
| Enterprise | Yes | Yes |
| Education | Yes | Yes |

The CellularSettings configuration service provider is used to configure cellular settings on a mobile device.

Note

Starting in Windows 10, version 1703, the CellularSettings CSP is supported in Windows 10 and Windows 11 Home, Pro, Enterprise, and Education editions.

The following example shows the CellularSettings CSP in tree format as used by Open Mobile Alliance Client Provisioning (OMA CP). The OMA DM protocol isn't supported with this configuration service provider.

```console
./Vendor/MSFT
CellularSettings
----DataRoam
```

**DataRoam**

 Optional. Integer. Specifies the default roaming value. Valid values are:

| Value | Setting |
| --- | --- |
| 0 | Don't roam |
| 1 | Don't roam (or Domestic roaming if applicable) |
| 2 | Roam |

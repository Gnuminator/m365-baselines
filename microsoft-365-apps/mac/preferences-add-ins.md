---
source: https://learn.microsoft.com/microsoft-365-apps/mac/preferences-add-ins
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "7180YKoFW3Gx/if95qr/0x25j2I="
last_modified: Sat, 05 Dec 2026 07:26:20 GMT
learn_updated_at: 2025-08-20T18:14:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/mac/preferences-add-ins
sha256: ab273d9e7a0feaa5c8d98b2294b277d85edc27d92069e6d4c9857a38e95e2089
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set a preference to prevent the use of add-ins - Microsoft 365 Apps

***Applies to:*** *Microsoft 365 for Mac, Office Long Term Service Channel (LTSC) for Mac 2024, LTSC for Mac 2021*

If you’re an admin, you may want to prevent Mac users from installing and running Office add-ins for Word, Excel, and PowerPoint. To do that, configure a preference using the following information.

| Category | Details |
| --- | --- |
| Domain | com.microsoft.office |
| Key | OfficeWebAddinDisableOMEXCatalog |
| Data type | Boolean |
| Possible values | false *(default)* true |
| Availability | 16.29 or later |

Setting the key to `true` also disables default add-ins including Wikipedia, Bing Maps, People Graph, and Microsoft Visio Data Visualizer. Users are still able to run admin-managed add-ins.

If you want to disable all add-ins from running, even add-ins that are admin-managed, configure the following preference.

| Category | Details |
| --- | --- |
| Domain | com.microsoft.office |
| Key | OfficeWebAddinDisableAllCatalogs |
| Data type | Boolean |
| Possible values | false *(default)* true |
| Availability | 16.29 or later |

These preferences are CFPreferences-compatible, which means that they can be set using enterprise management software for Mac, such as Jamf Pro.

Note

Neither of these preferences affect Office add-ins in the following versions of Outlook:

- Outlook for Mac
- Outlook LTSC for Mac 2024
- Outlook LTSC for Mac 2021

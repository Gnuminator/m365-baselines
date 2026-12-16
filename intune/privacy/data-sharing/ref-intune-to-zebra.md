---
source: https://learn.microsoft.com/intune/privacy/data-sharing/ref-intune-to-zebra
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "JSFumeDjstxwk6Qn1SS52DtSNNc="
last_modified: Fri, 04 Dec 2026 08:40:07 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/privacy/data-sharing/ref-intune-to-zebra
sha256: 7e3d3609de672067ae3d9c4aa3a188d85e3c3ad1c65f69aca11b8a333f96c01f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data Intune sends to Zebra - Microsoft Intune

When Zebra LifeGuard Over-the-Air (LG OTA) is enabled for your tenant, Microsoft Intune establishes a connection with Zebra and shares the following data with Zebra:

The following table lists the data that Microsoft Intune sends to Google when device management is enabled on a device:

| Data sent to Zebra | Used for | Example |
| --- | --- | --- |
| Serial number | Used to prove ownership of device against a known service contract with Zebra, determine current state of the device, and for the Android update process. | Unique identifier, example format: 124411614K0593 |
| Deployment settings | Used to deliver Android updates. | - Device Model: TC8300<br>- Update type: Custom Time zone offset in minutes: 300<br>- BSP (Board Support Package): 11.15.05.00<br>- OS Version: 11<br>- Patch Number: U20<br>- Schedule mode: Latest<br>- Schedule duration in days: 20<br>- Download network type: Wifi<br>- Download start date and time:<br>- 2022-03-25T15:04:51.8607086Z<br>- Installation start date and time:<br>- 2022-03-25T15:04:51.8607086Z<br>- Installation window start time: 19:00:00<br>- Installation window end time: 19:00:00<br>- Minimum Battery level percentage: 30<br>- Require device to be on charger: true |

To stop using Zebra services with Microsoft Intune and delete the data, you must both disconnect from Zebra LifeGuard OTA in Microsoft Intune, and also delete the data from your Zebra account by filing a customer request with Zebra.

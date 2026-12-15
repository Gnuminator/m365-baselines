---
source: https://learn.microsoft.com/intune/device-enrollment/apple/school-manager
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "YUoPPCrPUhekUMLKgO6c4ioblQA="
last_modified: Fri, 04 Dec 2026 08:29:17 GMT
learn_updated_at: 2026-11-12T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-enrollment/apple/school-manager
sha256: 2dd87b58728fec0879af977b4bdaf31dc3a61e9207f111530362b8882a1be497
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Apple School Manager Program enrollment for iOS/iPadOS devices - Microsoft Intune

Set up Microsoft Intune to enroll Apple mobile devices purchased through [Apple School Manager](https://school.apple.com/). Using Intune with Apple School Manager, you can enroll large numbers of devices without ever touching them. When a student or teacher turns on the device, Apple Setup Assistant runs with preconfigured settings and the device enrolls into management.

## Prerequisites

To enable Apple School Manager enrollment, you use both the Microsoft Intune admin center and Apple School Manager portal.

![](../../media/icons/16/devices.svg)**Device platform requirements**

>
> This enrollment method supports the following platforms:
>
> - iOS/iPadOS
> - tvOS
> - visionOS
>
>
> Devices must be added to [Apple School Manager](http://school.apple.com). You need a list of serial numbers or a purchase order number to assign devices in Apple School Manager. tvOS and visionOS devices enroll without user affinity and are enrolled as corporate-owned devices with configuration delivered through custom configuration profiles.

![](../../media/icons/16/tenant-administration.svg)**Tenant configuration requirements**

>
> - Get an [Apple mobile device management (MDM) push certificate](create-mdm-push-certificate).
> - Set up the [MDM Authority](../../fundamentals/setup-mdm-authority).
> - If using Active Directory Federation Services (AD FS), user affinity requires [WS-Trust 1.3 Username/Mixed endpoint](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/ff608241%28v=ws.10%29). For more information, see [Get ADFS endpoint](/en-us/powershell/module/adfs/get-adfsendpoint).
>

Apple School Manager enrollment can't be used with the [device enrollment manager](../setup-enrollment-manager) account.

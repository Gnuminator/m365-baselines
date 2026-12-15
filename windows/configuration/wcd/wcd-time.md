---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-time
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "C2CDSRiqnK7IEJaS/b621TLVyKQ="
last_modified: Sat, 05 Dec 2026 08:59:52 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-time
sha256: 8ccfaec6a41b2b8b2692e7383d409c8ab431ab8cf969764208a7256e0986a537
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Time

Use **Time** to configure settings for time zone setup for Windows 10, version (TBD) and later.

## Applies to

| Setting | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| ProvisionSetTimeZone | ✅ |  |  |  |

## ProvisionSetTimeZone

Set to **True** to skip time zone assignment when the first user signs in, in which case the device will remain in its default time zone. For the proper configuration, you should also use **Policies &gt; TimeLanguageSettings &gt; ConfigureTimeZone** to set the default time zone.

Tip

Configuring a time zone in **Policies &gt; TimeLanguageSettings &gt; ConfigureTimeZone** accomplishes the same purpose as setting **ProvisionSetTimeZone** to **True**, so you don't need to configure both settings.

Set to **False** for time zone assignment to occur when the first user signs in. The user will be prompted to select a time zone during first sign-in.

Note

Do not set **Time &gt; ProvisionSetTimeZone** to **False** and also set a time zone in **Policies &gt; TimeLanguageSettings &gt; ConfigureTimeZone**.

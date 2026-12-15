---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-weakcharger
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "r6GV68CrKrqoWKIvvAyAYunNt4k="
last_modified: Sat, 05 Dec 2026 08:59:53 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-weakcharger
sha256: cf162e702f337a6a68f8b180ec8e47ef8af852b0c6b9d11f30957f0307ac55d2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# WeakCharger

Use WeakCharger settings to configure the charger notification UI.

## Applies to

| Setting | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| HideWeakChargerNotifyOptionUI | ✅ | ✅ |  |  |
| NotifyOnWeakCharger | ✅ | ✅ |  |  |

## HideWeakChargerNotifyOptionUI

This setting determines whether the user sees the dialog that's displayed when the user connects the device to an incompatible charging source. By default, the OS shows the weak charger notification option UI.

Select between **Show Weak Charger Notifications UI** and **Hide Weak Charger Notifications UI**.

## NotifyOnWeakCharger

This setting shows a warning when the user connects the device to an incompatible charging source. This warning is intended to notify users that their device may take longer to charge. Or, it may not charge at all.

An incompatible charging source is one that doesn't behave like one of the following port types:

- Charging downstream port
- Standard downstream port
- Dedicated charging port

The port types are defined by the USB Battery Charging Specification, Revision 1.2, available at `USB.org`.

Select between **Disable Weak Charger Notifications UI** and **Enable Weak Charger Notifications UI**.

---
source: https://learn.microsoft.com/intune/solutions/education/tutorial-school-deployment/manage-surface
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "yKSNIHnFHc5kBXDlO4Z+WxlrjRU="
last_modified: Fri, 04 Dec 2026 08:40:17 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/solutions/education/tutorial-school-deployment/manage-surface
sha256: afb99b367e434c5e3e7f38d2d994ff5374186e25d7cfda80343d378c1fadb76d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Management functionalities for Surface devices - Microsoft Intune

Microsoft Surface devices offer advanced management functionalities, including the possibility to manage firmware settings and a web portal designed for them.

## Manage device firmware for Surface devices

Surface devices use a Unified Extensible Firmware Interface (UEFI) setting that allows you to enable or disable built-in hardware components, protect UEFI settings from being changed, and adjust device boot configuration. With [Device Firmware Configuration Interface profiles built into Intune](../../../device-configuration/templates/ref-dfci-settings-windows), Surface UEFI management extends the modern management capabilities to the hardware level. Windows can pass management commands from Intune to UEFI for Windows Autopilot-deployed devices.

DFCI supports zero-touch provisioning, eliminates BIOS passwords, and provides control of security settings for boot options, cameras and microphones, built-in peripherals, and more. For more information, see [Manage DFCI on Surface devices](/en-us/surface/surface-manage-dfci-guide) and [Manage DFCI with Windows Autopilot](/en-us/autopilot/dfci-management), which includes a list of requirements to use DFCI.

[![Creation of a DFCI profile from Microsoft Intune](media/manage-surface/dfci-profile.png)](media/manage-surface/dfci-profile.png#lightbox)

## Microsoft Surface Management Portal

Located in the Microsoft Intune admin center, the Microsoft Surface Management Portal enables you to self-serve, manage, and monitor your school's Intune-managed Surface devices at scale. Get insights into device compliance, support activity, warranty coverage, and more.

When Surface devices are enrolled in cloud management and users sign in for the first time, information automatically flows into the Surface Management Portal, giving you a single pane of glass for Surface-specific administration activities.

To access and use the Surface Management Portal:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Devices** &gt; **Partner Portals** &gt; **Surface Management Portal**. [![Surface Management Portal within Microsoft Intune](media/manage-surface/surface-management-portal.png)](media/manage-surface/surface-management-portal.png#lightbox)
3. See an **Overview** of your Surface devices.
    - Devices that are out of compliance or not registered, have critically low storage, require updates, or are currently inactive, are listed here.
4. To obtain details on each insights category, select **Insights**.
    - This dashboard displays diagnostic information that you can customize and export.
5. To obtain the device's warranty information, select **Insights**.
6. To review a list of support requests and their status, select **Support**.

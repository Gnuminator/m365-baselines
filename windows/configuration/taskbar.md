---
source: https://learn.microsoft.com/windows/configuration/taskbar
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xO1Gh3EQMVaFQhzZ1zy6f6frENI="
last_modified: Fri, 04 Dec 2026 04:20:47 GMT
learn_updated_at: 2025-04-25T17:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/taskbar/
sha256: 63acb34541b0ab51679ca618f805b44c9022043ca4cf4c1cf14b339eb5e7eceb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the Windows Taskbar Using Policy Settings

The Windows taskbar is an essential component of the Windows operating system. The taskbar acts as a versatile platform for multitasking and quick access to applications and system notifications. For organizations, the ability to customize the taskbar's layout and features through policy settings is invaluable, especially in scenarios where specific roles or functions require streamlined access to certain tools and programs.

::: zone pivot="windows-11"

[![Screenshot of the Windows 11 taskbar.](images/taskbar-11.png)](images/taskbar-11.png#lightbox)

::: zone-end

::: zone pivot="windows-10"

[![Screenshot of the Windows 10 taskbar.](images/taskbar-10.png)](images/taskbar-10.png#lightbox)

::: zone-end

For example, students can benefit from a customized taskbar that can provide access to educational tools and resources, minimizing distractions and optimizing the learning environment.

Frontline workers, who often operate in fast-paced and dynamic settings, can benefit from a taskbar that is configured to provide immediate access to the most critical applications and functions they need. The taskbar customization can streamline workflows and enhance productivity by reducing the time spent navigating through unnecessary applications or menus.

Kiosks, which are designed for public use, can also take advantage of taskbar customization to offer a simplified and focused interface. This can help users quickly find the information or services they're looking for, which is useful in environments like retail, information centers, or public service areas.

Overall, the ability to customize the Windows taskbar using policy settings enables organizations to create a more controlled, efficient, and user-friendly computing environment tailored to the specific needs of different user groups.

## Taskbar structure

The Windows taskbar consists of several key components that can be customized to meet the needs of different scenarios.

::: zone pivot="windows-11"

Let's review the components of the Windows taskbar by dividing it into three areas:

1. The *left area* contains Widgets, which provide personalized news, weather, and other information
2. The *center area* contains:
    1. Start menu
    2. Search
    3. Task view
    4. Pinned and running apps
3. The *right area* contains:
    1. The system tray, which displays icons like the pen menu, touch keyboard, virtual touchpad, and any application icons that are running in the background like OneDrive, Teams, or antivirus software
    2. Quick actions
    3. Calendar
    4. Notifications

[![Screenshot of the Windows 11 taskbar with the three areas highlighted.](images/taskbar-sections-11.png)](images/taskbar-sections-11.png#lightbox)

::: zone-end

::: zone pivot="windows-10"

Let's review the components of the Windows taskbar by dividing it into two areas:

1. The *left area* contains:

    - Start menu
    - Search
    - Cortana
    - Task view
    - Pinned and running apps
2. The *right area* contains:

    - People
    - News and interests
    - The system tray, which displays icons like the pen menu, touch keyboard, virtual touchpad, power, network, volume, and any application icons that are running in the background like OneDrive, Teams, or antivirus software
    - Calendar
    - Notifications and actions

[![Screenshot of the Windows 11 taskbar with the two areas highlighted.](images/taskbar-sections-10.png)](images/taskbar-sections-10.png#lightbox)

::: zone-end

## Configuration options

There are several options to configure the Windows taskbar.

If you need to configure a device for a single user, you can pin/unpin applications to the taskbar and rearrange them. The taskbar can be further customized from Settings. Go to **Settings** &gt; **Personalization** &gt; **[Taskbar](ms-settings:taskbar)**.

For advanced customizations and when you need to configure multiple devices, you can use one of the following options:

- Configuration Service Provider (CSP): commonly used for devices managed by a Mobile Device Management (MDM) solution, like Microsoft Intune. CSPs can also be configured with [provisioning packages](../provisioning-packages/how-it-pros-can-use-configuration-service-providers#csps-in-windows-configuration-designer), which are used at deployment time or for unmanaged devices. To configure the taskbar, use the [Start Policy CSP](/en-us/windows/client-management/mdm/policy-csp-start)
- Group policy (GPO): used for devices that are Active Directory joined or Microsoft Entra hybrid joined, and not managed by a device management solution. Group policy can also be used for devices that aren't joined to an Active Directory domain, using the local group policy editor

Note

While many of the taskbar policy settings can be configured using both CSP and GPO, there are some settings that are exclusive to one or the other. To learn about the available policy settings to configure the Start menu via CSP and GPO, see [Taskbar policy settings](policy-settings).

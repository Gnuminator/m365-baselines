---
source: https://learn.microsoft.com/windows/configuration/start
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Lw7PV18obtfCyZwc397Xq7kPu30="
last_modified: Fri, 04 Dec 2026 02:49:50 GMT
learn_updated_at: 2026-02-06T21:42:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/start/
sha256: 554d6ddada61434084d6a52925adde230983c25575461747d66d78a3e1b7ade6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure The Windows Start Menu With Policy Settings

The Windows Start menu is a pivotal element in the Windows operating system, serving as a central hub for launching applications and managing tasks. For organizations, the ability to configure the Start menu's behavior through policy settings can be highly beneficial, particularly in environments where certain roles or functions necessitate tailored access to applications and tools.

For instance, in kiosk settings, organizations can configure the Start menu to limit access to a single application or a specific set of applications, ensuring that the kiosk serves its intended purpose without allowing for unnecessary or potentially disruptive interactions. This is useful in public spaces or in scenarios where devices are intended for a single function, such as information stands or check-in counters.

Frontline workers, who often operate in fast-paced and dynamic environments, can benefit from a Start menu that is configured to provide quick access to the tools and applications they need most. This streamlined approach can enhance productivity and reduce the time spent navigating through unnecessary options.

In educational settings, students can benefit from a Start menu that is customized to provide access to educational tools and resources while restricting distractions. By configuring policy settings, educational institutions can create a focused and conducive learning environment.

## Start structure

The Start menu structure consists of five main areas, which you can configure to meet your organization's needs. These areas are as follows:

::: zone pivot="windows-10"

1. **Start layout**: contains the arrangement of tiles that link to applications, folders, websites, or files
2. **All apps**: contains an alphabetical list of all installed applications. The list can include dynamic sections, such as *Most used* and *Recently added*
3. **Account**: contains links to change user account settings, sign out, lock the device, or switch user
4. **Pinned folders**: contains a customizable list of folders for quick access
5. **Power**: contains links to power options, such as shutdown, restart, and sleep

::: zone-end

::: zone pivot="windows-11"

1. **Start layout**:

- The *Pinned* section contains the arrangement of pins that link to applications and folders.
- The *Recommended* section is designed to enhance user productivity by providing quick access to frequently used apps, documents, and websites.
- The *All* section includes all installed applications. There are three views: category, grid, and list view. Category view automatically groups apps by categories. Grid and List view are ordered alphabetically.

1. **Mobile device companion**: contains device content via Phone Link which allows users to access their messages, calls, notifications, etc.
2. **Account**: contains links to change user account settings, sign out, lock the device, or switch user
3. **Pinned folders**: contains a customizable list of folders for quick access
4. **Power**: contains links to power options, such as shutdown, restart, and sleep

::: zone-end

::: zone pivot="windows-10"

[![Sample Windows 10 start menu layout with its components highlighted.](images/windows-10-settings.png)](images/windows-10-settings.png#lightbox)

::: zone-end

::: zone pivot="windows-11"

[![Sample Windows 11 start menu layout with its components highlighted.](images/windows-11-settings.png)](images/windows-11-settings.png#lightbox)

::: zone-end

## Configuration options

There are several options to configure the Windows Start menu.

If you need to configure a device for a single user, you can pin/unpin applications to Start and rearrange them. Start can be further customized from Settings. Go to **Settings** &gt; **Personalization** &gt; **[Start](ms-settings:personalization-start)**.

For advanced customizations and when you need to configure multiple devices, you can use one of the following options:

- Configuration Service Provider (CSP): commonly used for devices managed by a Mobile Device Management (MDM) solution, like Microsoft Intune. CSPs can also be configured with [provisioning packages](../provisioning-packages/how-it-pros-can-use-configuration-service-providers#csps-in-windows-configuration-designer), which are used at deployment time or for unmanaged devices. To configure Start, use the [Start Policy CSP](/en-us/windows/client-management/mdm/policy-csp-start)
- Group policy (GPO): used for devices that are Active Directory joined or Microsoft Entra hybrid joined, and not managed by a device management solution. Group policy can also be used for devices that aren't joined to an Active Directory domain, using the local group policy editor

::: zone pivot="windows-10"

The configuration of the Start layout requires the use of an XML file that specifies the layout. To learn more about how to create and apply an XML file to configure the Start layout, see [Customize the Start layout](layout).

::: zone-end

::: zone pivot="windows-11"

The configuration of the Start layout requires the use of a JSON file that specifies the layout. To learn more about how to create and apply a JSON file to configure the Start layout, see [Customize the Start layout](layout).

Note

Starting with Windows 11, version 24H2 with [KB5062660](https://support.microsoft.com/topic/9c5bc200-52b6-4c1a-be70-80df6bbfe9c3), you can use both CSP and GPO to apply the JSON file. In earlier versions of Windows 11, only the CSP method is supported.

::: zone-end

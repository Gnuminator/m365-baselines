---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/room-finder
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "1axzoxbz0xH5scyDpehviwsVjc4="
last_modified: Sat, 05 Dec 2026 21:19:39 GMT
learn_updated_at: 2026-05-29T21:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/calendaring/room-finder
sha256: ef8fdee6145724c08f0097526b849f27df3bb13b67196720d6b5034e8a2a57ea
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Control the Room Finder in Outlook

## Summary

This article describes options to manage the Room Finder feature in Outlook. The tasks include hiding the Room Finder and disabling it both through the app interface as well as the registry.

## Location of the Room Finder feature in your version of Outlook

By default, when you open a new meeting form in Microsoft Outlook, the **Room Finder** panel is displayed on the right side of the **Appointment** screen and the **Scheduling Assistant** screen, as shown in the following screenshots. The **Room Finder** control button is in the **Options** group on the **Meeting** tab.

Note

You can hide the Room Finder by selecting the **Room Finder** control in the **Options** group of the ribbon. However, the Room Finder remains hidden only if you hide it on the **Appointment** screen. If you hide it on the **Scheduling Assistant** screen, switch to the **Appointment** screen and then back to the **Scheduling Assistant** screen, the Room Finder is visible again. The **Room Finder** control button isn't available when you create an appointment. You can select **Invite Attendees** on the **Appointment** tab to make it available.![Screenshot that shows the Invite Attendees option on the Appointment tab.](../media/room-finder/invite-attendees.png)

**The Appointment screen in Outlook**

![Screenshot that shows the Room Finder feature in the Appointment view in Outlook 2016.](../media/room-finder/room-finder-outlook-2016-appointment.png)

**The Scheduling Assistant screen in Outlook**

![Screenshot that shows the Room Finder feature in the Scheduling Assistant view in Outlook 2016.](../media/room-finder/room-finder-outlook-2016-scheduling-assistant.png)

In Outlook for Microsoft 365, the **Room Finder** control button can be found next to the **Location** field on the **Meeting** tab, or on the ribbon when you view the **Scheduling Assistant** screen.

**The Meeting tab of Outlook in Outlook for Microsoft 365**

![Screenshot that shows the Room Finder feature in the Meeting view in Microsoft 365.](../media/room-finder/room-finder-microsoft-365-meeting.png)

**The Scheduling Assistant tab in Outlook for Microsoft 365**

![Screenshot that shows the Room Finder feature in the Scheduling Assistant view in Microsoft 365.](../media/room-finder/room-finder-microsoft-365-scheduling-assistant.png)

Note

There's a known issue in which no available rooms are displayed in the **Room Finder** pane when you start a meeting outside your working hours. For more information, see [No available rooms for a meeting outside working hours](https://support.microsoft.com/help/2932395).

## Hide the Room Finder

You can hide the Room Finder by selecting the **Room Finder** control in the **Options** group of the ribbon. However, the Room Finder remains hidden only if you hide it on the **Appointment** screen. If you hide it on the **Scheduling Assistant** screen, switch to the **Appointment** screen and then back to the **Scheduling Assistant** screen, the Room Finder is visible again. The **Room Finder** control button isn't available when you create an appointment. You can select **Invite Attendees** on the **Appointment** tab to make it available.

>
> ![Screenshot that shows the Invite Attendees option on the Appointment tab.](../media/room-finder/invite-attendees.png)

When you hide the Room Finder on the **Appointment** tab of a meeting form, the following data is written into the Windows registry.

- Subkey: `HKEY_CURRENT_USER\Software\Microsoft\Office\16.0\Outlook\Preferences`
- DWORD: RoomFinderShow
- Value: 0 (If you subsequently display the Room Finder, this value is changed to 1)

If you hide the Room Finder on the **Scheduling Assistant** screen of a meeting form, this registry data is never used.

## Administer the Room Finder by using the registry

Important

Follow the steps in this section carefully. Serious problems might occur if you modify the registry incorrectly. Before you modify it, [back up the registry](https://support.microsoft.com/help/322756) for restoration in case problems occur.

There are two different registry values that affect the Room Finder. Which one you use depends on the level of control that you want to have over the Room Finder and the version of "Microsoft Exchange Add-In" that you have installed.

- RoomFinderShow

    The `RoomFinderShow` value is a DWORD value under the following registry path:

    `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\16.0\Outlook\Preferences`

    If RoomFinderShow = 0 in these registry paths, the Room Finder behaves in the following manner when you start Outlook:

    - By default, the Room Finder isn't shown on the **Appointment** screen.
    - You can manually enable the Room Finder on the **Appointment** screen.
    - By default, If you open a new meeting form after you enable the Room Finder in another meeting form, the Room Finder isn't shown on the **Appointment** screen of the new meeting form.
    - If you manually enable and then disable the Room Finder on the **Appointment** screen, nothing is written to the registry.
- RoomFinderForceDisabled

    The `RoomFinderForceDisabled` value is a DWORD value under the following registry path that gives you even greater control over the Room Finder than the `RoomFinderShow` value.:

    `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\16.0\Outlook\Preferences`

    - Subkey: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\x.0\Outlook\Preferences`
    - DWORD: `RoomFinderForceDisabled`
    - Values: 1 = hide the Room Finder, 0 (or missing DWORD) = show the Room Finder

    After you set the `RoomFinderForceDisabled` value to `1`, Outlook doesn't display the **Room Finder** pane on either the **Scheduling Assistant** or **Appointment** screens in a meeting form.

Another way to completely disable the Room Finder on the **Scheduling Assistant** and **Appointment** screens is to disable the "Microsoft Exchange Add-in" add-in. To do so, follow these steps.

Important

We don't recommend that you disable the Microsoft Exchange Add-in, because it also disables other features, such as "Protect before send" and "Voicemail integration".

1. On the **File** tab, select **Options**.
2. In the **Outlook Options** dialog box, select **Add-Ins**.
3. In the **Add-ins** section of the **Outlook Options** dialog box, select **Go**.
4. In the **COM Add-Ins** dialog box, clear the check box for **Microsoft Exchange Add-in**, and then select **OK**.

Loading the Microsoft Exchange Add-in is controlled by the following registry entry:

- Subkey: `HKEY_LOCAL_MACHINE\Software\Microsoft\Office\x.0\Outlook\Addins\UmOutlookAddin.FormRegionAddin`
- DWORD: LoadBehavior
- Values: 3 = add-in is loaded when Outlook starts, 2 = add-in is not loaded on startup (and may never load), 0 = add-in is disabled

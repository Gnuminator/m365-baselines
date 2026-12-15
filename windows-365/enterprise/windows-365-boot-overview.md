---
source: https://learn.microsoft.com/windows-365/enterprise/windows-365-boot-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NRp/Y+pAqPi4hnhpVIHjBk9Bn74="
last_modified: Fri, 04 Dec 2026 04:55:56 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-365-boot-overview
sha256: 4effa88e474549d63c21b0b6742e84a48399d501c03dd837bb3d5b27c81d30bf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What is Windows 365 Boot?

Windows 365 Boot lets admins configure Windows 11 physical devices so that users can:

- Avoid signing in to their physical device.
- Sign in directly to their Windows 365 Cloud PC on their physical device.

When a user turns on their physical device and signs in, Windows 365 Boot signs them in directly to their Cloud PC, not their physical device. If single sign-on is turned on for their Cloud PC, they don't have to sign in again to their Cloud PC. This expedited sign in process reduces the time it takes the user to access their Cloud PC.

Windows 365 Boot supports both dedicated and shared PC scenarios.

Windows 365 Boot Shared mode supports FIDO authentication. For more information, see [How-to: Password-less FIDO2 Security Key Sign-in to Windows 10 HAADJ Devices](https://techcommunity.microsoft.com/t5/core-infrastructure-and-security/how-to-password-less-fido2-security-key-sign-in-to-windows-10/ba-p/1434583).

## Shared PC scenario

Multiple users can use the same physical device to sign in to their own personal Cloud PCs. When each user signs in to the physical device, their unique identity takes them to their assigned and secure Cloud PC. This flexibility makes Windows 365 Boot a good solution for workers such as nursing, salespeople, and call centers, who share company physical devices. Such workers might frequently switch between physical tasks and computer interaction. Windows 365 Boot lets them bypass the lengthy startup process and boot directly into their secure Cloud PC to pick up right where they left off.

Such workers can:

1. Sign out from their Cloud PC on the physical device.
2. Pass the physical device over to the next employee during a shift change.
3. The next shift worker can use the same physical device to sign in to their Cloud PC.

Signing out of the Windows 365 Cloud PC brings the device back to the Windows 11 login screen, ready for the next user.

## Dedicated PC scenario

In this scenario, the physical device is assigned to a specific user for them to connect to their Cloud PC. Windows 365 Boot Dedicated mode supports Windows Hello.

## Access to the physical device

Windows 365 Boot physical devices are intended to let users interact with their Cloud PCs without the ability to interact with the physical device. To meet this goal, you must set some configuration service provider (CSP) policies.

Windows 365 Boot doesn't automatically set these policies to fully restrict end users from accessing certain resources on the physical device. You should review the configuration policies that can be applied to your Windows 365 Boot devices to meet your organization’s security needs for preventing access to the physical device. For more information about these configuration profiles, see [Restrict user access to Windows 365 Boot physical device](windows-365-boot-restrict-user-access-physical-device).

The primary intention is such that users can't log in to the physical PC. For information about controls to provide physical access, see [Enable or restrict access to physical device](windows-365-boot-restrict-user-access-physical-device).

## Captive Portal Support

Windows 365 Boot now supports captive portals, allowing users to sign in to Wi‑Fi networks that require browser‑based authentication. When a captive portal is detected during sign‑in, Windows 365 Boot prompts the user to complete network authentication before continuing. Users must have connected to a non‑captive portal network one time on the device prior to using captive portal functionality.

1. **Sign in to your Windows 365 Boot device.**
2. When network loss is detected, an **error dialog** appears indicating that Wi‑Fi sign‑in is required.
3. Select **Open network settings**.
4. In **Quick Settings**, select the **Wi‑Fi** icon, choose the appropriate network, and select **Connect**.
5. When prompted, select **Open browser** to launch the captive portal page.
6. Complete the network’s sign‑in or acceptance steps.

## Process overview

1. Using the [Windows 365 Boot guided scenario](windows-365-boot-guide) in the Microsoft Intune admin center, configure the physical device for Windows 365 Boot.
2. (Optional) [Consider restricting user access to Windows 365 Boot physical devices](windows-365-boot-restrict-user-access-physical-device).
3. Set up each physical device for Windows 365 Boot configuration.
4. After the device is configured, multiple users can access their dedicated Cloud PCs from the same Windows 365 Boot physical device.

![Diagram of the Windows 365 Boot workflow.](media/windows-365-boot-overview/workflow.png)

## User sign-in authentication modes

Support for Windows 365 Boot authentication modes when users sign in to their Cloud PCs is shown of the following table:

| Authentication mode | Dedicated mode supported | Shared mode supported |
| --- | --- | --- |
| Username/password | Yes | Yes |
| Windows Hello for Business | Yes | No |
| FIDO key | Yes | Yes |
| Convenience pin | No | No |

## Connection Center at Logon

If you have more than one Cloud PC and no default Cloud PC is set, you will be presented with the **Connection Center** at logon. The Connection Center is a selection screen that lists all available Cloud PCs associated with the user’s account.

- From the Connection Center, you can choose which Cloud PC to start for that session.
- If you want to avoid being prompted each time, you can set one of your Cloud PCs as the default directly within the Connection Center by clicking on the (...) ellipses menu and selecting **Connect automatically**.
- Once a Cloud PC has been set as the default, it will automatically be used for subsequent logons.
- If you want to change the default to a different Cloud PC, you must do so from the web client by updating the default setting from the Cloud PC card.

## Changing the default Cloud PC from the Web client

If a user has more than one Cloud PC, they can select a default Cloud PC to use each time they sign in. To set this default:

1. Navigate to the **web client** (https://windows.cloud.microsoft).
2. In the card for the Cloud PC you want to set as default, select the ellipses (...) &gt; **Settings**.
3. In the **Integrated experiences** tab, under **Boot to this Cloud PC**, select **Connect while signed in to device**.
4. Select **Update**.

## Error Handling Improvements

1. If you encounter an error, selecting **Cancel** on the dialog box will bring you to the **Connection Center**.
2. In the card for the Cloud PC you want to troubleshoot, select the ellipses (...) to restart or troubleshoot your Cloud PC.

## Support for Cross Region Disaster Recovery

Windows 365 Boot now supports cross region disaster recovery. See: [Cross region disaster recovery in Windows 365](/en-us/windows-365/enterprise/cross-region-disaster-recovery)

## Bluetooth support

To connect to Bluetooth devices from your Windows 365 Boot Cloud PC:

1. Open **Quick Settings** &gt; **Bluetooth**.
2. In the **Settings** window, pair and connect to bluetooth devices.

## Battery redirection

When in Windows 365 Boot mode, the Cloud PC desktop shows the local PC's battery status in the taskbar.

## Hotkeys

While connected to a Cloud PC, users can access in‑session connection controls using the following keyboard shortcuts:

- **Connection Center:** Ctrl + Windows Key + Up Arrow
- **Connection Details:** Ctr + Windows key + Down Arrow

These shortcuts allow users to quickly view connection status and manage session‑level connection settings without leaving the active Windows 365 session.

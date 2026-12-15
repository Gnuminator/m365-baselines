---
source: https://learn.microsoft.com/windows-365/link/known-issues
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9G/li1e8zVVGTpP9ySilLnjavNk="
last_modified: Fri, 04 Dec 2026 19:12:34 GMT
learn_updated_at: 2026-11-18T09:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/known-issues
sha256: 57ca0580e51bc4b07cbde1b4fab5c4584b2c829c8186180c92d7f68bbd6fd7d0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Known issues for Windows 365 Link

## Device Unlocked watermark appearing at Windows 365 Link sign in screen

### Cause

A recent security update to Windows 365 Link improved how the device detects configurations that could weaken its security posture. As part of this hardening, the device now detects when the built-in Administrator account is enabled and flags the device as unlocked.

Windows 365 Link is designed as a locked-down device; enabling local administrator accounts relaxes that security posture. Your organization’s Intune policy is currently enabling the built-in Administrator account (and in some cases renaming it), which is triggering this detection.

The update simply makes the device aware of this configuration and surfaces it visually. No additional access is being granted with this update.

### How to fix it

To resolve the watermark, remove any local account policies from the Intune configuration profile assigned to your Windows 365 Link devices. Specifically, ensure the following settings under Local Policies Security Options are set to Not configured:

- Accounts: Administrator account status
- Accounts: Rename administrator account
- Accounts: Rename guest account

These account policies are intended for traditional Windows PCs and should not be applied to Windows 365 Link devices. After updating the Intune profile, sync the devices and restart them. The watermark will clear on the next boot. The devices are not more or less secure than they were before the update.

## Missing or renamed options in Cloud PC Display settings app for Windows 365 Link device

When users connect to a Cloud PC from a Windows 365 Link device, some options aren't available in the **System** &gt; **Display** app. Instead, you can use **Open additional settings** to adjust arrangement and scale of up to two monitors attached.

## Locking the Cloud PC doesn't take the user back to the **Sign-in** screen

This issue can happen if you lock the device by selecting **Start** &gt; **Power** &gt; **Lock** inside your connection. To remediate:

1. Perform one of the other sequences to [lock or disconnect your Windows 365 Link](sign-in)
2. Follow the steps to [configure session lock behavior](/en-us/azure/virtual-desktop/configure-session-lock-behavior?tabs=intune) for single sign-on connections such that the **Disconnect remote session on lock for Microsoft identity platform authentication** policy is set to **Enabled**.

## Keyboard layout changes after update

After updating to version 26100.4061, the previously selected keyboard layout might be automatically switched back to the default.

To correct this issue, users can manually select their preferred keyboard layout again. This one-time action makes sure that the keyboard setting is saved correctly going forward.

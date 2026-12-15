---
source: https://learn.microsoft.com/windows/security/operating-system-security/device-management/remote-lock-for-windows
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "dwV/11shxVxEc3u1S35Te11wzJc="
last_modified: Sat, 05 Dec 2026 11:19:17 GMT
learn_updated_at: 2026-11-19T21:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/device-management/remote-lock-for-windows
sha256: 530d6a3b14119f6841055a222c276ca2f14a3fb40d17281d8749f62b5ce5246d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remote lock for Windows Devices (Preview)

Remote lock lets IT lock a lost, stolen or compromised Windows device from Microsoft Intune without wiping it. Windows signs out every active session, hides all sign-in options and shows a locked screen. Nothing is erased: the device stays enrolled and managed, BitLocker stays on and user data stays in place. The lock holds across restarts and while offline, and only an admin can lift it remotely, so the user picks up where they left off.

## What the user sees

![Windows lock screen showing a laptop-and-padlock icon with the text: Device locked. Your organization has locked this device. Contact your organization&amp;#39;s IT support for help unlocking this device.](media/remote-lock-for-windows/remote-lock-device-locked-screen.png)

*The default lock screen. LockReason and RecoveryHint add your own reason and help desk contact.*

## Enable it with a custom OMA-URI profile

The feature is now available for preview in [Windows 11 Insider Experimental Preview Build 26340.10013](/en-us/windows-insider/release-notes/experimental/preview-build-26340-10013).

In the preview, remote lock is configured through a custom configuration profile in Intune. Devices must be Microsoft Entra joined, hybrid joined or MDM-enrolled, running Windows Enterprise, Education or Pro.

1. In the Intune admin center, go to Devices &gt; Windows &gt; Configuration &gt; Create &gt; New policy. Choose Windows 10 and later, then Templates &gt; Custom.
2. Name the profile (for example, Remote lock - ON) and add the settings below, with LockState = 1.
3. Assign the profile to a device group reserved for locked devices. To lock a device, add it to that group; the lock applies at the device's next check-in.
4. To unlock, create a second profile with LockState set to 0 and assign it to an unlock group. Move the device from the lock group to the unlock group.

| Setting | OMA-URI | Data type | Value |
| --- | --- | --- | --- |
| Lock state (required) | ./Device/Vendor/MSFT/RemoteDeviceLock/LockState | Integer | 1 = lock, 0 = unlock |
| Lock reason (optional) | ./Device/Vendor/MSFT/RemoteDeviceLock/LockReason | String | Reason shown on the lock screen (up to 1,024 characters) |
| Recovery hint (optional) | ./Device/Vendor/MSFT/RemoteDeviceLock/RecoveryHint | String | Help desk contact (up to 256 characters) |

The read-only Status node reports the effective state: 0 Unlocked, 1 Locked, 2 Lock pending, 3 Error.

## What's not in scope

- The user's account is not touched. Credentials stay valid and the user can still sign in on other devices; use Microsoft Entra ID to disable the account or revoke sessions.
- Remote Lock does not isolate the device from the network or erase data; use existing Intune controls for that.
- There is no offline or local unlock. No PIN, password, local admin or web sign-in works on a locked device; unlock arrives only through Intune.
- Boot and recovery paths are not blocked: Windows Recovery Environment, Safe Mode and booting from USB or other media. Keep BitLocker on to protect data if the drive is removed or the device is reimaged.

---
source: https://learn.microsoft.com/intune/user-help/security/troubleshoot-encryption-status-android
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ZkXAbBel7zn4PzCIXAOJsohol1U="
last_modified: Fri, 04 Dec 2026 08:30:24 GMT
learn_updated_at: 2026-11-30T18:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/security/troubleshoot-encryption-status-android
sha256: 05d93bf6f71a27205988b42d412d90de53067415a6a199404c33f3bc5210b0a4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Your Android device seems to be encrypted - Microsoft Intune

If Company Portal or the Microsoft Intune app say that your Android device isn't encrypted, but you're sure that it is, try the steps in this article.

## Add a startup PIN

Certain Android devices require you to create a startup PIN for security purposes. This setting is in your device's **Settings** app. The name and location of the setting could vary. For example, on the Samsung Galaxy S7, the setting is referred to as **Secure Startup**. To enable it and create a passcode, go to **Settings** &gt; **Lock Screen and Security** &gt; **Secure Startup**.

## Encrypt the entire device

This section only applies to the Company Portal app.

Some devices give you a choice between encrypting the entire device or just the used space. Choose the option to encrypt the entire device. If you selected to encrypt only the used space:

1. [Remove this device from the Company Portal](../unenrollment/unenroll-android).
2. Decrypt the used space.
3. Encrypt the entire device.
4. Re-enroll the device.

## Downgrade your version of Android

This section only applies to the Company Portal app.

If your device offers you the option to downgrade to Android 8.0 or later, do so. There's a risk of data loss if you try to downgrade your device. Otherwise, we recommend that you contact your company support to resolve this issue. Get contact information for your company support on the [Company Portal website](https://go.microsoft.com/fwlink/?linkid=2010980).

## Specific manufacturer issues

Some Android devices on version 7.0 and later encrypt data in ways that don't follow certain Android platform standards. These encryption methods put device information at risk. As a result, Intune doesn't support these devices.

For a list of supported Android devices, see [Supported operating systems and browsers in Intune](../../fundamentals/ref-supported-platforms#supported-samsung-knox-standard-devices). If your device isn't listed, check with the device manufacturer or contact your support person.

Note

Microsoft works with manufacturers to address any issues found during testing or reported by users. Microsoft updates this article when new information is available.

## Update devices

If you didn't update your device to the most recent version of Android, go to your device's **Settings** app and select **Update**.

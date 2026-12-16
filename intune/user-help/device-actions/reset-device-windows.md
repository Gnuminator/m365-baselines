---
source: https://learn.microsoft.com/intune/user-help/device-actions/reset-device-windows
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ZUf28ezoMmncWQyGedWxZhsicYU="
last_modified: Fri, 04 Dec 2026 08:30:17 GMT
learn_updated_at: 2026-04-08T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/device-actions/reset-device-windows
sha256: d37667db6e0a3a4b0a384fec0b7890c5c8439603d7dca2b6ea04b3c2a863a6cb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Reset device from Intune Company Portal for Windows - Microsoft Intune

Use the Company Portal app for Windows to reset a used, lost, or stolen device back to factory settings. After a reset, all apps, settings, and personal data on the device are deleted, and the device no longer appears in Company Portal.

The reset option may not be available for every device that appears in Company Portal. Your organization can choose to hide the option.

## Reset device

To reset a device to its original, out-of-box settings:

1. Open the Company Portal app on any managed device and sign in with your work or school account.
2. Select **Devices**, and then select the device you want to reset.
3. Select **Actions** &gt; **Reset**.

![Example screenshot of the Company Portal app for Windows highlighting the Reset option.](media/reset-device-windows/company-portal-windows-reset.png)
4. Select **Reset** to start wiping the device.

![Example screenshot of the Company Portal app for Windows highlighting the confirmation message and final Reset button.](media/reset-device-windows/company-portal-windows-reset-confirmation.png)

## Reset limitations

Company Portal device resets aren't supported on all devices. The feasibility of a reset depends on the Windows version and how your organization configured their policies. This table lists the expected outcomes for various Windows devices and configurations.

| Device configuration and management | Device type |
| --- | --- |
| Your organization manages your mobile device | **Windows 10 or Windows 11** Your device no longer appears in Company Portal. Company Portal tries to reset the device back to the manufacturer's default settings. Your personal data, apps, and settings are removed. **Windows 10 Mobile** The only way to unenroll your device is to reset it. |
| Your device can access company email only | **Windows Phone 8.1** Your device no longer appears in Company Portal. The email that belongs to your work account, and all unsaved emails, are deleted. **Windows 7 or Windows Vista** Devices running Windows 7 or earlier, and used exclusively for email, can't be reset. **Windows 8.1 and Windows 8**Your device no longer appears in Company Portal. The email that belongs to your work account, and all unsaved emails, are deleted. |
| PCs and laptops | **Windows 8.1 and Windows 8** Devices running Windows 8 or Windows 8.1 can't be reset, unless they're used exclusively for email. **Windows 7 or Windows Vista** Devices running Windows 7 or earlier can't be reset. |

Need more help? Contact your IT support person. For contact information, check the [Company Portal website](https://go.microsoft.com/fwlink/?linkid=2010980).

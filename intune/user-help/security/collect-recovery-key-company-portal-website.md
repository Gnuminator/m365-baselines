---
source: https://learn.microsoft.com/intune/user-help/security/collect-recovery-key-company-portal-website
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "hfI2nUvacCqlbYjvFUFyBMZRKyE="
last_modified: Fri, 04 Dec 2026 21:46:18 GMT
learn_updated_at: 2026-11-12T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/security/collect-recovery-key-company-portal-website
sha256: 75600647ef42ba385bd144e55e6ba02ce7d09f54da9bd6eb5b9d471bc5ffa199
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Get Mac recovery key from Intune Company Portal website - Microsoft Intune

Get the recovery key for your locked Mac. If you forget the password on the Mac you use for work or school and are locked out, you can sign in to the Company Portal on another device to retrieve your key.

## Get recovery key from Company Portal website

This option is available for Macs that were encrypted by your organization using FileVault. It's not available for Macs that you have personally encrypted.

1. On any device, sign in to the [Company Portal website](https://portal.manage.microsoft.com).
2. Open the menu and go to **Devices**.
3. Select the Mac you're locked out of.
4. Select **Get recovery key**.

    ![Screenshot of Company Portal website, highlighting Get recovery key section.](media/collect-recovery-key-company-portal-website/1907-recovery2-cpweb-intune.png)
5. Your recovery key appears. For security reasons, the key disappears after five minutes. To see the key again, select **Get recovery key**.

    ![Screenshot of Company Portal website, showing recovery key.](media/collect-recovery-key-company-portal-website/1907-recovery-cpweb-intune.png)

## Get recovery key from Company Portal app

This option isn't available for Macs that you have personally encrypted. The personal recovery key must belong to a device that's enrolled in Microsoft Intune, and encrypted with FileVault through Microsoft Intune.

1. Open the Intune Company Portal app. The following apps support recovery key retrieval:

    - Company Portal for iOS
    - Company Portal for macOS
2. Go to **Devices** and select the Mac you're locked out of.
3. On the device's page, select **Get recovery key**.
4. The Company Portal website opens and shows the key. Write down or copy the key. For security reasons, the key disappears after five minutes.

## IT pro support

If a key isn't found but your device is properly encrypted, contact your organization's support person. For contact information, check for helpdesk details on the Company Portal website.

If you're an IT support person and want to configure and manage FileVault encryption, see [Use FileVault disk encryption for macOS with Intune](../../device-configuration/endpoint-security/encrypt-filevault-macos#monitor-and-manage-filevault).

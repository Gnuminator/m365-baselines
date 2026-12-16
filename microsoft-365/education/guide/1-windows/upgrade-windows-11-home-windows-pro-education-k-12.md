---
source: https://learn.microsoft.com/microsoft-365/education/guide/1-windows/upgrade-windows-11-home-windows-pro-education-k-12
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "h/rG7rFt8U7Pxh8waUdNWvDSCYU="
last_modified: Sat, 05 Dec 2026 08:31:19 GMT
learn_updated_at: 2026-06-19T22:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/education/guide/1-windows/upgrade-windows-11-home-windows-pro-education-k-12
sha256: a025a0c3db19fb230f88b769bd5625e73a1ccf30ba9acd5baf0e5627fd999dbc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Upgrade Windows 11 Home to Windows 11 Pro Education for K-12 - M365 Education

Note

This offer is available to **eligible K-12 education customers only**.

Microsoft is introducing a free upgrade path that enables eligible K-12 education tenants to upgrade devices from **Windows 11 Home** to **Windows 11 Pro Education**. This upgrade path allows organizations to procure devices with Windows 11 Home, upgrade them to Windows 11 Pro Education, and manage them by using school IT administration tools.

The Windows 11 Home to Pro Education upgrade feature is available starting with the June 2026 Cumulative Update (CD release 2026.06). To use this feature, devices must be running Windows build 26100.8733 or later and have KB5095093 installed.

**Appropriate roles:** IT Administrator

## Eligibility requirements

To use this upgrade, you must meet all the following requirements.

### Organization eligibility

- K‑12 education institutions only
- IT administrators managing devices in tenants classified as Academic (K‑12 segment)
- Organizations using Microsoft Entra ID with a verified academic domain

Note

Higher education (HED) and mixed-segment domains aren't eligible.

### User requirements

- You must sign in using a school IT administrator account or a valid K-12 Education customer with Academic Entra AAD domain ID.

Note

Personal Microsoft accounts aren't supported.

## Device requirements

- The device must be running **Windows 11 Home** or **Windows 11 Home N**.

## Network requirements

- The device must be able to reach Microsoft Licensing service at Dls.microsoft.com.

Note

This upgrade is one way ONLY. Reverting to Windows Home isn't supported without a clean OS reinstall.

## Instructions

1. Sign in to the device using a local account.
2. Open **Command Prompt** and run it as **Administrator**.
3. Run the following command:

    ```
    ClipUpgrade.exe
    ```
4. When prompted, confirm that you want to upgrade the device.

    ![Screenshot of Windows upgrade dialog box.](../images/windows/windows-upgrade.png)
5. Sign in using K-12 organization account to validate eligibility.

    ![Screenshot of sign in dialog box.](../images/windows/signin.png)
6. The device prepares the upgrade and completes it after a restart.
7. After restarting, verify the upgrade:

    - Go to **Settings** &gt; **System** &gt; **Activation**.
    - Confirm the device shows **Windows 11 Pro Education**.

    ![Screenshot of system activation.](../images/windows/system-activation.png)

Note

These steps upgrade the device edition only. Separate steps are required to join the device to Microsoft Entra ID (Azure AD).

## Support

**Need help?** Contact **Microsoft Support** for assistance.

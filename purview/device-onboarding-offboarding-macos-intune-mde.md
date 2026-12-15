---
source: https://learn.microsoft.com/purview/device-onboarding-offboarding-macos-intune-mde
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XQbawP9f2HxrLfeJz+CwJIwMVfI="
last_modified: Wed, 09 Dec 2026 05:40:33 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/device-onboarding-offboarding-macos-intune-mde
sha256: 7ca0153626d85fac5d72b8865defb0fc02417ea6bfa0aa33f1cc11cc69a3b2d0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Onboard and offboard macOS devices into Purview solutions using Microsoft Intune for Microsoft Defender for Endpoint customers

You can use Microsoft Intune to onboard macOS devices into Microsoft Purview solutions.

Important

Use this procedure ***if you have already deployed*** Microsoft Defender for Endpoint (MDE) to your macOS devices.

**Applies to:**

- Customers who have MDE deployed to their macOS devices.
- [Endpoint data loss prevention (DLP)](endpoint-dlp-learn-about)
- [Insider risk management](insider-risk-management)

## Before you begin

- Make sure your [macOS devices are onboarded to Intune](/en-us/mem/intune/fundamentals/deployment-guide-platform-macos) and enrolled in the [Company Portal app](/en-us/mem/intune/user-help/enroll-your-device-in-intune-macos-cp).
- Make sure you have access to the [Microsoft Intune admin center](https://endpoint.microsoft.com/#home).
- OPTIONAL: Install the v95+ Microsoft Edge browser on your macOS devices.

Note

The three most recent major releases of macOS are supported.

## Onboard macOS devices into Microsoft Purview solutions using Microsoft Intune

Given that Microsoft Defender for Endpoints (MDE) has already been deployed to your macOS devices, you can still onboard the devices into Purview solutions by competing the following steps:

1. Validate existing FDA system configuration profile
2. Update MDE Preferences

### Validate existing system configuration profile

1. A full disk access (FDA) configuration profile should have been created and deployed previously for MDE. (For details, see [Intune-based deployment for Microsoft Defender for Endpoint on Mac](/en-us/defender-endpoint/mac-install-with-intune#step-3-full-disk-access)).
2. Endpoint data loss prevention (DLP) *requires additional FDA permission* for the new application (`com.microsoft.dlp.daemon`). Validate that the `com.microsoft.dlp.daemon` is in the fulldisk.mobileconfig file

### Update MDE Preferences

1. Find the existing **MDE Preferences** configuration profile. See [Intune-based deployment for Microsoft Defender for Endpoint on Mac](/en-us/defender-endpoint/mac-install-with-intune#step-9-microsoft-defender-for-endpoint-configuration-settings) for details.
2. Add the following key to the `com.microsoft.wdav` configuration profile file, then save the file.

    ```xml
    <key>features</key>
    <dict>
      <key>dataLossPrevention</key>
      <string>enabled</string>
    </dict>
    ```

## Offboard macOS devices using Microsoft Intune

Important

Offboarding causes the device to stop sending sensor data to the portal. However, data received from the device, including references to any alerts it has had, will be retained for up to six months.

1. In the **Microsoft Intune admin center**, open **Devices** &gt; **Configuration**. The policies you created display.
2. Choose the **MDE Preferences** policy.
3. Under **Properties &gt;** **Configuration Settings**, choose **Edit**
4. Remove these settings:

    ```xml
     <key>features</key>
     <dict>
         <key>dataLossPrevention</key>
         <string>enabled</string>
     </dict>
    ```
5. Choose \*\*Review+\*\***Save**. This will offboard the macOS devices from Purview solutions while not changing the macOS device enrollment in MDE.

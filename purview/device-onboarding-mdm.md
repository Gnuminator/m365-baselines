---
source: https://learn.microsoft.com/purview/device-onboarding-mdm
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Qcm5X1varobhZYnAIc281t3lQnw="
last_modified: Wed, 09 Dec 2026 06:49:19 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/device-onboarding-mdm
sha256: a920232f4903c2231a04035207a3fe5d0f4d0e8a2ef6c7999a3552db5ddd0713
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Onboard Windows 10 and Windows 11 devices using Mobile Device Management tools

**Applies to:**

- [Endpoint data loss prevention (DLP)](endpoint-dlp-learn-about)
- [Insider risk management](insider-risk-management)

You can use mobile device management (MDM) solutions to configure devices. Microsoft 365 information protection supports MDM solutions by providing OMA-URIs to create policies to manage devices.

## Before you begin

If you're using Microsoft Intune, the device must be enrolled in MDM.

For more information on enabling MDM with Microsoft Intune, see [Device enrollment (Microsoft Intune)](/en-us/mem/intune/enrollment/device-enrollment).

## Onboard devices using Microsoft Intune

Follow the instructions from [Intune](/en-us/mem/intune/protect/advanced-threat-protection-configure).

Note

The **Health Status for onboarded devices** policy uses read-only properties and can't be remediated.

## Offboard and monitor devices using Mobile Device Management tools

For security reasons, the package used to offboard devices will expire 30 days after the date it was downloaded. Expired offboarding packages sent to a device will be rejected. When you download an offboarding package, you're notified of the package's expiry date. The expiry date is also included in the package name.

Note

Onboarding and offboarding policies must not be deployed on the same device at the same time. If they are, unpredictable collisions result.

1. Get the offboarding package from the [Microsoft Purview portal](https://go.microsoft.com/fwlink/p/?linkid=2077149).
2. In the navigation pane, select **Settings** &gt; **Device onboarding** &gt; **Offboarding**.
3. In the **Deployment method** field, select **Mobile Device Management / Microsoft Intune**.
4. Select **Download package**, and save the .zip file.
5. Extract the contents of the .zip file to a shared, read-only location that can be accessed by the network administrators who deploy the package. You should have a file named *DeviceCompliance\_valid\_until\_YYYY-MM-DD.offboarding*.
6. Use the Microsoft Intune custom configuration policy to deploy the following supported OMA-URI settings.

    ```console
    OMA-URI: ./Device/Vendor/MSFT/WindowsAdvancedThreatProtection/Offboarding
    Date type: String
    Value: [Copy and paste the value from the content of the DeviceCompliance_valid_until_YYYY-MM-DD.offboarding file]
    ```

    Note

    If Microsoft Defender for Endpoint is already configured, you can **Turn on device onboarding**. If you do this, step 6 isn't required.

Note

The **Health Status for offboarded devices** policy uses read-only properties and can't be remediated.

Important

Offboarding causes the device to stop sending sensor data to the portal. However, data from the device, including reference to any alerts received, will be retained for up to six months.

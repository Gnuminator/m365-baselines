---
source: https://learn.microsoft.com/windows/client-management/azure-ad-and-microsoft-intune-automatic-mdm-enrollment-in-the-new-portal
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "h+KlEFqAf7Prh00VjjjueMQyCO4="
last_modified: Sat, 05 Dec 2026 08:57:45 GMT
learn_updated_at: 2025-08-04T17:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/azure-ad-and-microsoft-intune-automatic-mdm-enrollment-in-the-new-portal
sha256: 105316834a71a458012a19c48b86dc108e7fbd9789ddd2f87ced5d150dca0f8a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Automatic MDM enrollment in the Intune admin center

Windows devices can be enrolled in to Intune automatically when they join or register with Microsoft Entra ID. Automatic enrollment can be configured in Azure portal.

1. Go to your Microsoft Entra admin center.
2. Select **Mobility (MDM and MAM)**, and find the Microsoft Intune app.
3. Select **Microsoft Intune** and configure the enrollment options. You can specify settings to allow **All** users to enroll a device, or choose to allow **Some** users (and specify a group).

    ![Configure the Blade.](images/azure-intune-configure-scope.png)
4. Select **Save** to configure MDM autoenrollment for Microsoft Entra joined devices and bring-your-own-device scenarios.

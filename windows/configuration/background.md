---
source: https://learn.microsoft.com/windows/configuration/background
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vS1XiwwBoju5ODJ3CGMjWpuZ6iQ="
last_modified: Fri, 04 Dec 2026 08:42:35 GMT
learn_updated_at: 2026-07-21T09:20:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/background/
sha256: d64ef4e4922f4fd3bf513d17d3f54992c20cabfd94bd30507af401bbe4c81b2f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the Desktop and Lock Screen Backgrounds in Windows

Configuring desktop and lock screen backgrounds in Windows offers a simple yet effective way to enhance productivity, enforce consistency, and strengthen organizational branding.

Predefined backgrounds can display company logos, mission statements, or school emblems, reinforcing identity across devices. Examples where predefined backgrounds are especially valuable include kiosks, where lock screens can provide clear instructions, or student devices, where consistent branding fosters a sense of belonging and professionalism.

::: zone pivot="windows-11"

![Screenshot of the Windows 11 lock screen with Windows spotlight enabled over an organization wallpaper.](images/contoso-lockscreen-11.png)

::: zone-end

::: zone pivot="windows-10"

![Screenshot of the Windows 10 lock screen with Windows spotlight enabled over an organization wallpaper.](images/contoso-lockscreen-10.png)

::: zone-end

This article explains how to configure the desktop and lock screen backgrounds in Windows using policy settings. It includes examples of how to implement these configurations using Microsoft Intune, Configuration Service Provider (CSP), and Group Policy Object (GPO).

## Image ratios and scaling

A key consideration when using custom images is how they appear on devices with varying screen sizes and resolutions. For example, a custom image created in a 16:9 aspect ratio (such as 1600x900) scales properly on devices with 16:9 resolutions, like 1280x720 or 1920x1080. On devices with other aspect ratios, such as 4:3 (1024x768) or 16:10 (1280x800), the image's height scales correctly, but the width is cropped to match the aspect ratio. The image remains centered on the screen.

Images created in nonstandard aspect ratios might scale and center unpredictably when displayed on devices with different resolutions. To ensure consistent results, especially for images containing text (for example, legal statements), design the image in a 16:9 resolution and keep critical text within the 4:3 region. This approach ensures that the text remains visible across all aspect ratios.

## Configure the desktop background

**Windows edition requirements**. The following table summarizes the Windows editions and licensing requirements for configuring the desktop background:

| Windows edition | Intune/CSP | GPO |
| --- | --- | --- |
| Pro / Pro Education | ✅ | ✅ |
| Enterprise / Education | ✅ | ✅ |
| IoT Enterprise | ✅ | ✅ |

The following instructions provide details about how to configure your devices. Select the option that best suits your needs.

# [Intune/CSP](#tab/intune)
To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use the following settings:

| Category | Setting name | Value |
| --- | --- | --- |
| **Personalization** | Desktop Image Url | An http or https URL to a jpg, jpeg, or png image file. |

Assign the policy to a group that contains as members the devices or users that you want to configure.

Alternatively, you can configure devices using a [custom policy](/en-us/mem/intune/configuration/settings-catalog) with the [Personalization CSP](/en-us/windows/client-management/mdm/personalization-csp).

| Setting |
| --- |
| - **OMA-URI:** `./Vendor/MSFT/Personalization/DesktopImageUrl` - **Data type:** string - **Value:** An http or https URL to a jpg, jpeg, or png image file. |

# [GPO](#tab/gpo)
To configure a device with group policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a group policy object (GPO) and use the following settings:

| Group policy path | Group policy setting | Value |
| --- | --- | --- |
| **User Configuration\Administrative Templates\Desktop\Desktop** | Desktop Wallpaper | Fully qualified path and name of the image file. You can use a local path or a UNC path. |

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units, [filtered using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29), or [filtered using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

---

## Configure the lock screen background

**Windows edition requirements**. The following table summarizes the Windows editions and licensing requirements for configuring the lock screen background:

| Windows edition | Intune/CSP | GPO |
| --- | --- | --- |
| Pro / Pro Education | ✅ | ❌ |
| Enterprise / Education | ✅ | ✅ |
| IoT Enterprise | ✅ | ✅ |

The following instructions provide details about how to configure your devices. Select the option that best suits your needs.

# [Intune/CSP](#tab/intune)
To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use the following settings:

| Category | Setting name | Value |
| --- | --- | --- |
| **Personalization** | Lock Screen Image Url | An http or https URL to a jpg, jpeg, or png image file. |

Assign the policy to a group that contains as members the devices or users that you want to configure.

Alternatively, you can configure devices using a [custom policy](/en-us/mem/intune/configuration/settings-catalog) with the [Personalization CSP](/en-us/windows/client-management/mdm/personalization-csp).

| Setting |
| --- |
| - **OMA-URI:** `./Vendor/MSFT/Personalization/LockScreenImageUrl` - **Data type:** string - **Value:** An http or https URL to a jpg, jpeg, or png image file. |

# [GPO](#tab/gpo)
To configure a device with group policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a group policy object (GPO) and use the following settings:

| Group policy path | Group policy setting | Value |
| --- | --- | --- |
| **Computer Configuration\Administrative Templates\Control Panel\Personalization** | Force a specific default lock screen and logon image | Fully qualified path and name of the image file. You can use a local path or a UNC path. |

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units, [filtered using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29), or [filtered using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

---

Tip

You can also configure a custom lock screen image using [organizational messages in the Microsoft 365 admin center](/en-us/microsoft-365/admin/misc/organizational-messages-microsoft-365?view=o365-worldwide).

## User experience

When the policy is applied, the lock screen and desktop background images are set to the specified URL or path. The images are downloaded and cached locally on the device. The images are displayed in the background when the user signs in, and on the lock screen when the user locks the device.

## Windows spotlight

Windows spotlight is a feature that can display a different image on the lock screen and desktop background every day. Windows spotlight can also provide personalized content, such as tips and tricks for using Windows. You can configure a custom background image or lock screen image and still use Windows spotlight. When you do so, users can still receive suggestions, fun facts, tips, or organizational messages, but the background image is replaced with the custom image.

To learn more, see [Configure Windows spotlight](../windows-spotlight/).

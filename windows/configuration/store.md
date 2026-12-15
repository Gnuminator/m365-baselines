---
source: https://learn.microsoft.com/windows/configuration/store
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Qz3FanqwM0OSnEFJlV/MVhwdp9c="
last_modified: Fri, 04 Dec 2026 07:12:56 GMT
learn_updated_at: 2025-05-01T17:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/store/
sha256: f7929c99c4802f00deb6e6278de1d54b575f1338355c91f2af62980be9f33eac
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Access To The Microsoft Store App For Windows Devices

Microsoft Store is a digital distribution platform that provides a way for users to install applications on Windows devices. For some organizations, business policies require blocking access to Microsoft Store.

This article describes how to configure access to the Microsoft Store app in your organization.

## Prevent access to the Microsoft Store app

You can use configuration service provider (CSP) or group policy (GPO) settings to configure access to the Microsoft Store app. The CSP configuration is available to Windows Enterprise and Education editions only.

The following instructions provide details about how to configure your devices. Select the option that best suits your needs.

# [Intune](#tab/intune)
To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use the following settings:

| Category | Setting name | Value |
| --- | --- | --- |
| **Administrative Templates &gt; Windows Components &gt; Store** | Turn off the Store application | **Enabled** |

Assign the policy to a group that contains as members the devices or users that you want to configure.

# [CSP](#tab/csp-11)
You can configure devices using the [Policy CSP](/en-us/windows/client-management/mdm/policy-csp-admx-windowsstore).

| Setting |
| --- |
| - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/ADMX_WindowsStore/RemoveWindowsStore_2` - **Data type:** string - **Value:** `<enabled/>` |

# [GPO](#tab/gpo)
To configure a device with group policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a group policy object (GPO) and use the following settings:

| Group policy path | Group policy setting | Value |
| --- | --- | --- |
| **Computer Configuration\Administrative Templates\Windows Components\Store** | Turn off the Store application | **Enabled** |

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units, [filtered using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29), or [filtered using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

---

## User experience

When you turn off the Microsoft Store application, users get the following message when they open it:

![Screenshot of the Microsoft Store app blocked access.](images/store-blocked.png)

## Considerations

Here are some considerations when you prevent access to the Microsoft Store app:

- Microsoft Store applications keep updating automatically, by default
- Users might still be able to install applications using Windows Package Manager (winget), or other methods, if they don't need to acquire the package from Microsoft Store
- Devices managed by Microsoft Intune can still install applications sourced from Microsoft Store, even if you block access to the Microsoft Store app. To learn more, see [Add Microsoft Store apps to Microsoft Intune](/en-us/mem/intune/apps/store-apps-microsoft)

---
source: https://learn.microsoft.com/windows/application-management/private-app-repository-mdm-company-portal-windows-11
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "qr7wqUua382zV3GcV4qnxSOvlgo="
last_modified: Sat, 05 Dec 2026 08:57:44 GMT
learn_updated_at: 2026-11-20T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/application-management/private-app-repository-mdm-company-portal-windows-11
sha256: 2f83e875e8903cf953de0e3480edb19ff1a3e469b614899f7c9799929cc8c5e3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use the Company Portal app for your private app repo on Windows 11 devices

**Applies to**:

- Windows 11

Starting in Windows 11, administrators have new options to deploy apps to devices. The Microsoft Store will continue to allow users to install public and retail apps.

The Company Portal app is the private app repository for organizations and enterprises. It supports more app types and scenarios.

When the Company Portal app is installed, users open it, and see the apps your organization makes available. Users select an app, and install it.

This article discusses the Company Portal app installation options, adding organization apps, and more.

## Before you begin

The Company Portal app is included with Microsoft Intune. Intune is a Mobile Device Management (MDM) and Mobile Application manager (MAM) provider. It helps manage your devices, your identities, and app data on your devices.

If you're not managing your devices using an MDM provider, the following resources may help you get started:

- [Endpoint Management at Microsoft](/en-us/mem/endpoint-manager-overview)
- [What is Microsoft Intune](/en-us/mem/intune/fundamentals/what-is-intune) and [Microsoft Intune planning guide](/en-us/mem/intune/fundamentals/intune-planning-guide)
- [What is Configuration Manager?](/en-us/mem/configmgr/core/understand/introduction)

## Prerequisites

To use the Company Portal app:

- Users must have a work account that's already set up. For more information, see [Manage users and groups in Microsoft 365](/en-us/microsoft-365/admin/add-users).
- Your organization must have an Intune subscription. For more information, see [Microsoft Intune licensing](/en-us/mem/intune/fundamentals/licenses).

## Install the Company Portal app

To install the Company Portal app, you have some options:

- **Use Microsoft Intune**: Microsoft Intune is a family of products that include Microsoft Intune (cloud) and Configuration Manager (on-premises). With both services, you can add Microsoft Store apps, like the Company Portal app. Once added, you create an app policy that deploys and installs the Company Portal app to your devices.

    - This option is preferred, and is the most scalable, especially if you have many devices. When you create the app policy, the policy can be deployed to many users and many devices simultaneously. Admins can also use reporting to make sure the app is installed on organization-managed devices.
    - On co-managed devices, which are managed by Microsoft Intune + Configuration Manager together, the Company Portal app shows your Intune apps and your Configuration Manager apps. So, all apps are shown in one place.
    - When the Company Portal app is installed from the Microsoft Store app, by default, it's automatically updated. To manually check for updates, open Microsoft Store, go to **Downloads**, and select **Get Updates**.

    For more information, see:

    - [Endpoint Management at Microsoft](/en-us/mem/endpoint-manager-overview)
    - [Add Microsoft Store apps to Microsoft Intune](/en-us/mem/intune/apps/store-apps-microsoft)
    - [What is co-management?](/en-us/mem/configmgr/comanage/overview)
    - [Use the Company Portal app on co-managed devices](/en-us/mem/configmgr/comanage/company-portal)
- **Use Windows Autopilot**: Windows Autopilot automatically provisions devices, registers them in your Microsoft Entra organization (tenant), and gets them ready for production. If you're purchasing new devices, then we recommend using Windows Autopilot to preconfigure the devices, and get them ready for use.

    - In the [Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), you add the Company Portal app from the Microsoft Store. Once it's added, the app can be included in your Windows Autopilot deployment. When the device turns on and is getting ready, the Company Portal app is also installed, before users sign in.
    - When the Company Portal app is installed from the Microsoft Store app, by default, it's automatically updated. To manually check for updates, open Microsoft Store, go to **Downloads**, and select **Get Updates**.

    For more information, see:

    - [What is Windows Autopilot](/en-us/mem/autopilot/windows-autopilot)
    - [Add and assign the Company Portal app for Autopilot provisioned devices](/en-us/mem/intune/apps/store-apps-company-portal-autopilot)
- **Use the Microsoft Store**: The Company Portal app is available in the Microsoft Store, and can be downloaded by your users. Users open the Microsoft Store app on their device, search for **Company Portal**, and install it. When it's installed, users might be prompted to sign in with their organization account (`user@contoso.com`). When the app opens, they see a list of approved organization apps that can be installed.

    - This option requires users to install the Company Portal app themselves. If you have many users, the recommended approach is to deploy the Company Portal app using Intune or using Windows Autopilot.
    - When the Company Portal app is installed from the Microsoft Store app, by default, it's automatically updated. To manually check for updates, open Microsoft Store, go to **Downloads**, and select **Get Updates**. Within the Company Portal app, they can use the update feature to get app fixes and feature updates on the organization apps you added.

## Customize the Company Portal app

Many organizations customize the Company Portal app to include their specific information. In the [Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), you can customize the Company Portal app. For example, you can add a brand logo, include support information, add self-service device actions, and more.

For more information, see [Configure the Intune Company Portal app](/en-us/mem/intune/apps/company-portal-app).

## Add your organization apps to the Company Portal app

When you add an app in the [Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), there's a **Show this as a featured app in the Company Portal** setting. Be sure you use this setting.

On co-managed devices (Microsoft Intune + Configuration Manager together), your Configuration Manager apps can also be shown in the Company Portal app. For more information, see [Use the Company Portal app on co-managed devices](/en-us/mem/configmgr/comanage/company-portal).

When the apps are shown, users can select and download the apps on their devices. You can add Microsoft Store apps, web apps, Microsoft 365 apps, LOB apps, Win32 apps, and sideload apps. For more information on adding apps to the Intune admin center, see:

- [Add Microsoft 365 apps using Intune](/en-us/mem/intune/apps/apps-add-office365)
- [Add web apps using Intune](/en-us/mem/intune/apps/web-app)
- [Add LOB apps using Intune](/en-us/mem/intune/apps/lob-apps-windows)
- [Win32 app management in Intune](/en-us/mem/intune/apps/apps-win32-app-management)
- [Create and deploy an application with Configuration Manager](/en-us/mem/configmgr/apps/get-started/create-and-deploy-an-application)

If you use a third party or partner MDM provider, be sure to configure the settings that list your apps in the Company Portal app.

## Windows Package Manager

If your organization creates its own apps, your app developers can use [Windows Package Manager](/en-us/windows/package-manager/) to deploy apps. For more information on Intune and Windows Package Manager, see [Evolving the Microsoft Store for Business and Education](https://techcommunity.microsoft.com/t5/windows-it-pro-blog/evolving-the-microsoft-store-for-business-and-education/ba-p/2569423) and [Microsoft Store for Business and Education retiring March 31, 2023](/en-us/lifecycle/announcements/microsoft-store-for-business-education-retiring).

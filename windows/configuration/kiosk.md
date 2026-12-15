---
source: https://learn.microsoft.com/windows/configuration/kiosk
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "AC+ljhZlS4Vh1InDVtjOWc2uv9g="
last_modified: Fri, 04 Dec 2026 11:02:18 GMT
learn_updated_at: 2026-07-21T09:20:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/kiosk/
sha256: 7d03d650647d17a586b72630b02821a5c0f8a2d9053c123e702c857329a7b110
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Single-App and Multi-App Kiosk Configuration Options Overview

Organizations are constantly seeking ways to streamline operations, improve customer service, and enhance productivity. One effective solution is the deployment of kiosk devices. These specialized devices offer a range of benefits that can significantly impact an organization's efficiency and success. For example:

- **Cost-effective customer service**: kiosks allow organizations to provide essential services without the need for dedicated staff. Whether it's checking in at a hotel, ordering food at a restaurant, or printing boarding passes at an airport, kiosks reduce labor costs while maintaining service quality. Customers appreciate the convenience of self-service options, leading to higher satisfaction levels
- **Reduced wait times**: long queues and wait times frustrate customers and staff members. Kiosks expedite processes by allowing users to complete tasks independently. Whether it's paying bills, renewing memberships, or accessing information, kiosks empower users to get things done swiftly
- **Consistent brand experience**: kiosks ensure a uniform brand experience across different locations. Whether in retail stores, schools, airports, or healthcare facilities, the interface remains consistent. Brand consistency builds trust and reinforces the organization's image
- **Customization and flexibility**: kiosks can be tailored to specific needs. From touchscreens to barcode scanners, organizations choose features that align with their goals. Whether it's self-checkout, wayfinding, or interactive product catalogs, kiosks adapt to diverse requirements

Windows offers two kiosk modes for public or specialized use:

![Icon representing a kiosk.](images/kiosk.png)

#### Single-app kiosk

This option runs a single application in full screen, and people using the device can only use that app. When the designated kiosk account signs in, the kiosk app launches automatically. This option is sometimes referred to as *single-app kiosk*.

Windows has two features to configure a single-app kiosk:

- **Assigned Access**: used to execute a single Universal Windows Platform (UWP) app or Microsoft Edge in full screen above the lock screen. When the kiosk account signs in, the kiosk app launches automatically. If the UWP app is closed, it automatically restarts
- **Shell Launcher**: used to configure a device to execute a Windows desktop application as the user interface. The application that you specify replaces the default Windows shell (`Explorer.exe`) that usually runs when a user signs in. This type of single-app kiosk doesn't run above the lock screen

![Icon representing a restricted user experience.](images/restricted-user-experience.png)

#### Restricted user experience

This option loads the Windows desktop, but it only allows to run a defined set of applications. When the designated user signs in, the user can only run the apps that are allowed. The Start menu is customized to show only the apps that are allowed to execute. With this approach, you can configure a locked-down experience for different account types. This option is sometimes referred to as *multi-app kiosk*.

![Screenshot of a restricted user experience in Windows 11.](images/restricted-user-experience-example.png)

To configure a restricted user experience, you use the **Assigned Access** feature.

Note

You can't configure both Shell Launcher and Assigned Access on the same system.

## Choose the right experience

When you're considering a kiosk or restricted user experience, you need to choose the right experience for your needs. A good approach is to ask yourself the following set of questions:

| - | Question |
| --- | --- |
| **🔲** | *How many apps?* The number of apps determines the experience to build: **kiosk** or **restricted user experience**. |
| **🔲** | *Desktop experience or custom?* If your users require access to the desktop with a custom Start menu, then you can build a **restricted user experience** with **Assigned Access**. If your users require access to multiple applications but with a custom user interface, then you should use **Shell Launcher**. |
| **🔲** | *In single-app scenario, which type of app will your kiosk run?* If the kiosk requires a Universal Windows Platform (UWP) app or Microsoft Edge, you can build a **kiosk experience** with **Assigned Access**. If the kiosk requires a desktop app, you can build a **kiosk experience** with **Shell Launcher**. |
| **🔲** | *Which edition of Windows client will the kiosk run?* **Assigned Access** is supported on Windows Pro and Enterprise/Education. **Shell Launcher** is only supported on Windows Enterprise and Education editions. |
| **🔲** | *Which type of user account will be the kiosk account?* The kiosk account can be a local standard user account, a domain account, or a Microsoft Entra ID account, depending on the method that you use to configure the kiosk. If you require users to sign in and authenticate on the kiosk, you should use an Assigned Access multi-app kiosk configuration. The Assigned Access single-app kiosk configuration doesn't require users to sign in to the kiosk, although they can sign in to the kiosk app if you select an app that has a sign-in method. |

Tip

A benefit of using an Assigned Access kiosk mode is that a [set of policy settings](../assigned-access/policy-settings) are automatically applied to the device to optimize the lock-down experience. Shell Launcher doesn't have any default lockdown policies.

## Microsoft Edge Kiosk Mode

You can use Microsoft Edge kiosk mode to create an Assigned Access single-app or multi-app kiosk experience.

[Microsoft Edge kiosk mode](/en-us/deployedge/microsoft-edge-configure-kiosk-mode) offers two lockdown experiences of the browser to create, manage, and provide the best experience for your customers. The following lockdown experiences are available:

- Digital/Interactive Signage experience: Displays a specific site in full-screen mode
- Public-Browsing experience: Runs a limited multi-tab version of Microsoft Edge

Both experiences run a Microsoft Edge InPrivate session, which protects user data.

To learn more, see [Microsoft Edge kiosk mode](/en-us/deployedge/microsoft-edge-configure-kiosk-mode).

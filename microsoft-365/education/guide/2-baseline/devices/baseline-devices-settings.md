---
source: https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/devices/baseline-devices-settings
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "KU8mxEHlCYqNGkB8G7KR7Gdyqqg="
last_modified: Fri, 11 Dec 2026 13:00:02 GMT
learn_updated_at: 2026-12-10T21:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/education/guide/2-baseline/devices/baseline-devices-settings
sha256: 6c3e260a3094224a9cf82205edda8d1319a98c791256a4d607193c1b58ec5105
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 3 - Configure settings and applications for deploying devices with Intune and Intune for Education - M365 Education

![](../../images/pillars/icon-devices.png)

![](../../images/sections/baselinesm.png)

Before distributing devices to your users, you must ensure that the devices have the required policies, settings, and applications as they get enrolled in Intune.

## Common education device configuration overview

Intune is a powerful tool that can help education organizations manage their devices and data efficiently. However, configuring the right settings can be a time-consuming task, especially for admins new to the platform. To help accelerate the process, we assembled common configurations based on customer engagements into this reference document. These settings can help ensure the security and compliance of your devices and data, while maximizing the user experience for your students and staff. Whether you're setting up a new tenant or need a quick reference guide, this document is a valuable resource for any education organization looking to optimize their use of Intune.

Note

Adding these settings to an existing Intune tenant and assigning them to devices could potentially cause conflicts with your existing Intune policies. For more information, see [Compliance and device configuration policies that conflict.](/en-us/mem/intune/configuration/device-profile-troubleshoot#conflicts)

Configurations:

- [Device restrictions](/en-us/mem/intune/industry/education/tutorial-school-deployment/common-config-settings-catalog-device-restrictions)
- [Windows Update](/en-us/mem/intune/industry/education/tutorial-school-deployment/common-config-windows-update)
- [Microsoft Edge](/en-us/mem/intune/industry/education/tutorial-school-deployment/common-config-settings-catalog-edge)
- [Delivery Optimization](/en-us/mem/intune/industry/education/tutorial-school-deployment/common-config-settings-catalog-delivery-optimization)

Optional configurations:

- [Windows privacy](/en-us/mem/intune/industry/education/tutorial-school-deployment/common-config-settings-catalog-windows-privacy)
- [Start menu customization](/en-us/mem/intune/industry/education/tutorial-school-deployment/common-config-settings-catalog-start-menu)
- [OneDrive Known Folder Move](/en-us/mem/intune/industry/education/tutorial-school-deployment/common-config-settings-catalog-onedrive-knownfoldermove)

## Configure policies

With Intune, you can configure settings for devices in the school, to ensure that they comply with specific policies. For example, you might need to secure your devices, ensuring that they're kept up to date, or you might need to configure all the devices with the same look and feel.

Settings can be assigned to groups:

- If you target settings to a group of users, those settings apply, regardless of what managed devices the targeted users sign in to
- If you target settings to a group of devices, those settings apply regardless of who is using the devices

**[Device Settings](/en-us/mem/intune/industry/education/tutorial-school-deployment/configure-device-settings?tabs=intune&amp;pivots=windows#device-settings)** - Configure settings and assign them to devices.

**[Update policies](/en-us/mem/intune/industry/education/tutorial-school-deployment/configure-device-settings?tabs=intune&amp;pivots=windows#update-policies)** - Configure update policies and assign to devices.

**[Security policies](/en-us/mem/intune/industry/education/tutorial-school-deployment/configure-device-settings?tabs=intune&amp;pivots=windows#security-policies)** - Configure security policies and assign them to devices.

## Configure applications

With Intune, school IT administrators have access to diverse applications to help students unlock their learning potential. This section discusses tools and resources for adding apps to Intune.

Applications can be assigned to groups:

- If you target apps to a group of users, the apps will be installed on any managed devices that the users sign into.
- If you target apps to a group of devices, the apps will be installed on those devices and available to any user who signs in.

**To add applications to your inventory**:

- [Add Apps ***Windows***](/en-us/mem/intune/industry/education/tutorial-school-deployment/configure-device-apps?tabs=intune&amp;pivots=windows#add-apps)
- [Add Apps ***iOS***](/en-us/mem/intune/industry/education/tutorial-school-deployment/configure-device-apps?tabs=intune&amp;pivots=ios#add-apps)

**To assign applications to your store**:

- [Assign Apps ***Windows***](/en-us/mem/intune/industry/education/tutorial-school-deployment/configure-device-apps?tabs=intune&amp;pivots=windows#assign-apps)
- [Assign Apps ***iOS***](/en-us/mem/intune/industry/education/tutorial-school-deployment/configure-device-apps?tabs=intune&amp;pivots=ios#assign-apps)

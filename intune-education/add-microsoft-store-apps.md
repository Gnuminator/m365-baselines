---
source: https://learn.microsoft.com/intune-education/add-microsoft-store-apps
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "GR+VK8SHrktG6hB2+pnijcWirFI="
last_modified: Sat, 05 Dec 2026 20:44:59 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/add-microsoft-store-apps
sha256: 359698d321ce87d24a41b1b9454edc825199f6707e2d9e7681e0794cfa015dd0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add Microsoft Store apps - Intune for Education

**Applies to**:

- Windows

Add and manage Microsoft Store apps in Intune for Education. From the portal, you can browse, deploy, and monitor store apps for Windows.

Important

On October 14, 2025, Windows 10 reached end of support and no longer receives quality and feature updates. Windows 10 is an allowed version in Intune. Devices running this version can still enroll in Intune and use eligible features, but functionality isn't guaranteed and can vary.

## Supported apps

Intune for Education supports the following app types from the Microsoft Store:

- .NET
- Progressive Web App (PWA)
- Universal Windows Platform (UWP)
- Desktop apps packaged in .msix format
- Win32 apps packaged in .exe or .msi installers (preview)

After you deploy a Microsoft Store app, Intune for Education automatically keeps it updated with the latest version.

## Add a new store app

1. Sign in to the [Intune for Education portal](https://intuneeducation.portal.azure.com).
2. Go to **Apps**.
3. Select **New app** &gt; **New Microsoft Store app (new)**.

![Screenshot of the Apps page, highlighting the create new app option and the Microsoft Store option.](media/add-store-app/new-store-app.png)
4. In the search bar, enter the name of the app you want to add. After you find the app, choose **Select**.

![Screenshot highlighting the app store search bar, a selected app, and the Select button.](media/add-store-app/new-store-app-select.png)
5. Review all app properties to make sure all information is complete.

![Screenshot highlighting the new app window, available settings to configure, and the Save button.](media/add-store-app/new-store-app-properties.png)

    Edit properties as needed. Your options:

    - **App name**: The display name for the app, which appears in the **Start** menu on student devices.
    - **Icon**: Optionally, upload a PNG or JPG file to use as the app's icon.
    - **Publisher**: The name of the developer or company that distributed the app. This information appears in Company Portal.
    - **Description**: Describe the purpose of the app, or use the default description. The description appears in Company Portal for apps marked as *available*. For all other apps, the description is only visible to admins in Intune for Education.
    - **Installation behavior**: Your options:

        - **System**: Select this option to install the app for all supported users. You must select this option for devices enrolled via Microsoft Entra registration.
        - **User**: Select this option to install the app for the user that signs in to the device.

        Note

        For dual-purpose MSI apps, changes to this setting prevent app updates from completing, and prevent apps from uninstalling. This behavior continues until you restore the value that was applied to the device at the time of its original installation.
6. Select **Save**. After you save the app, you can view it in your inventory, under the *Microsoft Store app (new)* app type.

![Screenshot highlighting the new store app in the Apps inventory list.](media/add-store-app/store-app-inventory.png)

## View Microsoft Store app

Select an app to view:

- Overview
- Group assignments
- Installation status details

### Overview

Go to **Overview**, the default view, for an at-a-glance summary of app properties and installation status.

![Screenshot of the Overview page highlighting an app's properties and installation status.](media/add-store-app/store-apps-overview.png)

From the overview, you can monitor the installation status on assigned devices. Statuses include:

- Success
- Pending
- Failed

Select the app, and then **Edit** to modify app properties.

![Example screenshot highlighting the Edit button and editing pane for the selected store app.](media/add-store-app/edit-store-app.png)

### Group assignments

Go to **Group assignments** to add, remove, and view groups assigned to the app.

1. Select **Add groups**.
2. Scroll or use the search bar to find the groups you want to manage.
3. Select **Save group assignments**. Return to your app inventory to see the group.

Select the group name to manage its assignments, and view the number of devices, users, and apps assigned to the app. You can also edit group members, apps, settings, and admins.

![Screenshot of the group assignment page for example group Contoso 5th grade, highlighting the available assignments and the Rename button.](media/add-store-app/group-assignment-manage.png)

To remove the group from the app, select the group. Then select **Remove**.

![Screenshot of the app's group inventory, highlighting the selected group and the Remove button. ](media/add-store-app/remove-group-store-app.png)

The group is immediately removed from assignment. A notification confirms the removal.

![Screenshot of the app's empty group inventory, with a message confirming that the selected group was removed. ](media/add-store-app/remove-group-confirmation-store-app.png)

### Installation status details

Go to **Install status details** to view the installation status of the app. This report shows the installation status for users who have signed in to a device.

The report includes:

- Device name
- User name
- Last check-in time
- Status
- Status details

## View legacy store apps

View the deployed apps you bought from Microsoft Store for Education. Because Microsoft Store for Education is retired, no new apps can be purchased or added through this method. This section is for managing previously purchased apps only. From **Apps**, select the **App type** filter, and then select **Microsoft Store apps (legacy)**.

![Screenshot of the Apps list, highlighting the Microsoft Store apps (legacy) option in the filter drop-down menu.](media/add-store-app/legacy-store-app-inventory.png)

These apps are called *Microsoft Store apps (legacy)* throughout Intune for Education and Microsoft Intune, because they were purchased from Microsoft Store for Education, which is retired. For information about how to manage legacy store apps in the Microsoft Intune admin center, see [Add Microsoft Store apps to Intune (legacy)](/en-us/intune/app-management/deployment/add-microsoft-store-legacy).

## Troubleshooting

### The application was not detected after installation completed successfully (0x87D1041C)

App installation results in an error if you have the following configurations and assign a UWP app to a device that already has the app installed:

- App type: **Microsoft Store app (new)**
- Install behavior: **System**

The app should install correctly on the device, with no further steps needed from you.

### Requirements not met

When a device is enrolled as *Microsoft Entra registered*, the installation behavior should be set to *system* context. This error occurs when:

- The installation behavior for an app is set to *user* and
- The app is assigned as *available* and
- The end user attempts to install the app in Company Portal

Make sure the device is joined to Microsoft Entra ID, or edit the app profile so that *system* is selected for installation behavior.

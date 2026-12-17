---
source: https://learn.microsoft.com/deployedge/configure-edge-with-intune
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "pvwYVFf4gWIKsUF75rIJc8zgulk="
last_modified: Fri, 04 Dec 2026 23:15:24 GMT
learn_updated_at: 2026-06-15T22:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/configure-edge-with-intune
sha256: e636f7ea40098bf04c20752be75a9f72db11778efa2a7266f9c40f36b5d77e93
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Microsoft Edge policy settings for Windows using Microsoft Intune

This article explains how to configure Microsoft Edge policy settings for Windows 10 or later using Microsoft Intune.

You can configure Microsoft Edge policies and settings by adding a device configuration profile to Microsoft Intune. Using Intune to manage and enforce policies is equivalent to using Active Directory Group Policy or configuring local Group Policy Object (GPO) settings on user devices.

For more information about managing Microsoft Edge policies with Microsoft Intune, you can read [Manage web access by using Microsoft Edge with Microsoft Intune](/en-us/mem/intune/apps/manage-microsoft-edge), but keep in mind that the linked article is specific to Microsoft Edge version 45 and earlier and therefore may contain information and references that don't apply to Microsoft Edge Enterprise version 77 and later.

Tip

For information on how to configure Microsoft Edge on macOS using Microsoft Intune, see [Configure for macOS](configure-microsoft-edge-on-mac).

## Create a profile to manage settings in Microsoft Edge for Windows

Using Settings Catalog in Microsoft Intune, you can manage Microsoft Edge policies on your Windows 10 (or later) devices using the cloud. This section will help you create a policy to configure Microsoft Edge-specific application settings. When you create the policy, it creates a configuration profile. You can then assign or deploy this profile to Windows devices in your organization.

### Prerequisites

- Windows 10 or later with the following minimum system requirements:
    - Windows 10, version 1909
    - Windows 10, version 1903 with [KB4512941](https://support.microsoft.com/kb/4512941) installed
    - Windows 10, version 1809 with [KB4512534](https://support.microsoft.com/kb/4512534) installed
    - Windows 10, version 1803 with [KB4512509](https://support.microsoft.com/kb/4512509) installed
    - Windows 10, version 1709 with [KB4516071](https://support.microsoft.com/kb/4516071) installed

### Use the Settings Catalog to create a policy for Microsoft Edge

This procedure leverages the Settings Catalog that is built into Intune.

1. Sign in to the [Microsoft Endpoint Manager](https://endpoint.microsoft.com/) portal.
2. Select **Devices** in the left-hand navigation pane.
3. From **Devices** | **Overview**, select **Configuration** (under Policy heading).
4. On the top command bar, select **Create**.
5. In the drop-down list below **Platform**, select **Windows 10 and later**.
6. In the drop-down list below **Profile Type**, select **Settings Catalog**.
7. Click the **Create** button. The next screenshot shows the drop-down lists to select the platform and type of profile.

    ![Select platform and type of profile](media/configure-edge-with-intune/create-profile-platform.png)
8. On the **Basics** tab, enter a descriptive **Name**, such as Microsoft Edge Policy. Optionally, enter a **Description** for the policy. The next screenshot shows the form for the **Basics** tab and the menu bar shows the next steps (as grayed out tabs) to create the profile.

    ![Enter Name and Description](media/configure-edge-with-intune/create-profile-basics-tab.png)
9. Select **Next**.
10. On the **Configuration settings** tab, select the Microsoft Edge settings:

    ![Configuration settings tab](media/configure-edge-with-intune/create-profile-configuration-settings-tab.png)![Settings picker](media/configure-edge-with-intune/create-profile-settings-picker.png)

    Note

    See [Microsoft Edge – Policies](microsoft-edge-policies) and [Microsoft Edge – Update policies](microsoft-edge-update-policies) for the most complete and up to date list of all the available settings for Microsoft Edge.
11. Use the search field ("Search to filter items ...") to find a specific setting you want to configure. In this example, the search string is "home page". The next screenshot shows the search results.

    ![Search results](media/configure-edge-with-intune/create-profile-configuration-settings-tab-search.png)
12. After you find the setting you intend to configure, select it to expose the values you can set. In the next screenshot, we selected "Configure the home page URL" as an example.

    ![Configure the home page URL policy](media/configure-edge-with-intune/create-profile-configuration-settings-tab-edit-pol.png)
13. Enable the policy and enter a value for the Home page URL, as shown in the previous screenshot.
14. Click the **Next** button.
15. On the **Scope tags** tab, add a Scope tag if wanted, otherwise click the **Next** button.
16. On the **Assignments** tab, click **+ Select groups to include** to assign this policy to the Microsoft Entra group that contains the devices or the users that you want to receive this policy setting. See [Assign user and device profiles in Microsoft Intune](/en-us/mem/intune/configuration/device-profile-assign) for information about how to assign the profile to your Microsoft Entra user or device groups.

    ![Select groups to include](media/configure-edge-with-intune/create-profile-assignments-tab.png)
17. Click the **Next** button.
18. On the **Review + create** tab, review the summary of your changes to ensure it's correct and then click the **Create** button.
19. The newly created policy (Microsoft Edge Policy) is shown in the following screenshot.

    ![Select Microsoft Edge Policy groups to include](media/configure-edge-with-intune/create-profile-new-policy-finished.png)

For more information about configuration profiles, see [Use the settings catalog to configure settings on Windows, iOS/iPadOS, and macOS devices](/en-us/mem/intune/configuration/settings-catalog).

---
source: https://learn.microsoft.com/windows/client-management/client-tools/add-remove-hide-features
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jYC0GNwAT53trFfHuYfRI/AA4sE="
last_modified: Fri, 04 Dec 2026 09:07:42 GMT
learn_updated_at: 2025-08-18T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/client-tools/add-remove-hide-features
sha256: 0d5e5f862eedca699a37a06c646c85464d26f3332c66b0f5f96503c6462673c6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add, remove, or hide Windows features

Windows has optional features that aren't included by default, but you can add later. These features are called [Features on Demand](/en-us/windows-hardware/manufacture/desktop/features-on-demand-v2--capabilities), and can be added at any time. Some of these features are language resources like language packs or handwriting support. On organization-owned devices, you can control access to these other features. You can use group policy or mobile device management (MDM) policies to hide the UI from users, or use Windows PowerShell to enable or disable specific features.

## Use the Windows Settings app to add or remove features

Open the **Optional features** pane in the **Settings** app by selecting the following link:

Or

1. Right-click on the **Start** menu and select **Run**.
2. In the **Run** window, next to **Open:**, enter:

    ```console
    ms-settings:optionalfeatures
    ```

    and then select **OK**.

Or

::: zone pivot="windows-11"

1. Right-click on the **Start** menu and select **Settings**.
2. In the left hand pane of the Settings app, select **System**.
3. In the right hand **System** pane, select **Optional features**.

Note

The navigation steps, UI elements, and UI text in this section are based on the latest version of Windows 11 with the latest cumulative update installed. For other versions of Windows 11 that are currently supported or don't have the latest cumulative update, some of the navigation steps, UI elements, and UI text might be different. For example, the [**Optional features**](ms-settings:optionalfeatures) pane might be located under **Settings** &gt; **Apps**.

::: zone-end

::: zone pivot="windows-10"

1. Right-click on the **Start** menu and select **Settings**.
2. In the Settings app, select **System**.
3. In the left hand pane, select **Optional features**.

Note

The navigation steps, UI elements, and UI text in this section are based on Windows 10 22H2 with the latest cumulative update installed. For other versions of Windows 10 that are currently supported or don't have the latest cumulative update, some of the navigation steps, UI elements, and UI text might be different. For example, the [**Optional features**](ms-settings:optionalfeatures) pane might be located under **Settings** &gt; **Apps** &gt; **Apps & features**.

::: zone-end

### Add a feature

::: zone pivot="windows-11"

Once the **System &gt; Optional features** pane is open, add a feature with the following steps:

1. Select the **View features** button next to **Add an optional feature**.
2. In the **Add an optional feature** window that opens:

    1. Find the desired feature to add and then select the box next to the feature to add it. Multiple features can be selected.
    2. Once all of the desired features are selected, select the **Next** button.
    3. Review the selected list of features and then select the **Add** button to add the selected features.

::: zone-end

::: zone pivot="windows-10"

Once the **Optional features** pane is open, add a feature with the following steps:

1. Select the **+** button next to **Add a feature**.
2. In the **Add an optional feature** window that opens:

    1. Find the desired feature to add and then select the box next to the feature to add it. Multiple features can be selected.
    2. Once all of the desired features are selected, select the **Add** button.

::: zone-end

Important

Windows Update is used to add the optional features. The device needs to be online so Windows Update can download the content that it needs to add.

### Remove a feature

::: zone pivot="windows-11"

Once the **System &gt; Optional features** pane is open, remove a feature with the following steps:

1. Under **Installed features**, search for the feature that needs to be removed in the **Search installed features** search box, or scroll through the list of added features until the feature that needs to be removed is found.
2. Once the feature that needs to be removed is found, select the feature to expand it, and then select the **Remove** button.

::: zone-end

::: zone pivot="windows-10"

Once the **Optional features** pane is open, remove a feature with the following steps:

1. Under **Installed features**, search for the feature that needs to be removed in the **Find an installed optional feature** search box, or scroll through the list of added features until the feature that needs to be removed is found.
2. Once the feature that needs to be removed is found, select the feature to expand it, and then select the **Remove** button.

::: zone-end

## Use group policy or MDM policies to hide Windows features

By default, the OS might show Windows features and allow users to add and remove these optional apps and features. To hide Windows features on your user devices, you can use group policy or an MDM provider like Microsoft Intune.

# [GPO](#tab/gpo)
If you use group policy, use the `User Configuration\Administrative Template\Control Panel\Programs\Hide "Windows Features"` policy. By default, this policy might be set to **Not configured**, which means users can add or remove features. When this setting is **Enabled**, the settings page to add optional features is hidden on the device.

You can't use group policy to disable specific Windows features. If you want to disable specific features, use Windows PowerShell.

If you want to hide the entire **Apps** feature in the Settings app, use the `User Configuration\Administrative Template\Control Panel\Programs\Hide "Programs and Features" page` policy.

# [Intune](#tab/intune)
Using Microsoft Intune, you can use [administrative templates](/en-us/mem/intune/configuration/administrative-templates-windows) or the [settings catalog](/en-us/mem/intune/configuration/settings-catalog) to hide Windows features.

If you want to hide the entire **Apps** feature in the Settings app, you can use a configuration policy on Intune enrolled devices. For more information on the settings you can configure, see [Control Panel and Settings device restrictions in Microsoft Intune](/en-us/mem/intune/configuration/device-restrictions-windows-10#control-panel-and-settings).

---

## Use Windows PowerShell to disable specific features

To disable specific features, use the Windows PowerShell [Disable-WindowsOptionalFeature](/en-us/powershell/module/dism/disable-windowsoptionalfeature) cmdlet.

Note

There isn't a group policy that disables specific Windows features.

To automate disabling specific features, create a scheduled task to run a PowerShell script. For more information about Windows task scheduler, see [Task Scheduler for developers](/en-us/windows/win32/taskschd/task-scheduler-start-page).

Microsoft Intune can also run PowerShell scripts. For more information, see [Use PowerShell scripts on Windows client devices in Intune](/en-us/mem/intune/apps/intune-management-extension).

To enable specific features, use the [Enable-WindowsOptionalFeature](/en-us/powershell/module/dism/enable-windowsoptionalfeature) cmdlet.

Another useful PowerShell cmdlet is [Get-WindowsOptionalFeature](/en-us/powershell/module/dism/get-windowsoptionalfeature). Use this cmdlet to view information about optional features in the current OS or a mounted image. This cmdlet returns the current state of features, and whether a restart might be required when the state changes.

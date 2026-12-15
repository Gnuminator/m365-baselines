---
source: https://learn.microsoft.com/windows/configuration/taskbar/pinned-apps
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tJTrFkIG9Cyl0/R/uDjDCH+rxZ0="
last_modified: Fri, 04 Dec 2026 02:49:01 GMT
learn_updated_at: 2026-07-21T09:20:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/taskbar/pinned-apps
sha256: af44b08e6917bb11a4c5c2d33b7dbf515108db75faeaef8153d2804e3151abc4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the Windows Taskbar Pinned Apps with Policy Settings

The configuration of the applications pinned to the taskbar is done with the use of an XML file. This article describes how to create and deploy the XML configuration file.

Note

If you're looking for OEM information, see the article [Customize the Taskbar](/en-us/windows-hardware/customize/desktop/customize-the-windows-11-taskbar).

To learn about all the policy settings to customize the taskbar layout and configure the taskbar behaviors, see [Taskbar policy settings](policy-settings).

## Before you begin

Here are some considerations before you start configuring the taskbar pinned applications:

::: zone pivot="windows-11"

- There's no limit to the number of apps that you can pin
- In the XML file, add apps using the Application User Model ID (AUMID), the Desktop Application ID, or the Desktop Application Link Path
- Some classic Windows applications are packaged differently than they were in previous versions of Windows, including Notepad and File Explorer. Make sure to enter the correct Application ID. To learn more, see [Find the Application User Model ID of an installed app](../store/find-aumid)
- If you specify an app to be pinned that isn't provisioned for the user on the device, the pinned icon doesn't appear on the taskbar
- The order of applications in the XML file dictates the order of pinned apps on the taskbar, from left to right. If the OS is configured to use a right-to-left language, then the taskbar order is reversed
- By default, any pins provisioned via policy settings are restored upon the next policy update cycle, even when users unpin them
    - Starting with Windows 11, version 24H2 with [KB5060829](https://support.microsoft.com/topic/e31ba7c2-ff65-4863-a462-a66e30840b1a) and 23H2 with [KB5060826](https://support.microsoft.com/topic/65d38dd2-e149-4462-9699-e2482f60b16b), users can unpin apps pinned via policy settings, if allowed by the policy. The pins won't be repinned during the next policy update cycle
- Applications can be pinned using the following methods:
    - Default Windows apps, pinned during the OS installation. For example: Microsoft Edge, File Explorer, and Store. These applications are pinned first (blue square)
    - Pinned manually by the user. These applications are pinned next to the default pinned apps (red circle)
    - Pinned via policy settings. These applications are pinned after the apps pinned manually by the user (green triangle)

[![Screenshot of the taskbar with Windows default pinned apps, user pinned apps, and policy-pinned apps.](images/pin-layout-11.png)](images/pin-layout-11.png#lightbox)

::: zone-end

::: zone pivot="windows-10"

- There's no limit to the number of apps that you can pin
- In the XML file, add apps using the Application User Model ID (AUMID), the Desktop Application ID, or the Desktop Application Link Path
- Some classic Windows applications are packaged differently than they were in previous versions of Windows, including Notepad and File Explorer. Make sure to enter the correct Application ID. To learn more, see [Find the Application User Model ID of an installed app](../store/find-aumid)
- If you specify an app to be pinned that isn't provisioned for the user on the device, the pinned icon doesn't appear on the taskbar
- The order of applications in the XML file dictates the order of pinned apps on the taskbar, from left to right. If the OS is configured to use a right-to-left language, then the taskbar order is reversed
- Applications can be pinned using the following methods:
    - Default Windows apps, pinned during the OS installation. For example: Microsoft Edge, File Explorer, and Store. These applications are pinned first (blue square)
    - Pinned manually by the user. These applications are pinned next to the default pinned apps (red circle)
    - Pinned via policy settings. These applications are pinned after the apps pinned manually by the user (green triangle)

[![Screenshot of the taskbar with Windows default pinned apps, user pinned apps, and policy-pinned apps.](images/pin-layout-10.png)](images/pin-layout-10.png#lightbox)

::: zone-end

## Configuration steps

The following steps describe how to configure the taskbar pinned applications using policy settings:

1. Create the XML file. You can start with the XML example and modify it to meet your requirements
2. Edit the XML file to meet your requirements and save it
3. Deploy the XML file to devices using configuration service provider (CSP), provisioning packages (PPKG), or group policy (GPO)

### Taskbar configuration and policy refresh

Depending on the method you use to configure the taskbar, the configuration is reapplied at different intervals. When the taskbar configuration is reapplied, user changes are overwritten.

| Configuration method | Reapplied interval |
| --- | --- |
| Configuration service provider (CSP) | Every 8 hours or based on the [ConfigRefresh](/en-us/windows/client-management/mdm/dmclient-csp#deviceproviderprovideridconfigrefresh) interval. |
| Provisioning package (PPKG) | Each time the `explorer.exe` process restarts. |
| Group policy (GPO) | If a group policy changes. |

Note

The use of the `Import-StartLayout` PowerShell cmdlet to provision the Taskbar layout is no longer supported in Windows 11.

::: zone pivot="windows-10"

Note

If you use GPO and your configuration only contains a taskbar layout, the default Windows tile layout is applied and can't be changed by users. If you use GPO and your configuration includes taskbar and a full Start layout, users can only make changes to the taskbar. If you use Group Policy and your configuration includes taskbar and a partial Start layout, users can make changes to the taskbar and to tile groups not defined in the partial Start layout.

For more information, see [Configure the Start menu](../start/).

::: zone-end

## Taskbar layout

Here you can find an example of taskbar layout that you can use as a reference:

```xml
<?xml version="1.0" encoding="utf-8"?>
<LayoutModificationTemplate
    xmlns="http://schemas.microsoft.com/Start/2014/LayoutModification"
    xmlns:defaultlayout="http://schemas.microsoft.com/Start/2014/FullDefaultLayout"
    xmlns:start="http://schemas.microsoft.com/Start/2014/StartLayout"
    xmlns:taskbar="http://schemas.microsoft.com/Start/2014/TaskbarLayout"
    Version="1">
  <CustomTaskbarLayoutCollection>
    <defaultlayout:TaskbarLayout>
      <taskbar:TaskbarPinList>
        <!-- your pins list goes here -->
      </taskbar:TaskbarPinList>
    </defaultlayout:TaskbarLayout>
 </CustomTaskbarLayoutCollection>
</LayoutModificationTemplate>
```

::: zone pivot="windows-10"

### Sample taskbar configuration added to Start layout XML file

If you configure the Start layout using policy settings, you can modify the existing XML file by adding the taskbar customizations to it. Here's an example of a Start layout XML file that includes the `CustomTaskbarLayoutCollection` node.

```xml
<LayoutModificationTemplate xmlns:defaultlayout="http://schemas.microsoft.com/Start/2014/FullDefaultLayout" xmlns:start="http://schemas.microsoft.com/Start/2014/StartLayout" Version="1" xmlns="http://schemas.microsoft.com/Start/2014/LayoutModification">
  <LayoutOptions StartTileGroupCellWidth="6" />
  <DefaultLayoutOverride>
    <StartLayoutCollection>
      <defaultlayout:StartLayout GroupCellWidth="6">
        <start:Group Name="">
          <!-- your Start layout goes here -->
        </start:Group>
      </defaultlayout:StartLayout>
    </StartLayoutCollection>
  </DefaultLayoutOverride>
    <CustomTaskbarLayoutCollection>
      <defaultlayout:TaskbarLayout>
        <taskbar:TaskbarPinList>
          <!-- your pins list goes here -->
        </taskbar:TaskbarPinList>
      </defaultlayout:TaskbarLayout>
    </CustomTaskbarLayoutCollection>
</LayoutModificationTemplate>
```

::: zone-end

### Modify the configuration file

Important

The XML format must adhere to the [XML schema definition (XSD)](xsd).

You can change the apps pinned to the taskbar by modifying the `<TaskbarLayout>` node.

1. In the `<taskbar:TaskbarPinList>` node, add (or remove) the apps you want pinned. You can pin Universal Windows Platform (UWP) apps and desktop apps:
    - `<taskbar:UWA>`: Select this option for UWP apps. Add the *AUMID* of the UWP app
    - `<taskbar:DesktopApp>`: Select this option for desktop apps. Add the *Desktop Application ID* or the *Desktop Application Link Path* of the desktop app
2. In the `<CustomTaskbarLayoutCollection>` node, the apps you add are pinned after the default apps. If you want to remove the default apps, and only show the apps you add in the XML file, then add `PinListPlacement="Replace"`:
    - `<CustomTaskbarLayoutCollection>`: Keeps the default pinned apps. After the default apps, the apps you add are pinned
    - `<CustomTaskbarLayoutCollection PinListPlacement="Replace">`: Unpins the default apps. Only the apps you add are pinned. If you want to remove some of the default pinned apps, then add `PinListPlacement="Replace"`. When you add your apps to `<taskbar:TaskbarPinList>`, include the default apps you still want pinned
3. In the `<defaultlayout:TaskbarLayout>` node, use `region=" | "` to use different taskbar configurations based on the device locale and region
4. Save the file

::: zone pivot="windows-11"

#### PinGeneration

Starting with Windows 11, version 24H2 with [KB5060829](https://support.microsoft.com/topic/e31ba7c2-ff65-4863-a462-a66e30840b1a) and 23H2 with [KB5060826](https://support.microsoft.com/topic/65d38dd2-e149-4462-9699-e2482f60b16b), you can allow certain pinned apps to be unpinned by users. This is useful when you want to allow users to unpin apps that are pinned via policy settings, but you don't want the pins to be pinned again during the next policy update cycle.

To use this option, add `PinGeneration="1"` to the pins you want to allow users to unpin. The value of `PinGeneration` can be any number, and it's used to identify the pin version. If the value changes, the app is pinned again during the next policy update cycle. This allows IT admins to repin an app, if needed.

Here's the logic used by `PinGeneration`:

- When `PinGeneration` isn't defined, users can unpin that element, but the pin is repinned during the next policy update cycle
- When `PinGeneration` is defined, users can unpin that element, and the pin isn't repinned during the next policy update cycle
- When the `PinGeneration` value changes, for example from `1` to `2`, the element is pinned again, even if the user unpinned it previously
- Every `PinGeneration` number is specific to an app. You can define a value of `1` for one app, and a value of `2` for another app
- If you remove the `PinGeneration` attribute, the app is repinned during the next policy update cycle even if the user unpinned it previously. This is the default behavior

Some tips for using `PinGeneration`:

- Define `PinGeneration` with a starting value of `1` and increment the number each time you want to repin the app. This way, if the user unpins the app, it's not repinned until you change the number again
- For simple management, always increment the `PinGeneration` number and don't reuse numbers

Caution

The `PinGeneration` option is only available starting with Windows 11, version 24H2 with [KB5060829](https://support.microsoft.com/topic/e31ba7c2-ff65-4863-a462-a66e30840b1a) and 23H2 with KB [KB5060826](https://support.microsoft.com/topic/65d38dd2-e149-4462-9699-e2482f60b16b). Only assign this policy to such devices, otherwise the taskbar pins don't apply.

- With Microsoft Intune you can use [filters](/en-us/intune/intune-service/fundamentals/filters) to target only devices with the required patch
- With GPO you can use [WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732796%28v=ws.11%29) to target only devices with the required patch

::: zone-end

## Examples

For practical examples of how to add, remove, or replace pinned apps, see the following sections:

::: zone pivot="windows-10"

- Add pins
- Remove default pins
- Replace default pins
- Configure the taskbar by country or region

::: zone-end

::: zone pivot="windows-11"

- Add pins
- Remove default pins
- Replace default pins
- Allow unpinning of specific apps
- Configure the taskbar by country or region

::: zone-end

#### Example: add pins

The `<CustomTaskbarLayoutCollection>` section appends the listed apps to the taskbar by default. The following sample keeps the default apps pinned and adds pins for Paint, Microsoft Reader, and a command prompt.

```xml
<?xml version="1.0" encoding="utf-8"?>
<LayoutModificationTemplate
    xmlns="http://schemas.microsoft.com/Start/2014/LayoutModification"
    xmlns:defaultlayout="http://schemas.microsoft.com/Start/2014/FullDefaultLayout"
    xmlns:start="http://schemas.microsoft.com/Start/2014/StartLayout"
    xmlns:taskbar="http://schemas.microsoft.com/Start/2014/TaskbarLayout"
    Version="1">
  <CustomTaskbarLayoutCollection>
    <defaultlayout:TaskbarLayout>
      <taskbar:TaskbarPinList>
        <taskbar:UWA AppUserModelID="windows.immersivecontrolpanel_cw5n1h2txyewy!microsoft.windows.immersivecontrolpanel" />
        <taskbar:DesktopApp DesktopApplicationID="Microsoft.Windows.Explorer"/>
        <taskbar:UWA AppUserModelID="Microsoft.MicrosoftLoop_8wekyb3d8bbwe!App" />
        <taskbar:UWA AppUserModelID="MicrosoftCorporationII.QuickAssist_8wekyb3d8bbwe!App" />
      </taskbar:TaskbarPinList>
    </defaultlayout:TaskbarLayout>
  </CustomTaskbarLayoutCollection>
</LayoutModificationTemplate>
```

**Before and after:**

::: zone pivot="windows-11"

[![Screenshot of the Windows 11 taskbar, before and after adding pins.](images/pin-add-11.png)](images/pin-add-11.png#lightbox)

::: zone-end

::: zone pivot="windows-10"

[![Screenshot of the Windows 10 taskbar, before and after adding pins.](images/pin-add-10.png)](images/pin-add-10.png#lightbox)

::: zone-end

#### Example: remove pins

To remove all pins, add `PinListPlacement="Replace"` to `<CustomTaskbarLayoutCollection>`.

```xml
<?xml version="1.0" encoding="utf-8"?>
<LayoutModificationTemplate
    xmlns="http://schemas.microsoft.com/Start/2014/LayoutModification"
    xmlns:defaultlayout="http://schemas.microsoft.com/Start/2014/FullDefaultLayout"
    xmlns:start="http://schemas.microsoft.com/Start/2014/StartLayout"
    xmlns:taskbar="http://schemas.microsoft.com/Start/2014/TaskbarLayout"
    Version="1">
  <CustomTaskbarLayoutCollection PinListPlacement="Replace">
    <defaultlayout:TaskbarLayout>
      <taskbar:TaskbarPinList>
        <taskbar:DesktopApp DesktopApplicationLinkPath="#leaveempty"/>
      </taskbar:TaskbarPinList>
    </defaultlayout:TaskbarLayout>
  </CustomTaskbarLayoutCollection>
</LayoutModificationTemplate>
```

**Before and after:**

::: zone pivot="windows-11"

[![Screenshot of the Windows 11 taskbar, before and after removing pins.](images/pin-remove-11.png)](images/pin-remove-11.png#lightbox)

::: zone-end

::: zone pivot="windows-10"

[![Screenshot of the Windows 10 taskbar, before and after removing pins.](images/pin-remove-10.png)](images/pin-remove-10.png#lightbox)

::: zone-end

#### Example: replace pins

To replace all default pins and add your own pins, add `PinListPlacement="Replace"` to `<CustomTaskbarLayoutCollection>`. Then, add the pins that you want to `TaskbarPinList`.

```xml
<?xml version="1.0" encoding="utf-8"?>
<LayoutModificationTemplate
    xmlns="http://schemas.microsoft.com/Start/2014/LayoutModification"
    xmlns:defaultlayout="http://schemas.microsoft.com/Start/2014/FullDefaultLayout"
    xmlns:start="http://schemas.microsoft.com/Start/2014/StartLayout"
    xmlns:taskbar="http://schemas.microsoft.com/Start/2014/TaskbarLayout"
    Version="1">
  <CustomTaskbarLayoutCollection PinListPlacement="Replace">
    <defaultlayout:TaskbarLayout>
      <taskbar:TaskbarPinList>
        <taskbar:UWA AppUserModelID="windows.immersivecontrolpanel_cw5n1h2txyewy!microsoft.windows.immersivecontrolpanel" />
        <taskbar:DesktopApp DesktopApplicationID="Microsoft.Windows.Explorer"/>
        <taskbar:UWA AppUserModelID="Microsoft.MicrosoftLoop_8wekyb3d8bbwe!App" />
        <taskbar:UWA AppUserModelID="MicrosoftCorporationII.QuickAssist_8wekyb3d8bbwe!App" />
      </taskbar:TaskbarPinList>
    </defaultlayout:TaskbarLayout>
  </CustomTaskbarLayoutCollection>
</LayoutModificationTemplate>
```

**Before and after:**

::: zone pivot="windows-11"

[![Screenshot of the Windows 11 taskbar, before and after replacing pins.](images/pin-replace-11.png)](images/pin-replace-11.png#lightbox)

::: zone-end

::: zone pivot="windows-10"

[![Screenshot of the Windows 10 taskbar, before and after replacing pins.](images/pin-replace-10.png)](images/pin-replace-10.png#lightbox)

::: zone-end

::: zone pivot="windows-11"

#### Example: allow unpinning of specific apps

Note

The option to allow users to unpin apps is only available starting with Windows 11, version 24H2 with [KB5060829](https://support.microsoft.com/topic/e31ba7c2-ff65-4863-a462-a66e30840b1a) and 23H2 with KB [KB5060826](https://support.microsoft.com/topic/65d38dd2-e149-4462-9699-e2482f60b16b).

In the following XML example, three apps are pinned to the taskbar. Two apps are pinned with the `PinGeneration` attribute, allowing users to unpin them and preventing repinning during the next policy update cycle.

```xml
<?xml version="1.0" encoding="utf-8"?>
<LayoutModificationTemplate
    xmlns="http://schemas.microsoft.com/Start/2014/LayoutModification"
    xmlns:defaultlayout="http://schemas.microsoft.com/Start/2014/FullDefaultLayout"
    xmlns:start="http://schemas.microsoft.com/Start/2014/StartLayout"
    xmlns:taskbar="http://schemas.microsoft.com/Start/2014/TaskbarLayout"
    Version="1">
  <CustomTaskbarLayoutCollection>
    <defaultlayout:TaskbarLayout>
      <taskbar:TaskbarPinList>
        <taskbar:UWA AppUserModelID="windows.immersivecontrolpanel_cw5n1h2txyewy!microsoft.windows.immersivecontrolpanel" />
        <taskbar:UWA AppUserModelID="Microsoft.M365Companions_8wekyb3d8bbwe!People" PinGeneration="1"/>
        <taskbar:UWA AppUserModelID="Microsoft.M365Companions_8wekyb3d8bbwe!Files" PinGeneration="1"/>
      </taskbar:TaskbarPinList>
    </defaultlayout:TaskbarLayout>
  </CustomTaskbarLayoutCollection>
</LayoutModificationTemplate>
```

**Before and after:**

[![Screenshot of the Windows 11 taskbar, before and after adding pins with the Microsoft 365 companion apps.](images/pin-add-pingeneration-11.png)](images/pin-add-pingeneration-11.png#lightbox)

::: zone-end

#### Example: configure the taskbar by country or region

In the following XML example, two regions are added: `US|UK` and `DE|FR|IT`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<LayoutModificationTemplate
    xmlns="http://schemas.microsoft.com/Start/2014/LayoutModification"
    xmlns:defaultlayout="http://schemas.microsoft.com/Start/2014/FullDefaultLayout"
    xmlns:start="http://schemas.microsoft.com/Start/2014/StartLayout"
    xmlns:taskbar="http://schemas.microsoft.com/Start/2014/TaskbarLayout"
    Version="1">

  <CustomTaskbarLayoutCollection PinListPlacement="Replace">
    <defaultlayout:TaskbarLayout Region="US|UK">
      <taskbar:TaskbarPinList >
        <taskbar:UWA AppUserModelID="windows.immersivecontrolpanel_cw5n1h2txyewy!microsoft.windows.immersivecontrolpanel" />
        <taskbar:DesktopApp DesktopApplicationID="Microsoft.Windows.Explorer"/>
        <taskbar:DesktopApp DesktopApplicationID="MSEdge"/>
        <taskbar:DesktopApp DesktopApplicationLinkPath="%APPDATA%\Microsoft\Windows\Start Menu\Programs\System Tools\Command Prompt.lnk"/>
      </taskbar:TaskbarPinList>
    </defaultlayout:TaskbarLayout>
    <defaultlayout:TaskbarLayout Region="DE|FR|IT">
      <taskbar:TaskbarPinList>
        <taskbar:DesktopApp DesktopApplicationID="MSEdge"/>
        <taskbar:UWA AppUserModelID="windows.immersivecontrolpanel_cw5n1h2txyewy!microsoft.windows.immersivecontrolpanel" />
        <taskbar:UWA AppUserModelID="Microsoft.MicrosoftLoop_8wekyb3d8bbwe!App" />
        <taskbar:UWA AppUserModelID="MicrosoftCorporationII.QuickAssist_8wekyb3d8bbwe!App" />
      </taskbar:TaskbarPinList>
    </defaultlayout:TaskbarLayout>
    <defaultlayout:TaskbarLayout>
      <taskbar:TaskbarPinList>
        <taskbar:DesktopApp DesktopApplicationID="MSEdge"/>
        <taskbar:DesktopApp DesktopApplicationID="Microsoft.Windows.Explorer"/>
        <taskbar:UWA AppUserModelID="Microsoft.MicrosoftLoop_8wekyb3d8bbwe!App" />
      </taskbar:TaskbarPinList>
    </defaultlayout:TaskbarLayout>
  </CustomTaskbarLayoutCollection>
</LayoutModificationTemplate>
```

- If the `<TaskbarPinList>` node has region matching the one configured on the device, then the configuration applies
- If the `<TaskbarPinList>` node doesn't have a region matching the one configured on the device, then the first `<TaskbarPinList>` node without region applies

Note

[Look up country and region codes (use the ISO Short column)](/en-us/previous-versions/commerce-server/ee799297%28v=cs.20%29)

## Deploy the taskbar configuration

The following instructions provide details about how to configure your devices. Select the option that best suits your needs.

# [Intune](#tab/intune)
To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use one of the following settings:

| Category | Setting name | Value |
| --- | --- | --- |
| **Start** | Start Layout | Content of the XML file |
| **Start** | Start Layout (User) | Content of the XML file |

Assign the policy to a group that contains as members the devices or users that you want to configure.

# [CSP](#tab/csp)
You can configure devices using the [Start CSP](/en-us/windows/client-management/mdm/policy-csp-start). Use one of the following settings:

| Setting |
| --- |
| - **OMA-URI:** `./User/Vendor/MSFT/Policy/Config/Start/`[StartLayout](/en-us/windows/client-management/mdm/policy-csp-Start#startlayout) - **Data type:** String - **Value:** content of the XML file |
| - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/Start/`[StartLayout](/en-us/windows/client-management/mdm/policy-csp-Start#startlayout) - **Data type:** String - **Value:** content of the XML file |

# [PPKG](#tab/ppkg)
Use the following settings to [create a provisioning package](/en-us/windows/configuration/provisioning-packages/provisioning-create-package):

- **Path:** `Policies/Start/StartLayout`
- **Value:** content of the XML file

Note

The content of the file must be entered as a single line in the `Value` field. Use a text editor to remove any line breaks from the XML file, usually with a function called *join lines* or *linearize*. If customizations.xml is being modified directly instead of using the WCD editor, the XML brackets need to be escaped / replaced with &lt; and &gt; entity encodings. Single and double quote characters don't need to be escaped.

[Apply the provisioning package](/en-us/windows/configuration/provisioning-packages/provisioning-apply-package) to the devices that you want to configure.

# [GPO](#tab/gpo)
To configure a device with group policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a group policy object (GPO) and use one of the following settings:

| Group policy path | Group policy setting | Value |
| --- | --- | --- |
| **Computer Configuration** &gt; **Administrative Templates** &gt; **Start Menu and Taskbar** | Start Layout | Path to the XML file |
| **User Configuration** &gt; **Administrative Templates** &gt; **Start Menu and Taskbar** | Start Layout | Path to the XML file |

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units, [filtered using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29), or [filtered using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

The GPO applies the Start and taskbar layout at the next user sign-in. Each time the user signs in, the timestamp of the .xml file with the Start and taskbar layout is checked and if a newer version of the file is available, the settings in the latest version of the file are applied.

---

## User experience

::: zone pivot="windows-10"

After the taskbar layout is applied, users must sign out and sign in again to get the new layout. Unless prohibited via policy settings, users can add pins, remove pins, and change their order.

Any pins provisioned via policy settings are restored upon the next policy refresh, even when users unpin them.

::: zone-end

::: zone pivot="windows-11"

After the taskbar layout is applied, users must sign out and sign in again to get the new layout. Unless prohibited via policy settings, users can add pins, remove pins, and change their order.

- By default, any pins provisioned via policy settings are restored upon the next policy update cycle, even when users unpin them
- Pins defined with the `PinGeneration` attribute can be unpinned from the taskbar, and aren't repinned during the next policy update cycle

![](../images/insider.png)

Note

Starting with Windows 11 Insider Preview Build [26200.5722 (Dev Channel)](https://blogs.windows.com/windows-insider/2025/07/28/announcing-windows-11-insider-preview-build-26200-5722-dev-channel/) and [26120.5722 (Beta Channel)](https://blogs.windows.com/windows-insider/2025/07/28/announcing-windows-11-insider-preview-build-26120-5722-beta-channel/), taskbar pin configurations deployed via policy are applied instantly, without requiring the user to sign out and sign back in.

::: zone-end

### OS install and upgrade experience

On a clean install of Windows, if you apply a taskbar layout, the following apps are pinned to the taskbar:

- Any default apps you don't remove
- Apps that you specifically pin in the XML file

On a Windows OS upgrade, apps are already pinned to the taskbar. The taskbar layout applies the following logic:

- If users pinned elements to the taskbar, then those items remain. New pins appear after the existing user-pinned elements
- If the apps are pinned during the install or by a policy (not by a user), and the apps aren't pinned in an updated layout file, then the apps are unpinned
- If a user didn't pin an app, and the same app is pinned in the updated layout file, then the app is pinned after any existing pinned apps
- New apps in updated layout file are pinned after the user's pinned apps

If you apply the taskbar configuration to a clean install or an update, users can still:

- Pin more apps
- Change the order of pinned apps
- Unpin any app

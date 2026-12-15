---
source: https://learn.microsoft.com/windows/configuration/start/layout
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hnnZBfssUeLHp1j3W9nJAYmHRFM="
last_modified: Fri, 04 Dec 2026 08:36:01 GMT
learn_updated_at: 2026-07-21T09:20:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/start/layout
sha256: 72baf16d22b9745c2401fbb9969d037fefaeef4acaf8a15ae46b672e649dfaa4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Customize The Start Layout For Managed Windows Devices

Implementing a customized Start layout across your organization's devices empowers administrators with direct control over the Start menu configuration. With this capability, you can specify a tailored set of pinned applications, arranged according to preference. Use this feature to strategically pin desired apps, eliminate default pinned apps, and organize the application display to align with operational requirements.

This article describes how to customize the Start layout, export its configuration, and deploy the customization to other devices.

Note

If you're looking for OEM information, see the article [Customize the Start layout](/en-us/windows-hardware/customize/desktop/customize-the-windows-11-start-menu).

## Customization process

To customize the Windows Start layout and deploy its configuration to other devices, follow these steps:

1. Configure the Start layout to meet your requirements from a reference device.
2. Export the Start layout configuration to a configuration file.
3. Deploy the configuration file using one of the available options.

Tip

While you can create your own configuration file, it's easier and faster to export the layout from an existing device.

### Customize the Start layout on a reference device

Note

Future policy controls will let you specify the Start menu layout presented to users, including Small or Large configurations.

To prepare a Start layout for export, customize the Start layout on a reference device. To prepare a reference device:

1. Set up a device on which to customize the Start layout. It should have the same operating system that's installed on the users' devices.
2. Install all apps and services that the Start layout should display.
3. Create a new user account that you use to customize the Start layout.

To customize Start:

::: zone pivot="windows-10"

1. Sign in to the reference device with the user account that you created.
2. Customize the Start layout as you want users to see it by using the following techniques:

    - **Pin apps to Start**. From Start, type the name of the app. When the app appears in the search results, right-click (or select and hold) the app and select **Pin to Start**. To view all apps, select **All apps**. Right-click (or select and hold) any app, and pin or unpin it from Start.
    - **Unpin apps** that you don't want to display. To unpin an app, right-click (or select and hold) the app, and then select **Unpin from Start**.
    - **Drag existing apps** on Start to reorder or group them.
    - **Resize tiles**. To resize tiles, right-click (or select and hold) the tile and then select **Resize**.
    - **Create your own app groups**. Drag the apps to an empty area. To name a group, select above the group of tiles and then type the name in the **Name group** field that appears above the group.

Important

If the Start layout includes tiles for apps that aren't installed on the target device, the tiles for those apps appear blank. The blank tiles persist until the next time the user signs in. At that time, the blank tiles disappear.

::: zone-end

::: zone pivot="windows-11"

1. Sign in to the reference device with the user account that you created.
2. Customize the **Pinned** section of the Start layout as you want users to see it by using the following techniques:

    - **Pin apps to Start**. From Start, type the name of the app. When the app appears in the search results, right-click (or select and hold) the app and select **Pin to Start**. To view all apps, select **All apps**. Right-click (or select and hold) any app, and pin or unpin it from Start.
    - **Unpin apps** that you don't want to display. To unpin an app, right-click (or select and hold) the app, and then select **Unpin from Start**.
    - **Drag existing apps** on Start to reorder them.

Important

If the Start layout includes pins for apps that aren't installed on the target device, the pins for those apps don't appear until the apps are installed.

::: zone-end

### Export the Start layout configuration

Once the Start layout is configured to meet your requirements, use the Windows PowerShell [Export-StartLayout](/en-us/powershell/module/startlayout/export-startlayout) cmdlet to export the existing layout to a configuration file.

::: zone pivot="windows-10"

The exported customization consists of an XML file containing a list of tiles that define the Start layout.

Note

You can find the default Start layout template in `%LOCALAPPDATA%\Microsoft\windows\Shell\DefaultLayouts.xml`.

To export the Start layout to an XML file:

1. While signed in with the same account that you used to customize Start, create a folder to save the `.xml` file. For example, create the `C:\Layouts` folder.
2. Open Windows PowerShell.
3. Run the following cmdlet:

    ```powershell
    Export-StartLayout -UseDesktopApplicationID -Path "C:\Layouts\LayoutModification.xml"
    ```
4. (Optional) Edit the XML file to add [a taskbar configuration](../taskbar/configure) or to make any modifications to the Start layout.

::: zone-end

::: zone pivot="windows-11"

The exported customization consists of a JSON file containing a list of pins that define the Start layout.

To export the Start layout to a JSON file:

1. While signed in with the same account that you used to customize Start, create a folder to save the `.json` file. For example, create the `C:\Layouts` folder.
2. Open Windows PowerShell.
3. Run the following cmdlet:

    ```powershell
    Export-StartLayout -Path "C:\Layouts\LayoutModification.json"
    ```

::: zone-end

### Start layout example

Here's an example of Start layout that you can use as a reference:

::: zone pivot="windows-10"

```xml
<LayoutModificationTemplate xmlns:defaultlayout="http://schemas.microsoft.com/Start/2014/FullDefaultLayout" xmlns:start="http://schemas.microsoft.com/Start/2014/StartLayout" Version="1" xmlns="http://schemas.microsoft.com/Start/2014/LayoutModification">
  <LayoutOptions StartTileGroupCellWidth="6" />
  <DefaultLayoutOverride>
    <StartLayoutCollection>
      <defaultlayout:StartLayout GroupCellWidth="6">
        <start:Group Name="">
          <start:DesktopApplicationTile Size="2x2" Column="0" Row="2" DesktopApplicationLinkPath="%APPDATA%\Microsoft\Windows\Start Menu\Programs\Windows PowerShell\Windows PowerShell.lnk" />
          <start:DesktopApplicationTile Size="2x2" Column="2" Row="4" DesktopApplicationLinkPath="%ALLUSERSPROFILE%\Microsoft\Windows\Start Menu\Programs\Accessories\Quick Assist.lnk" />
          <start:DesktopApplicationTile Size="2x2" Column="4" Row="2" DesktopApplicationLinkPath="%ALLUSERSPROFILE%\Microsoft\Windows\Start Menu\Programs\Accessories\Paint.lnk" />
          <start:DesktopApplicationTile Size="2x2" Column="4" Row="0" DesktopApplicationLinkPath="%APPDATA%\Microsoft\Windows\Start Menu\Programs\System Tools\File Explorer.lnk" />
          <start:DesktopApplicationTile Size="2x2" Column="0" Row="0" DesktopApplicationLinkPath="%ALLUSERSPROFILE%\Microsoft\Windows\Start Menu\Programs\Microsoft Edge.lnk" />
          <start:Tile Size="2x2" Column="4" Row="4" AppUserModelID="Microsoft.MicrosoftStickyNotes_8wekyb3d8bbwe!App" />
          <start:Tile Size="2x2" Column="2" Row="2" AppUserModelID="Microsoft.WindowsTerminal_8wekyb3d8bbwe!App" />
          <start:Tile Size="2x2" Column="0" Row="4" AppUserModelID="Microsoft.Windows.Photos_8wekyb3d8bbwe!App" />
          <start:Tile Size="2x2" Column="0" Row="6" AppUserModelID="Microsoft.Windows.SecHealthUI_cw5n1h2txyewy!SecHealthUI" />
          <start:Tile Size="2x2" Column="2" Row="6" AppUserModelID="Microsoft.OutlookforWindows_8wekyb3d8bbwe!Microsoft.OutlookforWindows" />
          <start:Tile Size="2x2" Column="2" Row="0" AppUserModelID="windows.immersivecontrolpanel_cw5n1h2txyewy!microsoft.windows.immersivecontrolpanel" />
        </start:Group>
      </defaultlayout:StartLayout>
    </StartLayoutCollection>
  </DefaultLayoutOverride>
</LayoutModificationTemplate>
```

::: zone-end

::: zone pivot="windows-11"

```json
{
    "applyOnce":false,
    "pinnedList": [
        { "desktopAppLink": "%ALLUSERSPROFILE%\\Microsoft\\Windows\\Start Menu\\Programs\\Microsoft Edge.lnk" },
        { "packagedAppId": "windows.immersivecontrolpanel_cw5n1h2txyewy!microsoft.windows.immersivecontrolpanel" },
        { "desktopAppLink": "%APPDATA%\\Microsoft\\Windows\\Start Menu\\Programs\\File Explorer.lnk" },
        { "desktopAppLink": "%APPDATA%\\Microsoft\\Windows\\Start Menu\\Programs\\Windows PowerShell\\Windows PowerShell.lnk" },
        { "packagedAppId": "Microsoft.WindowsTerminal_8wekyb3d8bbwe!App" },
        { "packagedAppId": "Microsoft.Paint_8wekyb3d8bbwe!App" },
        { "packagedAppId": "Microsoft.Windows.Photos_8wekyb3d8bbwe!App" },
        { "packagedAppId": "MicrosoftCorporationII.QuickAssist_8wekyb3d8bbwe!App" },
        { "packagedAppId": "Microsoft.MicrosoftStickyNotes_8wekyb3d8bbwe!App" },
        { "packagedAppId": "Microsoft.SecHealthUI_8wekyb3d8bbwe!SecHealthUI" },
        { "packagedAppId": "Microsoft.OutlookForWindows_8wekyb3d8bbwe!Microsoft.OutlookforWindows"},
        {"secondaryTile": { "tileId": "MSEdge._pin_mjalfbhoimpkfjlpajnjkpknoe", "arguments": " --pin-url=https://www.contoso.com --profile-directory=Default --launch-tile", "displayName": "Contoso intranet", "packagedAppId": "Microsoft.MicrosoftEdge.Stable_8wekyb3d8bbwe!App", "smallIconPath": "ms-appdata:///local/Pins/MSEdge._pin_mjalfbhoimpkfjlpajnjkpknoe/ContosoLogo.png", "smallIcon": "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", "largeIconPath": "ms-appdata:///local/Pins/MSEdge._pin_mjalfbhoimpkfjlpajnjkpknoe/ContosoLogo.png" }}
    ]
}
```

::: zone-end

### Change the configuration file

::: zone pivot="windows-10"

Caution

When you make changes to the exported layout, be aware that the XML file must adhere to an [XML schema definition (XSD)](xsd).

The XML file requires the following order for tags directly under the `LayoutModificationTemplate` node:

1. `LayoutOptions`
2. `DefaultLayoutOverride`
3. `RequiredStartGroupsCollection`
4. `AppendDownloadOfficeTile` - OR - `AppendOfficeSuite` (only one Office option can be used at a time)
5. `AppendOfficeSuiteChoice`
6. `TopMFUApps`
7. `CustomTaskbarLayoutCollection`
8. `InkWorkspaceTopApps`
9. `StartLayoutCollection`

Comments aren't supported in the `LayoutModification.xml` file.

Note

`RequiredStartGroupsCollection` and `AppendGroup` syntax only apply when you use the `Import-StartLayout` method for building and deploying Windows images.

You can edit the XML file to make any modifications to the Start layout. For example, you can include `<CustomTaskbarLayoutCollection>` to include the Taskbar customization.

If the Start layout that you export contains tiles for desktop apps or URL links, `Export-StartLayout` uses `DesktopApplicationLinkPath` in the resulting file. Use a text or XML editor to change `DesktopApplicationLinkPath` to `DesktopApplicationID`.

For scripts and application tile pins to work correctly, follow these rules:

- List executable files and scripts in `%ProgramFiles%` or wherever the installer of the app places them.
- Place shortcuts that pin to Start in `%ProgramData%\Microsoft\Windows\Start Menu\Programs`.
- If you place executable files or scripts in the `%ProgramData%\Microsoft\Windows\Start Menu\Programs` folder, they don't pin to Start.

Note

All devices to which you apply the Start layout must have the apps and other shortcuts present on the local system in the same location as the source for the Start layout.

After you export the layout, decide whether you want to apply a *full* Start layout or a *partial* Start layout:

- When you apply a full Start layout, the users can't pin, unpin, or uninstall apps from Start. Users can view and open all apps in the **All Apps** view, but they can't pin any apps to Start.
- When you apply a partial Start layout, the contents of the specified tile groups can't be changed. However, users can move those groups and also create and customize their own groups.

### Supported elements and attributes

| Element | Description |
| --- | --- |
| `LayoutModificationTemplate` | Use to describe the changes to the default Start layout. |
| LayoutOptions | Use to specify: - Whether to use full screen Start on the desktop. - The number of tile columns in the Start menu. |
| `RequiredStartGroupsCollection` | Use to contain collection of `RequiredStartGroups`. |
| RequiredStartGroups | Use to contain the `AppendGroup` tags, which represent groups that you can appended to the default Start layout. |
| AppendGroup | Use to specify the tiles that need to be appended to the default Start layout. |
| start:Tile | Use to specify a UWP app. |
| `start:Folder` | Use to specify a folder of icons. It can include Tile, SecondaryTile, and DesktopApplicationTile. |
| start:DesktopApplicationTile | Use to specify any of the following: - A Windows desktop application with a known AppUserModelID. - An application in a known folder with a link in a legacy Start Menu folder. - A Windows desktop application link in a legacy Start Menu folder. - A Web link tile with an associated `.url` file that's in a legacy Start Menu folder. |
| start:SecondaryTile | Use to pin a web link through a Microsoft Edge secondary tile. |
| AppendOfficeSuite | Use to add the in-box installed Microsoft Office suite to Start. For more information, see [Customize the Office suite of tiles](/en-us/windows-hardware/customize/desktop/customize-start-layout#customize-the-office-suite-of-tiles). Don't use this tag with `AppendDownloadOfficeTile`. |
| AppendDownloadOfficeTile | Use to add a specific **Download Office** tile to a specific location in Start. Don't use this tag with `AppendOfficeSuite`. |

#### LayoutOptions

New devices running Windows 10 for desktop editions default to a Start menu with two columns of tiles, unless you enable boot to tablet mode. Devices with screens that are under 10" have boot to tablet mode enabled by default. For these devices, users see the full screen Start on the desktop. You can adjust the following features:

- Boot to tablet mode can be set **on** or **off**.
- Set full screen Start on desktop to **on** or **off**. To do this, add the `LayoutOptions` element in your LayoutModification.xml file and set the FullScreenStart attribute to **true** or **false.**
- Specify the number of columns in the Start menu to **1** or **2**. To do this, add the `LayoutOptions` element in your LayoutModification.xml file and set the StartTileGroupsColumnCount attribute to **1** or **2**.

The following example shows how to use the `LayoutOptions` element to specify full screen Start on the desktop and to use one column in the Start menu:

```xml
<LayoutOptions
    StartTileGroupsColumnCount="1"
    FullScreenStart="true"
/>
```

#### RequiredStartGroups

The `RequiredStartGroups` tag contains `AppendGroup` tags that represent groups that you can append to the default Start layout.

The groups have the following constraints:

- Two groups that are six columns wide, or equivalent to the width of three medium tiles.
- Two medium-sized tile rows in height. Windows ignores any tiles that are pinned beyond the second row.
- No limit to the number of apps that can be pinned. There's a theoretical limit of 24 tiles per group (four small tiles per medium square x three columns x two rows).

Important

You can add a maximum of two `AppendGroup` tags per `RequiredStartGroups` tag.

You can also assign regions to the append groups in the `RequiredStartGroups` tags. To do this, use the optional `Region` attribute or the multivariant capabilities in Windows provisioning. If you're using the `Region` attribute, specify the country/region to which the append group(s) apply, by adding a two-letter country code. To specify more than one country/region, use a pipe (`|`) delimiter, as shown in the following example:

```XML
<RequiredStartGroups
      Region="DE|ES|FR|GB|IT|US">
```

- If the country/region setting for the Windows device matches a `RequiredStartGroups`, then the tiles laid out within the `RequiredStartGroups` are applied to Start.
- If you specify a region-agnostic `RequiredStartGroups` (or one without the optional Region attribute), then the region-agnostic `RequiredStartGroups` is applied to Start.

#### AppendGroup

`AppendGroup` tags specify a group of tiles to append to Start. There's a maximum of two `AppendGroup` tags allowed per `RequiredStartGroups` tag.

For Windows 10 for desktop editions, AppendGroup tags contain `start:Tile`, `start:DesktopApplicationTile`, or `start:SecondaryTile` tags.

You can specify any number of tiles in an `AppendGroup`, but you can't specify a tile with a `Row` attribute greater than one. The Start layout doesn't support overlapping tiles.

#### Specify Start tiles

To pin tiles to Start, partners must use the right tile depending on what you want to pin.

#### Tile size and coordinates

All tile types require a size (`Size`) and coordinates (`Row` and `Column`) attributes, regardless of the tile type that you use when prepinning items to Start.

The following table describes the attributes to specify the size and location for the tile.

| Attribute | Description |
| --- | --- |
| `Size` | Determines how large the tile is.- 1x1 - small tile- 2x2 - medium tile- 4x2 - wide tile- 4x4 - large tile |
| `Row` | Specifies the row where the tile appears. |
| `Column` | Specifies the column where the tile appears. |

For example, a tile with `Size="2x2"`, `Row="2"`, and `Column="2"` results in a tile located at (2,2), where (0,0) is the top-left corner of a group.

#### start:Tile

You can use the `start:Tile` tag to pin a UWP app to Start. You must set the `AppUserModelID` attribute to the application user model ID (AUMID) of the corresponding app.

#### start:DesktopApplicationTile

You can use the `start:DesktopApplicationTile` tag to pin a Windows desktop application to Start. There are two ways you can specify a Windows desktop application:

- Use a path to a shortcut link (.lnk file) to a Windows desktop application.

    Note

    Use `DesktopApplicationID` rather than `DesktopApplicationLinkPath` if the application is installed after the user's first sign-in.

    To pin a Windows desktop application through this method, you must first add the `.lnk` file in the specified location when the device first boots.

    The following example shows how to pin the Command Prompt:

    ```XML
    <start:DesktopApplicationTile
            DesktopApplicationLinkPath="%appdata%\Microsoft\Windows\Start Menu\Programs\System Tools\Command Prompt.lnk"
            Size="2x2"
            Row="0"
            Column="4"/>
    ```

    You must set the `DesktopApplicationLinkPath` attribute to the .lnk file that points to the Windows desktop application. The path also supports environment variables.

    If you're pointing to a third-party Windows desktop application and the layout is being applied before the first boot, you must put the `.lnk` file in a legacy Start Menu directory before first boot. For example, `%APPDATA%\Microsoft\Windows\Start Menu\Programs\` or the all users profile `%ALLUSERSPROFILE%\Microsoft\Windows\Start Menu\Programs\`.
- Use the AUMID, if known. If the Windows desktop application doesn't have one, use the shortcut link option.

Learn how to [Find the Application User Model ID of an installed app](../store/find-aumid).

The following example shows how to pin the File Explorer Windows desktop application:

```XML
  <start:DesktopApplicationTile
        DesktopApplicationID="Microsoft.Windows.Explorer"
        Size="2x2"
        Row="0"
        Column="2"/>
```

You can also use the `start:DesktopApplicationTile` tag as one of the methods for pinning a web link to Start. The other method is to use a Microsoft Edge secondary tile.

To pin a legacy `.url` shortcut to Start, you must create a `.url` file: right-click (or select and hold) on the desktop, select **New** &gt; **Shortcut**, and then type a web URL. You must add this `.url` file in a legacy Start Menu directory before first boot (for example, `%APPDATA%\Microsoft\Windows\Start Menu\Programs\` or the "all users profile" `%ALLUSERSPROFILE%\Microsoft\Windows\Start Menu\Programs\`).

The following example shows how to create a tile of the Web site's URL, which you can treat similarly to a Windows desktop application tile:

```XML
<start:DesktopApplicationTile DesktopApplicationID="http://www.contoso.com/"
Size="2x2"
Row="0"
Column="2"/>
```

Note

`Export-StartLayout` uses `DesktopApplicationLinkPath` for the .url shortcut. You must change `DesktopApplicationLinkPath` to `DesktopApplicationID` and provide the URL.

#### start:SecondaryTile

You can use the `start:SecondaryTile` tag to pin a web link through a Microsoft Edge secondary tile. This method doesn't require more actions compared to the method of using legacy `.url` shortcuts (through the `start:DesktopApplicationTile` tag).

The following example shows how to create a tile of the web site's URL using the Microsoft Edge secondary tile. Replace `<--Microsoft Edge AUMID-->` with the AUMID of Microsoft Edge (learn how to [Find the Application User Model ID of an installed app](../store/find-aumid)):

```XML
<start:SecondaryTile AppUserModelID="<--Microsoft Edge AUMID-->"
TileID="MyWeblinkTile"
Arguments="http://msn.com"
DisplayName="MySite"
Square150x150LogoUri="ms-appx:///Assets/MicrosoftEdgeSquare150x150.png"

Wide310x150LogoUri="ms-appx:///Assets/MicrosoftEdgeWide310x150.png"
ShowNameOnSquare150x150Logo="true"
ShowNameOnWide310x150Logo="false"
BackgroundColor="#FF112233"
Size="2x2"
Row="0"
Column="4" />
```

The following table describes the other attributes that you can use with the `start:SecondaryTile` tag in addition to `Size`, `Row`, and `Column`.

| Attribute | Required/optional | Description |
| --- | --- | --- |
| `AppUserModelID` | Required | Must point to Microsoft Edge. |
| `TileID` | Required | Must uniquely identify your web site tile. |
| `Arguments` | Required | Must contain the URL of your web site. |
| `DisplayName` | Required | Must specify the text that you want users to see. |
| `Square150x150LogoUri` | Required | Specifies the logo to use on the 2x2 tile. |
| `Wide310x150LogoUri` | Optional | Specifies the logo to use on the 4x2 tile. |
| `ShowNameOnSquare150x150Logo` | Optional | Specifies whether the display name appears on the 2x2 tile. The values you can use for this attribute are **true** or **false**. |
| `ShowNameOnWide310x150Logo` | Optional | Specifies whether the display name appears on the 4x2 tile. The values you can use for this attribute are **true** or **false**. |
| `BackgroundColor` | Optional | Specifies the color of the tile. You can specify the value in ARGB hexadecimal (for example, `#FF112233`) or specify `transparent`. |
| `ForegroundText` | Optional | Specifies the color of the foreground text. Set the value to either **light** or **dark**. |

Secondary Microsoft Edge tiles have the same size and location behavior as a Universal Windows app, Windows 8 app, or Windows 8.1 app.

#### AppendOfficeSuite

You can use the `AppendOfficeSuite` tag to add the in-box installed Office suite of apps to Start.

Note

The OEM must have installed Office for this tag to work.

The following example shows how to add the `AppendOfficeSuite` tag to your `LayoutModification.xml` file to append the Office suite to Start:

```XML
<LayoutModificationTemplate
    xmlns="http://schemas.microsoft.com/Start/2014/LayoutModification"
    xmlns:defaultlayout="http://schemas.microsoft.com/Start/2014/FullDefaultLayout"
    xmlns:start="http://schemas.microsoft.com/Start/2014/StartLayout"
    Version="1">
    <AppendOfficeSuite/>
</LayoutModificationTemplate>
```

#### AppendOfficeSuiteChoice

You have two options in this tag:

- `<AppendOfficeSuiteChoice Choice="DesktopBridgeSubscription"/>`
- `<AppendOfficeSuiteChoice Choice="DesktopBridge"/>`

Use `Choice=DesktopBridgeSubscription` on devices that have Office 365 preinstalled. This sets the heading of the Office suite of tiles to `Office 365`, to highlight the Office 365 apps that you've made available on the device.

Use `Choice=DesktopBridge` on devices released with [perpetual licenses for Office](/en-us/archive/blogs/ausoemteam/choosing-the-right-office-version-for-your-customers). This sets the heading of the Office suite of tiles to **Create**.

For more information, see [Customize the Office suite of tiles](/en-us/windows-hardware/customize/desktop/customize-start-layout#customize-the-office-suite-of-tiles).

#### AppendDownloadOfficeTile

You can use the `AppendDownloadOfficeTile` tag to append the Office trial installer to Start. This tag adds the **Download Office** tile to Start and the download tile will appear at the bottom right-hand side of the second group.

Note

The OEM must have installed the Office trial installer for this tag to work.

The following example shows how to add the `AppendDownloadOfficeTile` tag to your LayoutModification.xml file:

```XML
<LayoutModificationTemplate
    xmlns="http://schemas.microsoft.com/Start/2014/LayoutModification"
    xmlns:defaultlayout="http://schemas.microsoft.com/Start/2014/FullDefaultLayout"
    xmlns:start="http://schemas.microsoft.com/Start/2014/StartLayout"
    Version="1">
    <AppendDownloadOfficeTile/>
</LayoutModificationTemplate>
```

#### Configure a partial Start layout

A partial Start layout enables you to add one or more customized tile groups to users' Start screens or menus, while still allowing users to make changes to other parts of the Start layout. All groups that you add are *locked*. This means that users can't change the contents of those tile groups but they can change the location of those groups. Locked groups are identified with an icon, as shown in the following image.

[![Screenshot of the Windows 10 Start menu with partial layout.](images/windows-10-partial-layout.png)](images/windows-10-partial-layout.png#lightbox)

When a partial Start layout is applied for the first time, the new groups are added to the users' existing Start layouts. If an app tile is in both an existing group and in a new locked group, the duplicate app tile is removed from the existing (unlocked) group.

If you apply a partial Start layout to a device with an existing Start layout applied, groups that were added previously are removed, and the groups in the new layout are added.

Note

If you remove the policy setting, the groups remain on the devices but become unlocked.

To configure a partial Start screen layout, modify the `<DefaultLayoutOverride>` element as follows:

```xml
<DefaultLayoutOverride LayoutCustomizationRestrictionType="OnlySpecifiedGroups">
```

::: zone-end

::: zone pivot="windows-11"

You can edit the JSON file to make any modifications to the **Pinned** section of the Start layout. For example, you can change the order of the pinned elements or add new apps.

1. Open the `LayoutModification.json` file in a JSON editor, such as Visual Studio Code or Notepad.
2. The `applyOnce` property is supported starting with Windows 11, version 24H2 with [KB5062660](https://support.microsoft.com/topic/9c5bc200-52b6-4c1a-be70-80df6bbfe9c3), and it's ignored on earlier versions of Windows 11.

    - When set to **true**, the pinned list is applied only once. Users can modify the list afterward, and their changes won't be overwritten on future logins.
    - When set to **false**, the pinned list is reapplied at every login, resetting any user changes.
3. The `pinnedList` property includes all the pins that are applied to the Start layout.

    You can add apps to this section using the following keys in each item of the array.

    | Key | Description |
    | --- | --- |
    | `packagedAppID` | Used for Universal Windows Platform (UWP) apps. To pin a UWP app, use the app's AUMID. |
    | `desktopAppID` | Used for desktop apps. To pin a desktop app, use the app's AUMID. If the app doesn't have an AUMID, use the `desktopAppLink` instead. |
    | `desktopAppLink` | Used for desktop apps that don't have an associated AUMID. To pin this type of app, use the path to the `.lnk` shortcut that points to the app. |
    | `secondaryTile` | Used for Microsoft Edge pinned sites. |

::: zone-end

Learn how to [Find the Application User Model ID of an installed app](../store/find-aumid).

### Deploy the Start layout configuration

The following instructions provide details about how to configure your devices. Select the option that best suits your needs.

::: zone pivot="windows-10"

# [Intune](#tab/intune-10)
To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use one of the following settings:

| Category | Setting name | Value |
| --- | --- | --- |
| **Start** | Start Layout | Content of the XML file |
| **Start** | Start Layout (User) | Content of the XML file |

Assign the policy to a group that contains as members the devices or users that you want to configure.

# [CSP](#tab/csp-10)
You can configure devices using the [Start CSP](/en-us/windows/client-management/mdm/policy-csp-start). Use one of the following settings:

| Setting |
| --- |
| - **OMA-URI:** `./User/Vendor/MSFT/Policy/Config/Start/`[StartLayout](/en-us/windows/client-management/mdm/policy-csp-Start#startlayout) - **Data type:** String - **Value:** content of the XML file |
| - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/Start/`[StartLayout](/en-us/windows/client-management/mdm/policy-csp-Start#startlayout) - **Data type:** String - **Value:** content of the XML file |

# [PPKG](#tab/ppkg-10)
Use the following settings to [create a provisioning package](/en-us/windows/configuration/provisioning-packages/provisioning-create-package):

- **Path:** Policies &gt; Start &gt; StartLayout
- **Value:** content of the XML file

Note

The content of the file must be entered as a single line in the `Value` field. Use a text editor to remove any line breaks from the XML file, usually with a function called *join lines*.

[Apply the provisioning package](/en-us/windows/configuration/provisioning-packages/provisioning-apply-package) to the devices that you want to configure.

### Use Windows Provisioning multivariant support

The Windows Provisioning multivariant capability allows you to declare target conditions that, when met, supply specific customizations for each variant condition. For Start customization, you can create specific layouts for each variant that you have. To do this, create a separate LayoutModification.xml file for each variant that you want to support and then include these in your provisioning package. For more information on how to do this, see [Create a provisioning package with multivariant settings](../provisioning-packages/provisioning-multivariant).

The provisioning engine chooses the right customization file based on the target conditions that were met, adds the file in the location that's specified for the setting, and then uses the specific file to customize Start. To differentiate between layouts, you can add modifiers to the LayoutModification.xml filename such as "LayoutCustomization1". Regardless of the modifier that you use, the provisioning engine always outputs "LayoutCustomization.xml", so that the operating system has a consistent file name against which to query.

For example, if you want to ensure that there's a specific layout for a certain condition, you can:

1. Create a specific layout customization file and then name it LayoutCustomization1.xml.
2. Include the file as part of your provisioning package.
3. Create your multivariant target and reference the XML file within the target condition in the main customization XML file.

The following example shows what the overall customization file might look like with multivariant support for Start:

```XML
<?xml version="1.0" encoding="utf-8"?>
<WindowsCustomizations>
  <PackageConfig xmlns="urn:schemas-Microsoft-com:Windows-ICD-Package-Config.v1.0">
    <ID>{6aaa4dfa-00d7-4aaa-8adf-73c6a7e2501e}</ID>
    <Name>My Provisioning Package</Name>
    <Version>1.0</Version>
    <OwnerType>OEM</OwnerType>
    <Rank>50</Rank>
  </PackageConfig>
  <Settings xmlns="urn:schemas-microsoft-com:windows-provisioning">
    <Customizations>
      <Targets>
        <Target Id="Processor ABC">
          <TargetState>
          <TargetState>
            <Condition Name="ProcessorName" Value="Pattern:.*Celeron.*" />
            <Condition Name="ProcessorType" Value="Pattern:.*I|intel.*" />
          </TargetState>
          </TargetState>
        </Target>
      </Targets>
      <Common>
        <Settings>
          <Policies>
            <AllowBrowser>1</AllowBrowser>
            <AllowCamera>1</AllowCamera>
            <AllowBluetooth>1</AllowBluetooth>
          </Policies>
          <HotSpot>
            <Enabled>1</Enabled>
          </HotSpot>
        </Settings>
      </Common>
      <Variant>
        <TargetRefs>
          <TargetRef Id="Processor ABC" />
        </TargetRefs>
        <Settings>
          <StartLayout>c:\users\<userprofile>\appdata\local\Microsoft\Windows\Shell\LayoutCustomization1.XML</StartLayout>
          <HotSpot>
            <Enabled>1</Enabled>
          </HotSpot>
        </Settings>
      </Variant>
    </Customizations>
  </Settings>
</WindowsCustomizatons>
```

When the condition is met, the provisioning engine takes the XML file and places it in the location that the operating system has set. Then the Start subsystem reads the file and applies the specific customized layout.

Repeat this process for all variants that you want to support so that each variant can have a distinct layout for each of the conditions and targets that need to be supported. For example, if you add a `Language` condition, you can create a Start layout that has its own localized group.

# [GPO](#tab/gpo)
To configure a device with Group Policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a Group Policy Object (GPO) and use one of the following settings:

| Group policy path | Group policy setting | Value |
| --- | --- | --- |
| **Computer Configuration** &gt; **Administrative Templates** &gt; **Start Menu and Taskbar** | Start Layout | Path to the XML file |
| **User Configuration** &gt; **Administrative Templates** &gt; **Start Menu and Taskbar** | Start Layout | Path to the XML file |

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units, [filtered using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29), or [filtered using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

The GPO applies the Start and taskbar layout at the next user sign-in. Each time the user signs in, the timestamp of the .xml file with the Start and taskbar layout is checked. If a newer version of the file is available, the settings in the latest version of the file are applied.

---

Note

You can apply a Start layout to a mounted Windows image, with the PowerShell [Import-StartLayout](/en-us/powershell/module/startlayout/import-startlayout) cmdlet. Don't include XML Prologs like &lt;?xml version="1.0" encoding="utf-8"?&gt; in the Start layout XML file.

::: zone-end

::: zone pivot="windows-11"

# [Intune](#tab/intune-11)
To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use one of the following settings:

| Category | Setting name | Value |
| --- | --- | --- |
| **Start** | Configure Start Pins | Content of the JSON file |
| **Start** | Configure Start Pins (User) | Content of the JSON file |

Assign the policy to a group that contains as members the devices or users that you want to configure.

# [CSP](#tab/csp-11)
You can configure devices using the [Start CSP](/en-us/windows/client-management/mdm/policy-csp-start). Use one of the following settings:

| Setting |
| --- |
| - **OMA-URI:** `./User/Vendor/MSFT/Policy/Config/Start/`[ConfigureStartPins](/en-us/windows/client-management/mdm/policy-csp-Start#configurestartpins) - **Data type:** String - **Value:** content of the JSON file |
| - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/Start/`[ConfigureStartPins](/en-us/windows/client-management/mdm/policy-csp-Start#configurestartpins) - **Data type:** String - **Value:** content of the JSON file |

# [GPO](#tab/gpo-11)
To configure a device with Group Policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a Group Policy Object (GPO) and use one of the following settings:

| Group policy path | Group policy setting | Value |
| --- | --- | --- |
| **Computer Configuration** &gt; **Administrative Templates** &gt; **Start Menu and Taskbar** | Configure Start Pins | Path to the JSON file |
| **User Configuration** &gt; **Administrative Templates** &gt; **Start Menu and Taskbar** | Configure Start Pins | Path to the JSON file |

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units, [filtered using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29), or [filtered using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

Important

This GPO setting is available starting with Windows 11, version 24H2 with [KB5062660](https://support.microsoft.com/topic/9c5bc200-52b6-4c1a-be70-80df6bbfe9c3). It's not available in earlier versions of Windows 11.

# [PPKG](#tab/ppkg-11)
Use the following settings to [create a provisioning package](/en-us/windows/configuration/provisioning-packages/provisioning-create-package):

- **Path:** `Policies/Start/ConfigureStartPins`
- **Value:** content of the JSON file

Note

The content of the file must be entered as a single line in the `Value` field. Use a text editor to remove any line breaks from the JSON file, usually with a function called *join lines*.

[Apply the provisioning package](/en-us/windows/configuration/provisioning-packages/provisioning-apply-package) to the devices that you want to configure.

---

::: zone-end

## User experience

After the settings are applied, sign in to the device. The Start layout that you configured is applied to the Start menu.

::: zone pivot="windows-10"

When a full Start layout is applied using policy settings, users can't pin, unpin, or uninstall apps from Start. Users can view and open all apps in the **All Apps** view, but they can't change the Start layout. When you apply a partial Start layout, the content of the specified tile groups can't be changed. However, users can move the groups and can create and customize their own groups.

::: zone-end

::: zone pivot="windows-11"

When you configure the Start layout using policy settings, you overwrite the entire layout. Users can change the order of the pinned elements, pin, or unpin items. When a user signs in again, the Start layout specified in the policy setting is reapplied, without retaining any user changes.

Starting with Windows 11, version 24H2 with [KB5062660](https://support.microsoft.com/topic/9c5bc200-52b6-4c1a-be70-80df6bbfe9c3), you can configure the Start layout to be applied only once. This allows users to customize the Start layout after the initial application of the policy settings.

::: zone-end

::: zone pivot="windows-10"

[![Screenshot of the Windows 10 Start menu.](images/windows-10.png)](images/windows-10.png#lightbox)

::: zone-end

::: zone pivot="windows-11"

[![Screenshot of the Windows 11 Start menu.](images/windows-11-commercial.png)](images/windows-11-commercial.png#lightbox)

::: zone-end

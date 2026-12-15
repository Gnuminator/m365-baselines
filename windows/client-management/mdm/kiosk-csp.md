---
source: https://learn.microsoft.com/windows/client-management/mdm/kiosk-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "02EB4nTPugQ7lcrB9Hl5n3m1Ak8="
last_modified: Fri, 04 Dec 2026 05:46:46 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/kiosk-csp
sha256: bb5ad10f458b155f2d5237831861b8102dc5a212dbae4868e72fdfbe1625ef05
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Kiosk CSP

![Logo of Windows Insider.](images/insider.png)

Important

This CSP contains some settings that are under development and only applicable for [Windows Insider Preview builds](/en-us/windows-insider/). These settings are subject to change and may have dependencies on other features or services in preview.

The following list shows the Kiosk configuration service provider nodes:

- ./Vendor/MSFT/Kiosk
    - {KioskName}
        - AllAppsFullScreen
        - AllowAnyApp
        - AllowedApps
            - {AppName}
                - AppType
                - AUMID
                - AutoLaunch
                - AutoLaunchArguments
                - DefaultExitAction
                - EdgeKioskIdleTimeoutMinutes
                - EdgeKioskType
                - ExitCodeActions
                    - {ExitCodeAction}
                        - ExitAction
                        - ExitCode
                - IsPrimaryApp
                - Path
                - PrimaryAppArguments
                - StartPinOrder
                - TaskbarPinOrder
                - URL
        - AllowedFileExplorerLocations
            - {AllowedLocation}
                - FileExplorerLocation
        - AssignedAccounts
            - {AccountName}
                - AccountId
                - AccountType
                - AutoLogonAccountDisplayName
        - BreakoutSequence
        - Customizations
            - {Customization}
                - CustomizationName
                - CustomizationValue
        - IsDefaultProfile
        - KioskType
        - ShowTaskbar

## {KioskName}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}
```

This node describes a kiosk profile. A device can have multiple kiosk profiles of different types and lockdown policies.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get, Replace |
| Atomic Required | True |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |

### {KioskName}/AllAppsFullScreen

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllAppsFullScreen
```

Specifies if applications other than the primary app allowed in a Shell Replacement Kiosk should launch in full screen mode.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `bool` |
| Access Type | Add, Delete, Get, Replace |
| Dependency [KioskType is Shell Replacement] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/KioskType` Dependency Allowed Value: `1` Dependency Allowed Value Type: `ENUM` |

**Allowed values**:

| Value | Description |
| --- | --- |
| false | Only the primary application should be run in full screen mode. |
| true | All applications should run in full screen mode. |

### {KioskName}/AllowAnyApp

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowAnyApp
```

Controls if applications outside of the apps listed under AllowedApps are allowed to run in this Shell Replacement Kiosk. If set to false, only the apps listed under AllowedApps may run.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `bool` |
| Access Type | Add, Delete, Get, Replace |
| Dependency [KioskType is Shell Replacement] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/KioskType` Dependency Allowed Value: `1` Dependency Allowed Value Type: `ENUM` |

**Allowed values**:

| Value | Description |
| --- | --- |
| false | Only apps listed under AllowedApps are allowed to run in this Shell Replacement Kiosk. |
| true | Any app can run in this Shell Replacement Kiosk. |

### {KioskName}/AllowedApps

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps
```

Sets the applications that are allowed to run in the kiosk.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Get |

#### {KioskName}/AllowedApps/{AppName}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}
```

An application that's allowed to run in the kiosk.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get, Replace |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |

##### {KioskName}/AllowedApps/{AppName}/AppType

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/AppType
```

Specifies if the application is a classic Win32 app, a modern packaged app, an edge kiosk, or a weblink.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Get, Replace |
| Dependency [KioskType is Shell Replacement] | Dependency Type: `DependsOn` Dependency URI: `Device/Vendor/MSFT/Kiosk/[KioskName]/KioskType` Dependency Allowed Value: `1` Dependency Allowed Value Type: `ENUM` |

**Allowed values**:

| Value | Description |
| --- | --- |
| 1 | Classic Win32 Application. |
| 2 | Modern Packaged Application. |
| 3 | Microsoft Edge Kiosk Application. |
| 4 | Weblink Application. |

##### {KioskName}/AllowedApps/{AppName}/AUMID

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/AUMID
```

The Application User Model ID, aka AUMID, that uniquely identifies a packaged Windows app.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Dependency [AppType is Modern Packaged Application] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/AllowedApps/[AppName]/AppType` Dependency Allowed Value: `2` Dependency Allowed Value Type: `ENUM` |

##### {KioskName}/AllowedApps/{AppName}/AutoLaunch

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/AutoLaunch
```

Indicates whether the application should automatically launch when the user signs in to a Restricted Desktop Experience Kiosk. Only one application can be designated to autolaunch.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `bool` |
| Access Type | Add, Delete, Get, Replace |
| Dependency [KioskType is Restricted Desktop Experience and AppType is not Weblink] | Dependency Type: `DependsOn Not` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/KioskType Vendor/MSFT/Kiosk/[KioskName]/AllowedApps/[AppName]/AppType` Dependency Allowed Value:  Dependency Allowed Value Type: `ENUM ENUM` |

**Allowed values**:

| Value | Description |
| --- | --- |
| false | Application shouldn't automatically launch when the user signs in to a Restricted Desktop Experience Kiosk. |
| true | Application is the primary app that should automatically launch when the user signs in to a Restricted Desktop Experience Kiosk. |

##### {KioskName}/AllowedApps/{AppName}/AutoLaunchArguments

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/AutoLaunchArguments
```

The command-line arguments to pass to the application executable that's set to automatically launch. AutoLaunchArguments are passed to the app as is and the app needs to handle the arguments explicitly. This property is optional.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Dependency [AutoLaunch is enabled for this application] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/AllowedApps/[AppName]/AutoLaunch` Dependency Allowed Value: `true` Dependency Allowed Value Type: `ENUM` |

##### {KioskName}/AllowedApps/{AppName}/DefaultExitAction

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/DefaultExitAction
```

Specifies the default action to take when kiosk application exits. Only applies to the primary application in Shell Replacement Kiosks.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Dependency [Application is Primary App] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/AllowedApps/[AppName]/IsPrimaryApp` Dependency Allowed Value: `true` Dependency Allowed Value Type: `ENUM` |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Restart application. |
| 1 | Shutdown. |
| 2 | Reboot. |
| 3 | Do nothing. |

##### {KioskName}/AllowedApps/{AppName}/EdgeKioskIdleTimeoutMinutes

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/EdgeKioskIdleTimeoutMinutes
```

The time (in minutes) from the last user activity before Microsoft Edge Kiosk mode resets the user's session by restarting the browser.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Allowed Values | Range: `[0-1440]` |
| Dependency [AppType is Edge Kiosk Application] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/AllowedApps/[AppName]/AppType` Dependency Allowed Value: `3` Dependency Allowed Value Type: `ENUM` |

##### {KioskName}/AllowedApps/{AppName}/EdgeKioskType

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/EdgeKioskType
```

The type of Edge Kiosk. 0 maps to a Digital Sign kiosk, and 1 maps to a Public Browsing Kiosk.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Dependency [AppType is Edge Kiosk Application] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/AllowedApps/[AppName]/AppType` Dependency Allowed Value: `3` Dependency Allowed Value Type: `ENUM` |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Digital Sign Kiosk. |
| 1 | Public Browsing Kiosk. |

##### {KioskName}/AllowedApps/{AppName}/ExitCodeActions

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/ExitCodeActions
```

Specifies the actions to take when the kiosk application exits with specific exit codes. Only applies to the primary application in Shell Replacement Kiosks.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |

###### {KioskName}/AllowedApps/{AppName}/ExitCodeActions/{ExitCodeAction}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/ExitCodeActions/{ExitCodeAction}
```

An action to take when an application returns a specific exit code. Only applies to the primary application in Shell Replacement Kiosks.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get, Replace |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |
| Dependency [Application is Primary App] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/AllowedApps/[AppName]/IsPrimaryApp` Dependency Allowed Value: `true` Dependency Allowed Value Type: `ENUM` |

###### {KioskName}/AllowedApps/{AppName}/ExitCodeActions/{ExitCodeAction}/ExitAction

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/ExitCodeActions/{ExitCodeAction}/ExitAction
```

The exit code returned by the application that triggers this ExitCodeAction. Only applies to the primary application in Shell Replacement Kiosks.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Get, Replace |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Restart application. |
| 1 | Shutdown. |
| 2 | Reboot. |
| 3 | Do nothing. |

###### {KioskName}/AllowedApps/{AppName}/ExitCodeActions/{ExitCodeAction}/ExitCode

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/ExitCodeActions/{ExitCodeAction}/ExitCode
```

The exit code under which this ExitCodeAction should be taken. Only applies to the primary application in Shell Replacement Kiosks.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Get, Replace |

##### {KioskName}/AllowedApps/{AppName}/IsPrimaryApp

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/IsPrimaryApp
```

Sets the application as the Primary Application that replaces the Windows desktop. Exactly one application must be designated as the Primary Application in a Shell Replacement Kiosk.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `bool` |
| Access Type | Add, Delete, Get, Replace |
| Dependency [KioskType is Shell Replacement] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/KioskType` Dependency Allowed Value: `1` Dependency Allowed Value Type: `ENUM` |

**Allowed values**:

| Value | Description |
| --- | --- |
| false | Application shouldn't replace the Windows desktop shell. |
| true | Application is the primary app that replaces the Windows desktop shell. |

##### {KioskName}/AllowedApps/{AppName}/Path

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/Path
```

The file system path to the application executable. Accepts paths to the application's binary (.exe) or a shell link (.lnk) that points to the application.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Dependency [AppType is Classic Win32 Application] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/AllowedApps/[AppName]/AppType` Dependency Allowed Value: `1` Dependency Allowed Value Type: `ENUM` |

##### {KioskName}/AllowedApps/{AppName}/PrimaryAppArguments

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/PrimaryAppArguments
```

Specifies the command-line arguments to pass to the primary application when it's launched. Only applies to the primary application in Shell Replacement Kiosks.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Dependency [Application is Primary App] | Dependency Type: `DependsOn Not` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/AllowedApps/[AppName]/IsPrimaryApp Vendor/MSFT/Kiosk/[KioskName]/AllowedApps/[AppName]/AppType` Dependency Allowed Value:  Dependency Allowed Value Type: `ENUM ENUM` |

##### {KioskName}/AllowedApps/{AppName}/StartPinOrder

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/StartPinOrder
```

A number representing the order in which the application should be pinned to the Start menu. Each StartPinOrder value must be unique within a kiosk profile.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Allowed Values | Range: `[1-128]` |
| Dependency [KioskType is Restricted Desktop Experience] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/KioskType` Dependency Allowed Value: `0` Dependency Allowed Value Type: `ENUM` |

##### {KioskName}/AllowedApps/{AppName}/TaskbarPinOrder

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/TaskbarPinOrder
```

A number representing the order in which the application should be pinned to the Taskbar. Each TaskbarPinOrder value must be unique within a kiosk profile.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Allowed Values | Range: `[1-128]` |
| Dependency [KioskType is Restricted Desktop Experience] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/KioskType` Dependency Allowed Value: `0` Dependency Allowed Value Type: `ENUM` |

##### {KioskName}/AllowedApps/{AppName}/URL

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedApps/{AppName}/URL
```

For either the Edge Kiosk or Weblink application types, the URL of the website launched.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Dependency [AppType is Edge Kiosk or Weblink Application] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/AllowedApps/[AppName]/AppType` Dependency Allowed Value: `[3-4]` Dependency Allowed Value Type: `Range` |

### {KioskName}/AllowedFileExplorerLocations

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedFileExplorerLocations
```

Specifies the file explorer locations that the user can access in this kiosk. If no locations are specified under this node, the kiosk won't have access to any file explorer locations.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Get |

#### {KioskName}/AllowedFileExplorerLocations/{AllowedLocation}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedFileExplorerLocations/{AllowedLocation}
```

A file explorer location that the user can access in this kiosk.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get, Replace |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |

##### {KioskName}/AllowedFileExplorerLocations/{AllowedLocation}/FileExplorerLocation

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AllowedFileExplorerLocations/{AllowedLocation}/FileExplorerLocation
```

The file explorer location to allow access to.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

**Allowed values**:

| Value | Description |
| --- | --- |
| All | Allow all file explorer locations. |
| Downloads | Downloads. |
| RemovableDrives | Removable storage drives. |
| Desktop | Desktop. |
| Documents | Documents. |
| Pictures | Pictures. |
| Music | Music. |
| Videos | Videos. |
| Profile | Profile. |
| Network | Network. |
| ThisPC | This PC, which includes all drives and folders on the system. |

### {KioskName}/AssignedAccounts

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AssignedAccounts
```

Specifies the accounts (users or groups) that are assigned to this kiosk profile.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Get |

#### {KioskName}/AssignedAccounts/{AccountName}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AssignedAccounts/{AccountName}
```

An account (user or group) that should be assigned to this kiosk profile. Accounts must be created before the kiosk has been configured. Each account can be assigned to only one kiosk profile.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get, Replace |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |

##### {KioskName}/AssignedAccounts/{AccountName}/AccountId

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AssignedAccounts/{AccountName}/AccountId
```

The name or GUID for the account. Local users are specified by the username. ActiveDirectory users are specified by the format domain\username. Entra users are specified by the format AzureAD{UPN} where the UPN is the Microsoft Entra user principal name. Local groups are specified by group name. Active Directory groups are specified by the format domain\groupname. Entra groups are specified by the object ID of the Microsoft Entra Group, which can be found in the Microsoft Entra admin center.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Dependency [AccountType is not AutoLogonAccount] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/AssignedAccounts/[AccountName]/AccountType` Dependency Allowed Value: `[1,6]` Dependency Allowed Value Type: `ENUM` |

##### {KioskName}/AssignedAccounts/{AccountName}/AccountType

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AssignedAccounts/{AccountName}/AccountType
```

The type of account to assign to this kiosk profile. Accounts can be users or groups.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Get, Replace |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | An AutoLogon user account, a special user created and managed by the kiosk feature that automatically logs on when the device boots. Only one AutoLogonAccount is allowed per device. |
| 1 | A local user. |
| 2 | An Active Directory user. |
| 3 | A Microsoft Entra user. |
| 4 | A local group. |
| 5 | An Active Directory group. |
| 6 | A Microsoft Entra group. |

##### {KioskName}/AssignedAccounts/{AccountName}/AutoLogonAccountDisplayName

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/AssignedAccounts/{AccountName}/AutoLogonAccountDisplayName
```

The display name of the AutoLogon account shown on the Lock screen.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Dependency [AccountType is AutoLogonAccount] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/AssignedAccounts/[AccountName]/AccountType` Dependency Allowed Value: `0` Dependency Allowed Value Type: `ENUM` |

### {KioskName}/BreakoutSequence

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/BreakoutSequence
```

Specifies the key sequence that allows users to exit a Shell Replacement kiosk. By default, users can press Ctrl+Alt+Del to exit Shell Replacement kiosks. A key sequence is specified as one or more modifier keys (Ctrl, Alt, Shift) followed by a non-modifier key. Each key is separated by a +. For example: Ctrl+A.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Dependency [KioskType is Shell Replacement] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/KioskType` Dependency Allowed Value: `1` Dependency Allowed Value Type: `ENUM` |

### {KioskName}/Customizations

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/Customizations
```

Specifies the user experience customizations for the kiosk profile.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Get |

#### {KioskName}/Customizations/{Customization}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/Customizations/{Customization}
```

A customization for the kiosk profile.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get, Replace |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |

##### {KioskName}/Customizations/{Customization}/CustomizationName

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/Customizations/{Customization}/CustomizationName
```

The name of the customization. This must match one of the documented Kiosk user experience customization names.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Get, Replace |

##### {KioskName}/Customizations/{Customization}/CustomizationValue

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/Customizations/{Customization}/CustomizationValue
```

If applicable, the value to set the customization to.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

### {KioskName}/IsDefaultProfile

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/IsDefaultProfile
```

Specifies if this kiosk should be the default profile for all users on the device. If enabled, any user that isn't assigned a specific kiosk profile will use this one as the default.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `bool` |
| Access Type | Add, Get, Replace |

**Allowed values**:

| Value | Description |
| --- | --- |
| false | Don't set as the default kiosk profile. |
| true | Set as the default kiosk profile. |

### {KioskName}/KioskType

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/KioskType
```

Configures the kiosk to either keep the Windows desktop but restrict the user experience, or to replace the Windows desktop with an alternate primary app experience.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Restricted Desktop Experience. |
| 1 | Shell Replacement. |

### {KioskName}/ShowTaskbar

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Vendor/MSFT/Kiosk/{KioskName}/ShowTaskbar
```

Specifies if the Taskbar should be shown or automatically hidden in a Restricted Experience Kiosk.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `bool` |
| Access Type | Add, Delete, Get, Replace |
| Dependency [KioskType is Restricted Experience] | Dependency Type: `DependsOn` Dependency URI: `Vendor/MSFT/Kiosk/[KioskName]/KioskType` Dependency Allowed Value: `0` Dependency Allowed Value Type: `ENUM` |

**Allowed values**:

| Value | Description |
| --- | --- |
| false | Automatically hide the taskbar. |
| true | Show the taskbar. |

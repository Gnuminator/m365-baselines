---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-notifications
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "d/GZ6CL5anEFEGxWIHeA/edM4lQ="
last_modified: Fri, 04 Dec 2026 05:45:20 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-notifications
sha256: 78a35a1b2d3524d626d8e5f6d242745ab2215df6289287f07cede5b93cfdeaab
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Notifications Policy CSP

## DisableAccountNotifications

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 24H2 [10.0.26100] and later |

```User
./User/Vendor/MSFT/Policy/Config/Notifications/DisableAccountNotifications
```

This policy allows you to prevent Windows from displaying notifications to Microsoft account (MSA) and local users in Start (user tile).

Notifications include getting users to: reauthenticate; backup their device; manage cloud storage quotas as well as manage their Microsoft 365 or XBOX subscription.

- If you enable this policy setting, Windows won't send account related notifications for local and MSA users to the user tile in Start.
- If you disable or don't configure this policy setting, Windows will send account related notifications for local and MSA users to the user tile in Start.

No reboots or service restarts are required for this policy setting to take effect.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Disabled. |
| 1 | Enabled. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | DisableAccountNotifications |
| Friendly Name | Turn off account notifications in Start |
| Location | User Configuration |
| Path | Windows Components &gt; Account Notifications |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows\CurrentVersion\AccountNotifications |
| Registry Value Name | DisableAccountNotifications |
| ADMX File Name | AccountNotifications.admx |

## DisallowCloudNotification

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1803 [10.0.17134] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Notifications/DisallowCloudNotification
```

This policy setting blocks applications from using the network to send notifications to update tiles, tile badges, toast, or raw notifications. This policy setting turns off the connection between Windows and the Windows Push Notification Service (WNS). This policy setting also stops applications from being able to poll application services to update tiles.

- If you enable this policy setting, applications and system features won't be able receive notifications from the network from WNS or via notification polling APIs.
- If you enable this policy setting, notifications can still be raised by applications running on the machine via local API calls from within the application.
- If you disable or don't configure this policy setting, the client computer will connect to WNS at user login and applications will be allowed to poll for tile notification updates in the background.

No reboots or service restarts are required for this policy setting to take effect.

For more information on application services to update tiles, see [Periodic notification overview](/en-us/windows/apps/design/shell/tiles-and-notifications/periodic-notification-overview).

Warning

This policy is designed for zero exhaust. This policy may cause some MDM processes to break. The MDM server uses WNS notifications to send real time tasks to the device. Some example tasks include remote wipe, unenroll, remote find, and mandatory app installation. When this policy is set to disallow WNS, those real time processes will no longer work. Some time-sensitive actions also won't work, such as remote wipe or unenrollment. You would use these time-sensitive actions when the device is stolen or compromised.

To validate the configuration:

1. Enable this policy.
2. Restart the computer.
3. Make sure that you can't receive a notification from an app like Facebook when the app isn't running.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Enable cloud notification. |
| 1 | Disable cloud notification. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | NoCloudNotification |
| Friendly Name | Turn off notifications network usage |
| Location | Computer Configuration |
| Path | Start Menu and Taskbar &gt; Notifications |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows\CurrentVersion\PushNotifications |
| Registry Value Name | NoCloudApplicationNotification |
| ADMX File Name | WPN.admx |

## DisallowNotificationMirroring

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1607 [10.0.14393] and later |

```User
./User/Vendor/MSFT/Policy/Config/Notifications/DisallowNotificationMirroring
```

This policy setting turns off notification mirroring.

- If you enable this policy setting, notifications from applications and system won't be mirrored to your other devices.
- If you disable or don't configure this policy setting, notifications will be mirrored, and can be turned off by the administrator or user.

No reboots or service restarts are required for this policy setting to take effect.

This feature can be turned off by apps that don't want to participate in notification mirroring. This feature can also be turned off by the user in the Cortana settings page.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Enable notification mirroring. |
| 1 | Disable notification mirroring. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | NoNotificationMirroring |
| Friendly Name | Turn off notification mirroring |
| Location | User Configuration |
| Path | Start Menu and Taskbar &gt; Notifications |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows\CurrentVersion\PushNotifications |
| Registry Value Name | DisallowNotificationMirroring |
| ADMX File Name | WPN.admx |

## DisallowTileNotification

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1803 [10.0.17134] and later |

```User
./User/Vendor/MSFT/Policy/Config/Notifications/DisallowTileNotification
```

This policy setting turns off tile notifications.

- If you enable this policy setting, applications and system features won't be able to update their tiles and tile badges in the Start screen.
- If you disable or don't configure this policy setting, tile and badge notifications are enabled and can be turned off by the administrator or user.

No reboots or service restarts are required for this policy setting to take effect.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Disabled. |
| 1 | Enabled. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | NoTileNotification |
| Friendly Name | Turn off tile notifications |
| Location | User Configuration |
| Path | Start Menu and Taskbar &gt; Notifications |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows\CurrentVersion\PushNotifications |
| Registry Value Name | NoTileApplicationNotification |
| ADMX File Name | WPN.admx |

## EnableExpandedToastNotifications

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 [10.0.19041.1620] and later |

```User
./User/Vendor/MSFT/Policy/Config/Notifications/EnableExpandedToastNotifications
```

This policy setting turns on multiple expanded toast notifications in action center.

- If you enable this policy setting, the first three notifications of each application will be expanded by default in action center.
- If you disable or don't configure this policy setting, only the first notification of each application will be expanded by default in action center.

Windows 10 only. This will be immediately deprecated for Windows 11.

No reboots or service restarts are required for this policy setting to take effect.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Disable multiple expanded toasts in action center. |
| 1 | Enable multiple expanded toasts in action center. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | ExpandedToastNotifications |
| Friendly Name | Turn on multiple expanded toast notifications in action center |
| Location | User Configuration |
| Path | Start Menu and Taskbar &gt; Notifications |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows\CurrentVersion\PushNotifications |
| Registry Value Name | EnableExpandedToastNotifications |
| ADMX File Name | WPN.admx |

## WnsEndpoint

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Notifications/WnsEndpoint
```

This policy sets a special WNS FQDN for specific environments.

This policy setting determines which Windows Notification Service (WNS) endpoint will be used to connect for Windows push notifications.

If you disable or don't configure this setting, the push notifications will connect to the default endpoint of `client.wns.windows.com`.

Note

Make sure the proper WNS FQDNs, VIPs, IPs and ports are also allowed through the firewall.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | WnsEndpoint\_Policy |
| Friendly Name | Enables group policy for the WNS FQDN |
| Element Name | FQDN for WNS. |
| Location | Computer Configuration |
| Path | Start Menu and Taskbar &gt; Notifications |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows\CurrentVersion\PushNotifications |
| ADMX File Name | WPN.admx |

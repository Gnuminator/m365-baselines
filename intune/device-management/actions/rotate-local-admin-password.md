---
source: https://learn.microsoft.com/intune/device-management/actions/rotate-local-admin-password
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "lmYpuxAI9iZmAiLYr9cSFLUclW0="
last_modified: Fri, 04 Dec 2026 08:29:26 GMT
learn_updated_at: 2026-09-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-management/actions/rotate-local-admin-password
sha256: b721600daa070e183bbd88ccbd63b980bc291a183a3244e1bd1e26228ee3d6c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Device Action: Rotate local admin password - Microsoft Intune

The *rotate local admin password* action in Microsoft Intune lets IT admins manually rotate the password of a device's local administrator account. This helps improve security by refreshing credentials outside the scheduled rotation defined by the Microsoft Local Administrator Password Solution (LAPS). It's especially useful when responding to potential compromise, conducting audits, or resetting access during support scenarios.

## Prerequisites

![](../../media/icons/16/devices.svg)**Device platform requirements**

>
> This action supports the following platforms:
>
> - macOS [enrolled via Automated Device Enrollment (ADE)](../../device-enrollment/apple/setup-automated-macos)
> - Windows (corporate-owned)
>

![](../../media/icons/16/configuration.svg)**Device configuration requirements**

::: zone pivot="windows"

>
> To use this action, make sure devices meet the following requirements:
>
> - Are Microsoft Entra joined or Hybrid Entra joined.
> - Have Windows LAPS configured and actively backing up the local admin password to Microsoft Entra ID.
>
>
> For more information, see [What is Windows LAPS?](/en-us/windows-server/identity/laps/laps-overview).

::: zone-end

::: zone pivot="macos"

>
> To use this action, make sure devices meet the following requirements:
>
> - The local admin account must be configured in the ADE profile before enrollment.
>
>
> For more information, see [Configure support for macOS ADE local account with LAPS](../../device-security/laps/setup-macos).

::: zone-end

![](../../media/icons/16/rbac.svg)**Roles requirements**

>
> To run this action, use an account with at least one of the following roles:
>
> - [Custom role](/en-us/intune/fundamentals/role-based-access-control/create-custom-role) that includes:
>     - The permission **Remote tasks/Rotate Local Admin Password**
>     - Permissions that provide visibility into and access to managed devices in Intune (for example, Organization/Read, Managed devices/Read)
>

## How to rotate the local admin password from the Intune admin center

1. In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select [**Devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/overview) &gt; [**All devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/allDevices).
2. From the devices list, select a device.
3. At the top of the device overview pane, find the row of action icons. Select **Secure** &gt; **Rotate Local admin password**.

## Reference links

- Microsoft Graph API: [rotatelocaladminpassword action](/en-us/graph/api/intune-devices-manageddevice-rotatelocaladminpassword)

::: zone pivot="windows"

- Configuration service provider (CSP) used to initiate the action: [LAPS CSP](/en-us/windows/client-management/mdm/laps-csp)

::: zone-end

- [Manually rotate passwords with Windows LAPS](../../device-security/laps/deploy-policy#manually-rotate-passwords)

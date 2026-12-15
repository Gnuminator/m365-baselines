---
source: https://learn.microsoft.com/intune/device-configuration/templates/ref-edition-upgrade-settings-windows
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "ignWW4HBWK++esPBxYFkfYTRW54="
last_modified: Fri, 04 Dec 2026 21:45:06 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-configuration/templates/ref-edition-upgrade-settings-windows
sha256: c1e85e02dec07286147f6fead92c31b2dde5bb5a934d17082f3103ae6397f080
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows upgrade and S mode settings in Microsoft Intune - Microsoft Intune

Note

Intune might support more settings than the settings listed in this article. Not all settings are documented, and won't be documented. To see the settings you can configure, create a device configuration policy, and select **Settings catalog**. For more information, go to [settings catalog](../settings-catalog/).

Microsoft Intune includes many settings to help manage and protect your devices. This article describes some of the settings to upgrade Windows client editions, or switch out of S mode on Windows devices. Create these settings in an upgrade configuration profile in Intune and assign or deploy the profile to devices.

As part of your mobile device management (MDM) solution, use these settings to control the Windows client edition and Windows 10 S mode options for your Windows devices.

For more information on this feature, see [Upgrade Windows editions or enable S mode](configure-edition-upgrade-windows).

For information on other options to upgrade Windows editions, see [Windows edition upgrade](/en-us/windows/deployment/upgrade/windows-10-edition-upgrades).

## Prerequisites

![](../../media/icons/16/devices.svg)**Device platform requirements**

>
> This feature supports the following platform:
>
> - Windows
>

![](../../media/icons/16/rbac.svg)**Roles requirements**

>
> To configure this policy and start collecting inventory data from devices, use an account with at least one of the following roles:
>
> - Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) with an account that has the **[Policy and Profile Manager](../../fundamentals/role-based-access-control/ref-built-in-roles#policy-and-profile-manager)** built-in role. For more information on the built-in roles, go to [Role-based access control for Microsoft Intune](../../fundamentals/role-based-access-control/overview).
>

![](../../media/icons/16/configuration.svg)**Device configuration requirements**

>
> - Create a [Windows edition upgrade and mode switch device configuration profile](configure-edition-upgrade-windows#create-the-profile).
>

## Edition upgrade

- **Edition to upgrade to**: Select the Windows edition that you want to upgrade to. The devices targeted by this policy upgrade to the edition you choose. When set to **Not configuration**, Intune doesn't change or update this setting.
- **Product Key**: Enter the product key that you received from Microsoft. After you create the policy with the product key, you can't update the key. For security reasons, the key is hidden. To change the product key, enter the entire key again.
- **License File**: For **Windows Holographic for Business**, browse and select the license file you received from Microsoft. This license file includes license information for the editions you're upgrading the devices to.

## Mode switch

- **Switch out of S mode**: Switches the device out of S mode. Your options:

    - **No configuration**: Intune doesn't change or update this setting. By default, the S mode device might stay in S mode. User can switch the device out of S mode.
    - **Keep in S mode**: Prevents users from switching the device out of S mode.
    - **Switch**: Allows users to switch the device out of S mode.

---
source: https://learn.microsoft.com/windows/configuration/windows-backup/policy-settings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nwOyrVo9EC+Eouz+7PcGQvvLnrg="
last_modified: Fri, 04 Dec 2026 03:37:32 GMT
learn_updated_at: 2026-09-29T20:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/windows-backup/policy-settings
sha256: 697994d665db745d14c3bcc61ca0c9cb2aa65e5407f376fe8d8138b40ce5df35
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# List of the Policy Settings To Configure Windows settings backup and restore

This reference article outlines the policy settings available for customizing the synchronization options used by Windows settings backup and restore.

These settings control the options exposed in the Settings app under **Account** &gt; **Windows backup**.

[![Screenshot of Settings showing the areas that are backed up and synchronized.](images/settings.png)](images/settings.png#lightbox)

To configure the backup options, here are the policy settings you can use. The values specified in the tables are just provided as examples.

## Do not sync

Prevent syncing to and from this PC. This turns off and disables the **Remember my preferences** switch on the **Accounts** &gt; **Windows backup** page in Settings.

- If you enable this policy setting, **Remember my preferences** is turned off, and none of the preferences are synced on this PC.
    - Use the option **Allow users to turn syncing on** so that syncing it turned off by default but not disabled.
- If you don't set or disable this setting, **Remember my preferences** is on by default and configurable by the user.

| - | Path | Value |
| --- | --- | --- |
| **CSP** | - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/ADMX_SettingSync/`[DisableSettingSync](/en-us/windows/client-management/mdm/policy-csp-admx-settingsync#DisableSettingSync) | `<enabled/><data id="CheckBox_UserOverride" value="true" />` |
| **GPO** | - **Computer Configuration** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Sync your settings** &gt; **Do not sync** | Disabled |

## Do not sync accessibility settings

Prevent the **Accessibility** group from syncing to and from this PC. This turns off and disables the **Accessibility** option on the **Accounts** &gt; **Windows backup** page in Settings.

- If you enable this policy setting, the **Accessibility** group is not synced on this PC.
    - Use the option **Allow users to turn accessibility syncing on** so that syncing it turned off by default but not disabled.
- If you don't set or disable this setting, syncing of the **Accessibility** group is on by default and configurable by the user.

| - | Path | Value |
| --- | --- | --- |
| **CSP** | - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/SettingsSync/`[DisableAccessibilitySettingSync](/en-us/windows/client-management/mdm/policy-csp-settingssync#DisableAccessibilitySettingSync) | `<enabled/><data id="CheckBox_UserOverride" value="true" />` |
| **GPO** | - **Computer Configuration** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Sync your settings** &gt; **Do not sync accessibility settings** | Disabled |

## Do not sync apps

Prevent the **Apps** group from syncing to and from this PC. This turns off and disables the **Remember my apps** option on the **Accounts** &gt; **Windows backup** page in Settings.

- If you enable this policy setting, the **Apps** group isn't synced on this PC.
    - Use the option **Allow users to turn app syncing on** so that syncing it turned off by default but not disabled.
- If you don't set or disable this setting, syncing of the **Apps** group is on by default and configurable by the user.

Note

Enabling this policy does not disable the option to restore backups that were already created.

| - | Path | Value |
| --- | --- | --- |
| **CSP** | - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/ADMX_SettingSync/`[DisableApplicationSettingSync](/en-us/windows/client-management/mdm/policy-csp-admx-settingsync#DisableApplicationSettingSync) | `<enabled/><data id="CheckBox_UserOverride" value="true" />` |
| **GPO** | - **Computer Configuration** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Sync your settings** &gt; **Do not sync Apps** | Disabled |

## Don't sync passwords

Prevent the **Accounts, WiFi networks and passwords** group from syncing to and from this PC. This turns off and disables the **Accounts, WiFi networks and passwords** option on the **Accounts** &gt; **Windows backup** page in Settings.

- If you enable this policy setting, the **Accounts, WiFi networks and passwords** group isn't synced on this PC.
    - Use the option **Allow users to turn "password" syncing on** so that syncing it turned off by default but not disabled.
- If you don't set or disable this setting, syncing of the **Accounts, WiFi networks and passwords** group is on by default and configurable by the user.

| - | Path | Value |
| --- | --- | --- |
| **CSP** | - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/ADMX_SettingSync/`[DisableCredentialsSettingSync](/en-us/windows/client-management/mdm/policy-csp-admx-settingsync#DisableCredentialsSettingSync) | `<enabled/><data id="CheckBox_UserOverride" value="true" />` |
| **GPO** | - **Computer Configuration** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Sync your settings** &gt; **Do not sync passwords** | Disabled |

## Don't sync personalize

Prevent the **Personalization** group from syncing to and from this PC. This turns off and disables the **Personalization** option on the **Accounts** &gt; **Windows backup** page in Settings.

- If you enable this policy setting, the **Personalization** group isn't synced on this PC.
    - Use the option **Allow users to turn "personalize" syncing on** so that syncing it turned off by default but not disabled.
- If you don't set or disable this setting, **Personalization** is on by default and configurable by the user.

| - | Path | Value |
| --- | --- | --- |
| **CSP** | - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/ADMX_SettingSync/`[DisablePersonalizationSettingSync](/en-us/windows/client-management/mdm/policy-csp-admx-settingsync#DisablePersonalizationSettingSync) | `<enabled/><data id="CheckBox_UserOverride" value="true" />` |
| **GPO** | - **Computer Configuration** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Sync your settings** &gt; **Do not sync personalize** | Disabled |

## Do not sync language preferences settings

Prevent the **Language preferences and dictionary** group from syncing to and from this PC. This turns off and disables the **Language preferences and dictionary** option on the **Accounts** &gt; **Windows backup** page in Settings.

- If you enable this policy setting, the **Language preferences and dictionary** group is not synced on this PC.
    - Use the option **Allow users to turn language preferences syncing on** so that syncing it turned off by default but not disabled.
- If you don't set or disable this setting, syncing of the **Language preferences and dictionary** group is on by default and configurable by the user.

| - | Path | Value |
| --- | --- | --- |
| **CSP** | - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/SettingsSync/`[DisableLanguageSettingSync](/en-us/windows/client-management/mdm/policy-csp-settingssync#DisableLanguageSettingSync) | `<enabled/><data id="CheckBox_UserOverride" value="true" />` |
| **GPO** | - **Computer Configuration** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Sync your settings** &gt; **Do not sync language preferences settings** | Disabled |

## Do not sync other Windows settings

Prevent the **Other Windows settings** group from syncing to and from this PC. This turns off and disables the **Other Windows settings** option on the **Accounts** &gt; **Windows backup** page in Settings.

- If you enable this policy setting, the **Other Windows settings** group is not synced on this PC.
    - Use the option **Allow users to turn on "other Windows settings" syncing on** so that syncing it turned off by default but not disabled.
- If you don't set or disable this setting, syncing of the **Other Windows settings** group is on by default and configurable by the user.

| - | Path | Value |
| --- | --- | --- |
| **CSP** | - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/ADMX_SettingSync/`[DisableWindowsSettingSync](/en-us/windows/client-management/mdm/policy-csp-admx-settingsync#DisableWindowsSettingSync) | `<enabled/><data id="CheckBox_UserOverride" value="true" />` |
| **GPO** | - **Computer Configuration** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Sync your settings** &gt; **Do not sync other Windows settings** | Disabled |

---
source: https://learn.microsoft.com/windows/client-management/mdm/bitlocker-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "BwtdB/LXlnUZ41uC+ykit3AqzWY="
last_modified: Mon, 07 Dec 2026 08:04:17 GMT
learn_updated_at: 2026-12-07T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/bitlocker-csp
sha256: 40b221b1ac0c1d694d72c2fdc31ea1c9781a9e21a00d3d7f25547fc02d1261b4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# BitLocker CSP

Tip

This CSP contains ADMX-backed policies which require a special SyncML format to enable or disable. You must specify the data type in the SyncML as `<Format>chr</Format>`. For details, see [Understanding ADMX-backed policies](../understanding-admx-backed-policies).

The payload of the SyncML must be XML-encoded; for this XML encoding, there are a variety of online encoders that you can use. To avoid encoding the payload, you can use CDATA if your MDM supports it. For more information, see [CDATA Sections](http://www.w3.org/TR/REC-xml/#sec-cdata-sect).

The BitLocker configuration service provider (CSP) is used by the enterprise to manage encryption of PCs and devices. This CSP was added in Windows 10, version 1703. Starting in Windows 10, version 1809, it's also supported in Windows 10 Pro.

Note

To manage BitLocker through CSP except to enable and disable it using the `RequireDeviceEncryption` policy, one of the following licenses must be assigned to your users regardless of your management platform:

- Windows 10/11 Enterprise E3 or E5 (included in Microsoft 365 F3, E3, and E5).
- Windows 10/11 Enterprise A3 or A5 (included in Microsoft 365 A3 and A5).

A `Get` operation on any of the settings, except for `RequireDeviceEncryption` and `RequireStorageCardEncryption`, returns the setting configured by the admin.

For RequireDeviceEncryption and RequireStorageCardEncryption, the Get operation returns the actual status of enforcement to the admin, such as if Trusted Platform Module (TPM) protection is required and if encryption is required. And if the device has BitLocker enabled but with password protector, the status reported is 0. A Get operation on RequireDeviceEncryption doesn't verify that a minimum PIN length is enforced (SystemDrivesMinimumPINLength).

Note

- Settings are enforced only at the time encryption is started. Encryption isn't restarted with settings changes.
- You must send all the settings together in a single SyncML to be effective.

The following list shows the BitLocker configuration service provider nodes:

- ./Device/Vendor/MSFT/BitLocker
    - AllowStandardUserEncryption
    - AllowWarningForOtherDiskEncryption
    - ConfigureRecoveryPasswordRotation
    - EncryptionMethodByDriveType
    - FixedDrivesConfigureStrongerCryptoProtection
    - FixedDrivesEncryptionType
    - FixedDrivesRecoveryOptions
    - FixedDrivesRequireEncryption
    - IdentificationField
    - RemovableDrivesConfigureBDE
    - RemovableDrivesConfigureStrongerCryptoProtection
    - RemovableDrivesEncryptionType
    - RemovableDrivesExcludedFromEncryption
    - RemovableDrivesRequireEncryption
    - RequireDeviceEncryption
    - RequireStorageCardEncryption
    - RotateRecoveryPasswords
    - Status
        - DeviceEncryptionStatus
        - RemovableDrivesEncryptionStatus
        - RotateRecoveryPasswordsRequestID
        - RotateRecoveryPasswordsStatus
    - SystemDriveConfigureStrongerCryptoProtection
    - SystemDrivesDisallowStandardUsersCanChangePIN
    - SystemDrivesEnablePrebootInputProtectorsOnSlates
    - SystemDrivesEnablePreBootPinExceptionOnDECapableDevice
    - SystemDrivesEncryptionType
    - SystemDrivesEnhancedPIN
    - SystemDrivesMinimumPINLength
    - SystemDrivesRecoveryMessage
    - SystemDrivesRecoveryOptions
    - SystemDrivesRequireStartupAuthentication

## AllowStandardUserEncryption

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1809 [10.0.17763] and later |

```Device
./Device/Vendor/MSFT/BitLocker/AllowStandardUserEncryption
```

Allows Admin to enforce "RequireDeviceEncryption" policy for scenarios where policy is pushed while current logged-on user is non-admin/standard user.

"AllowStandardUserEncryption" policy is tied to "AllowWarningForOtherDiskEncryption" policy being set to "0", i.e, Silent encryption is enforced.

If "AllowWarningForOtherDiskEncryption" isn't set, or is set to "1", "RequireDeviceEncryption" policy won't try to encrypt drive(s) if a standard user is the current logged-on user in the system.

The expected values for this policy are:

1 = "RequireDeviceEncryption" policy will try to enable encryption on all fixed drives even if a current logged in user is standard user.

0 = This is the default, when the policy isn't set. If current logged-on user is a standard user, "RequireDeviceEncryption" policy won't try to enable encryption on any drive.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |
| Dependency [AllowWarningForOtherDiskEncryptionDependency] | Dependency Type: `DependsOn` Dependency URI: `Device/Vendor/MSFT/Bitlocker/AllowWarningForOtherDiskEncryption` Dependency Allowed Value: `[0]` Dependency Allowed Value Type: `Range` |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | This is the default, when the policy isn't set. If current logged-on user is a standard user, "RequireDeviceEncryption" policy won't try to enable encryption on any drive. |
| 1 | "RequireDeviceEncryption" policy will try to enable encryption on all fixed drives even if a current logged in user is standard user. |

**Example**:

To disable this policy, use the following SyncML:

```xml
<Replace>
 <CmdID>111</CmdID>
   <Item>
     <Target>
         <LocURI>./Device/Vendor/MSFT/BitLocker/AllowStandardUserEncryption</LocURI>
     </Target>
     <Meta>
         <Format xmlns="syncml:metinf">int</Format>
     </Meta>
     <Data>0</Data>
   </Item>
 </Replace>
```

## AllowWarningForOtherDiskEncryption

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/BitLocker/AllowWarningForOtherDiskEncryption
```

Allows Admin to disable all UI (notification for encryption and warning prompt for other disk encryption) and turn on encryption on the user machines silently.

Warning

When you enable BitLocker on a device with third party encryption, it may render the device unusable and will require reinstallation of Windows.

Note

This policy takes effect only if "RequireDeviceEncryption" policy is set to 1.

The expected values for this policy are:

1 = This is the default, when the policy isn't set. Warning prompt and encryption notification is allowed.

0 = Disables the warning prompt and encryption notification. Starting in Windows 10, next major update, the value 0 only takes effect on Entra ID joined devices.

Windows will attempt to silently enable BitLocker for value 0.

Note

When you disable the warning prompt, the OS drive's recovery key backs up to the user's Microsoft Entra account. When you allow the warning prompt, the user who receives the prompt can select where to back up the OS drive's recovery key.

The endpoint for a fixed data drive's backup is chosen in the following order:

1. The user's Windows Server Active Directory Domain Services account.
2. The user's Microsoft Entra account.
3. The user's personal OneDrive (MDM/MAM only).

Encryption waits until one of these three locations backs up successfully.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Disables the warning prompt. Starting in Windows 10, version 1803, the value 0 can only be set for Entra ID joined devices. Windows will attempt to silently enable BitLocker for value 0. |
| 1 (Default) | Warning prompt allowed. |

**Example**:

```xml
<Replace>
    <CmdID>110</CmdID>
    <Item>
        <Target>
            <LocURI>./Device/Vendor/MSFT/BitLocker/AllowWarningForOtherDiskEncryption</LocURI>
        </Target>
        <Meta>
            <Format xmlns="syncml:metinf">int</Format>
        <Data>0</Data>
    </Item>
</Replace>
```

## ConfigureRecoveryPasswordRotation

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1909 [10.0.18363] and later |

```Device
./Device/Vendor/MSFT/BitLocker/ConfigureRecoveryPasswordRotation
```

Allows Admin to configure Numeric Recovery Password Rotation upon use for OS and fixed drives on Entra ID and hybrid domain joined devices.

When not configured, Rotation is turned on by default for Entra ID only and off on hybrid. The Policy will be effective only when Active Directory back up for recovery password is configured to required.

For OS drive: Turn on "Do not enable BitLocker until recovery information is stored to AD DS for operating system drives".

For Fixed drives: Turn on "Do not enable BitLocker until recovery information is stored to AD DS for fixed data drives".

Supported Values: 0 - Numeric Recovery Passwords rotation OFF.

1 - Numeric Recovery Passwords Rotation upon use ON for Entra ID joined devices. Default value 2 - Numeric Recovery Passwords Rotation upon use ON for both Entra ID and hybrid devices.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Refresh off (default). |
| 1 | Refresh on for Entra ID-joined devices. |
| 2 | Refresh on for both Entra ID-joined and hybrid-joined devices. |

## EncryptionMethodByDriveType

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/BitLocker/EncryptionMethodByDriveType
```

This policy setting configures whether BitLocker protection is required for a computer to be able to write data to a removable data drive.

- If you enable this policy setting, all removable data drives that aren't BitLocker-protected will be mounted as read-only. If the drive is protected by BitLocker, it will be mounted with read and write access.

If the "Deny write access to devices configured in another organization" option is selected, only drives with identification fields matching the computer's identification fields will be given write access. When a removable data drive is accessed it will be checked for valid identification field and allowed identification fields. These fields are defined by the "Provide the unique identifiers for your organization" policy setting.

- If you disable or don't configure this policy setting, all removable data drives on the computer will be mounted with read and write access.

Note

This policy setting can be overridden by the policy settings under User Configuration\Administrative Templates\System\Removable Storage Access. If the "Removable Disks: Deny write access" policy setting is enabled this policy setting will be ignored.

Note

When you enable EncryptionMethodByDriveType, you must specify values for all three drives (operating system, fixed data, and removable data), otherwise it fails (500 return status). For example, if you only set the encryption method for the OS and removable drives, you get a 500 return status.

Data ID elements:

- EncryptionMethodWithXtsOsDropDown\_Name = Select the encryption method for operating system drives.
- EncryptionMethodWithXtsFdvDropDown\_Name = Select the encryption method for fixed data drives.
- EncryptionMethodWithXtsRdvDropDown\_Name = Select the encryption method for removable data drives.

Sample value for this node to enable this policy and set the encryption methods is:

```xml
 <enabled/>
<data id="EncryptionMethodWithXtsOsDropDown_Name" value="xx"/>
<data id="EncryptionMethodWithXtsFdvDropDown_Name" value="xx"/>
<data id="EncryptionMethodWithXtsRdvDropDown_Name" value="xx"/>
```

The possible values for 'xx' are:

- 3 = AES-CBC 128
- 4 = AES-CBC 256
- 6 = XTS-AES 128
- 7 = XTS-AES 256

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | RDVDenyWriteAccess\_Name |
| Friendly Name | Deny write access to removable drives not protected by BitLocker |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Removable Data Drives |
| Registry Key Name | System\CurrentControlSet\Policies\Microsoft\FVE |
| Registry Value Name | RDVDenyWriteAccess |
| ADMX File Name | VolumeEncryption.admx |

**Example**:

To disable this policy, use the following SyncML:

```xml
<Replace>
  <CmdID>$CmdID$</CmdID>
    <Item>
      <Target>
          <LocURI>./Device/Vendor/MSFT/BitLocker/EncryptionMethodByDriveType</LocURI>
      </Target>
      <Meta>
          <Format xmlns="syncml:metinf">chr</Format>
      </Meta>
      <Data><disabled/></Data>
    </Item>
</Replace>
```

## FixedDrivesConfigureStrongerCryptoProtection

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 26H2 [10.0.26300] and later |

```Device
./Device/Vendor/MSFT/BitLocker/FixedDrivesConfigureStrongerCryptoProtection
```

This policy configures BitLocker to prefer the use of stronger cryptographic protections on fixed data drives, when supported by the operating system and by device.

When enabled, BitLocker will use enhanced integrity validation algorithms and stronger cryptographic algorithms that align with modern security and postquantum readiness guidelines.

- If this policy is disabled or not configured, BitLocker will only use the default cryptographic protections that are included with the operating system.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | FDVConfigureStrongerCryptoProtection\_Name |
| ADMX File Name | VolumeEncryption.admx |

## FixedDrivesEncryptionType

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/BitLocker/FixedDrivesEncryptionType
```

This policy setting allows you to configure the encryption type used by BitLocker Drive Encryption. This policy setting is applied when you turn on BitLocker. Changing the encryption type has no effect if the drive is already encrypted or if encryption is in progress. Choose full encryption to require that the entire drive be encrypted when BitLocker is turned on. Choose used space only encryption to require that only the portion of the drive used to store data is encrypted when BitLocker is turned on.

- If you enable this policy setting the encryption type that BitLocker will use to encrypt drives is defined by this policy and the encryption type option won't be presented in the BitLocker setup wizard.
- If you disable or don't configure this policy setting, the BitLocker setup wizard will ask the user to select the encryption type before turning on BitLocker.

Sample value for this node to enable this policy is:

```xml
<enabled/><data id="FDVEncryptionTypeDropDown_Name" value="1"/>
```

Possible values:

- 0: Allow user to choose.
- 1: Full encryption.
- 2: Used space only encryption.

Note

This policy is ignored when you're shrinking or expanding a volume and the BitLocker driver uses the current encryption method. For example, when a drive that's using Used Space Only encryption is expanded, the new free space isn't wiped as it would be for a drive that's using Full encryption. The user could wipe the free space on a Used Space Only drive by using the following command: `manage-bde -w`. If the volume is shrunk, no action is taken for the new free space.

For more information about the tool to manage BitLocker, see [manage-bde](/en-us/windows-server/administration/windows-commands/manage-bde).

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | FDVEncryptionType\_Name |
| Friendly Name | Enforce drive encryption type on fixed data drives |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Fixed Data Drives |
| Registry Key Name | SOFTWARE\Policies\Microsoft\FVE |
| Registry Value Name | FDVEncryptionType |
| ADMX File Name | VolumeEncryption.admx |

## FixedDrivesRecoveryOptions

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/BitLocker/FixedDrivesRecoveryOptions
```

This policy setting allows you to control how BitLocker-protected fixed data drives are recovered in the absence of the required credentials. This policy setting is applied when you turn on BitLocker.

The "Allow data recovery agent" check box is used to specify whether a data recovery agent can be used with BitLocker-protected fixed data drives. Before a data recovery agent can be used it must be added from the Public Key Policies item in either the Group Policy Management Console or the Local Group Policy Editor. Consult the BitLocker Drive Encryption Deployment Guide on Microsoft TechNet for more information about adding data recovery agents.

In "Configure user storage of BitLocker recovery information" select whether users are allowed, required, or not allowed to generate a 48-digit recovery password or a 256-bit recovery key.

Select "Omit recovery options from the BitLocker setup wizard" to prevent users from specifying recovery options when they turn on BitLocker on a drive. This means that you won't be able to specify which recovery option to use when you turn on BitLocker, instead BitLocker recovery options for the drive are determined by the policy setting.

In "Save BitLocker recovery information to Active Directory Domain Services" choose which BitLocker recovery information to store in AD DS for fixed data drives. If you select "Backup recovery password and key package", both the BitLocker recovery password and key package are stored in AD DS. Storing the key package supports recovering data from a drive that has been physically corrupted. If you select "Backup recovery password only," only the recovery password is stored in AD DS.

Select the "Do not enable BitLocker until recovery information is stored in AD DS for fixed data drives" check box if you want to prevent users from enabling BitLocker unless the computer is connected to the domain and the backup of BitLocker recovery information to AD DS succeeds.

Note

If the "Do not enable BitLocker until recovery information is stored in AD DS for fixed data drives" check box is selected, a recovery password is automatically generated.

- If you enable this policy setting, you can control the methods available to users to recover data from BitLocker-protected fixed data drives.
- If this policy setting isn't configured or disabled, the default recovery options are supported for BitLocker recovery. By default a DRA is allowed, the recovery options can be specified by the user including the recovery password and recovery key, and recovery information isn't backed up to AD DS.

Data ID elements:

- FDVAllowDRA\_Name: Allow data recovery agent
- FDVRecoveryPasswordUsageDropDown\_Name and FDVRecoveryKeyUsageDropDown\_Name: Configure user storage of BitLocker recovery information
- FDVHideRecoveryPage\_Name: Omit recovery options from the BitLocker setup wizard
- FDVActiveDirectoryBackup\_Name: Save BitLocker recovery information to Active Directory Domain Services
- FDVActiveDirectoryBackupDropDown\_Name: Configure storage of BitLocker recovery information to AD DS
- FDVRequireActiveDirectoryBackup\_Name: Do not enable BitLocker until recovery information is stored in AD DS for fixed data drives

Sample value for this node to enable this policy is:

```xml
<enabled/>
<data id="FDVAllowDRA_Name" value="xx"/>
<data id="FDVRecoveryPasswordUsageDropDown_Name" value="yy"/>
<data id="FDVRecoveryKeyUsageDropDown_Name" value="yy"/>
<data id="FDVHideRecoveryPage_Name" value="xx"/>
<data id="FDVActiveDirectoryBackup_Name" value="xx"/>
<data id="FDVActiveDirectoryBackupDropDown_Name" value="zz"/>
<data id="FDVRequireActiveDirectoryBackup_Name" value="xx"/>
```

The possible values for 'xx' are:

- true = Explicitly allow
- false = Policy not set

The possible values for 'yy' are:

- 0 = Disallowed
- 1 = Required
- 2 = Allowed

The possible values for 'zz' are:

- 1 = Store recovery passwords and key packages
- 2 = Store recovery passwords only

For Microsoft Entra hybrid joined devices, the BitLocker recovery password is backed up to both Active Directory and Entra ID.

For Microsoft Entra joined devices, the BitLocker recovery password is backed up to Entra ID.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | FDVRecoveryUsage\_Name |
| Friendly Name | Choose how BitLocker-protected fixed drives can be recovered |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Fixed Data Drives |
| Registry Key Name | SOFTWARE\Policies\Microsoft\FVE |
| Registry Value Name | FDVRecovery |
| ADMX File Name | VolumeEncryption.admx |

**Example**:

To disable this policy, use the following SyncML:

```xml
 <Replace>
 <CmdID>$CmdID$</CmdID>
   <Item>
     <Target>
         <LocURI>./Device/Vendor/MSFT/BitLocker/FixedDrivesRecoveryOptions</LocURI>
     </Target>
     <Meta>
         <Format xmlns="syncml:metinf">chr</Format>
     </Meta>
     <Data><disabled/></Data>
   </Item>
 </Replace>
```

## FixedDrivesRequireEncryption

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/BitLocker/FixedDrivesRequireEncryption
```

This policy setting determines whether BitLocker protection is required for fixed data drives to be writable on a computer.

- If you enable this policy setting, all fixed data drives that aren't BitLocker-protected will be mounted as read-only. If the drive is protected by BitLocker, it will be mounted with read and write access.
- If you disable or don't configure this policy setting, all fixed data drives on the computer will be mounted with read and write access.

Sample value for this node to enable this policy is: `<enabled/>`

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | FDVDenyWriteAccess\_Name |
| Friendly Name | Deny write access to fixed drives not protected by BitLocker |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Fixed Data Drives |
| Registry Key Name | System\CurrentControlSet\Policies\Microsoft\FVE |
| Registry Value Name | FDVDenyWriteAccess |
| ADMX File Name | VolumeEncryption.admx |

**Example**:

To disable this policy, use the following SyncML:

```xml
<Replace>
 <CmdID>$CmdID$</CmdID>
   <Item>
     <Target>
         <LocURI>./Device/Vendor/MSFT/BitLocker/FixedDrivesRequireEncryption</LocURI>
     </Target>
     <Meta>
         <Format xmlns="syncml:metinf">chr</Format>
     </Meta>
     <Data><disabled/></Data>
   </Item>
 </Replace>
```

## IdentificationField

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/BitLocker/IdentificationField
```

This policy setting allows you to associate unique organizational identifiers to a new drive that's enabled with BitLocker. These identifiers are stored as the identification field and allowed identification field. The identification field allows you to associate a unique organizational identifier to BitLocker-protected drives. This identifier is automatically added to new BitLocker-protected drives and can be updated on existing BitLocker-protected drives using the [manage-bde](/en-us/windows-server/administration/windows-commands/manage-bde) command-line tool. An identification field is required for management of certificate-based data recovery agents on BitLocker-protected drives and for potential updates to the BitLocker To Go Reader. BitLocker will only manage and update data recovery agents when the identification field on the drive matches the value configured in the identification field. In a similar manner, BitLocker will only update the BitLocker To Go Reader when the identification field on the drive matches the value configured for the identification field.

The allowed identification field is used in combination with the "Deny write access to removable drives not protected by BitLocker" policy setting to help control the use of removable drives in your organization. It's a comma separated list of identification fields from your organization or other external organizations.

You can configure the identification fields on existing drives by using [manage-bde](/en-us/windows-server/administration/windows-commands/manage-bde).exe.

- If you enable this policy setting, you can configure the identification field on the BitLocker-protected drive and any allowed identification field used by your organization.

When a BitLocker-protected drive is mounted on another BitLocker-enabled computer the identification field and allowed identification field will be used to determine whether the drive is from an outside organization.

- If you disable or don't configure this policy setting, the identification field isn't required.

Note

Identification fields are required for management of certificate-based data recovery agents on BitLocker-protected drives. BitLocker will only manage and update certificate-based data recovery agents when the identification field is present on a drive and is identical to the value configured on the computer. The identification field can be any value of 260 characters or fewer.

Data ID elements:

- IdentificationField: This is a BitLocker identification field.
- SecIdentificationField: This is an allowed BitLocker identification field.

Sample value for this node to enable this policy is:

```xml
<enabled/>
<data id="IdentificationField" value="BitLocker-ID1"/>
<data id="SecIdentificationField" value="Allowed-BitLocker-ID2"/>
```

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | IdentificationField\_Name |
| Friendly Name | Provide the unique identifiers for your organization |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption |
| Registry Key Name | Software\Policies\Microsoft\FVE |
| Registry Value Name | IdentificationField |
| ADMX File Name | VolumeEncryption.admx |

## RemovableDrivesConfigureBDE

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/BitLocker/RemovableDrivesConfigureBDE
```

This policy setting controls the use of BitLocker on removable data drives. This policy setting is applied when you turn on BitLocker.

When this policy setting is enabled you can select property settings that control how users can configure BitLocker. Choose "Allow users to apply BitLocker protection on removable data drives" to permit the user to run the BitLocker setup wizard on a removable data drive. Choose "Allow users to suspend and decrypt BitLocker on removable data drives" to permit the user to remove BitLocker Drive encryption from the drive or suspend the encryption while maintenance is performed. For information about suspending BitLocker protection, see [BitLocker Basic Deployment](/en-us/windows/security/information-protection/bitlocker/bitlocker-basic-deployment).

- If you don't configure this policy setting, users can use BitLocker on removable disk drives.
- If you disable this policy setting, users can't use BitLocker on removable disk drives.

Data ID elements:

- RDVAllowBDE\_Name: Allow users to apply BitLocker protection on removable data drives.
- RDVDisableBDE\_Name: Allow users to suspend and decrypt BitLocker on removable data drives.

Sample value for this node to enable this policy is:

```xml
<enabled/>
<data id="RDVAllowBDE_Name" value="true"/>
<data id="RDVDisableBDE_Name" value="true"/>
```

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | RDVConfigureBDE |
| Friendly Name | Control use of BitLocker on removable drives |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Removable Data Drives |
| Registry Key Name | Software\Policies\Microsoft\FVE |
| Registry Value Name | RDVConfigureBDE |
| ADMX File Name | VolumeEncryption.admx |

## RemovableDrivesConfigureStrongerCryptoProtection

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 26H2 [10.0.26300] and later |

```Device
./Device/Vendor/MSFT/BitLocker/RemovableDrivesConfigureStrongerCryptoProtection
```

This policy configures BitLocker to prefer the use of stronger cryptographic protections on removable data drives, when supported by the operating system and by device.

When enabled, BitLocker will use enhanced integrity validation algorithms and stronger cryptographic algorithms that align with modern security and postquantum readiness guidelines.

- If this policy is disabled or not configured, BitLocker will only use the default cryptographic protections that are included with the operating system.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | RDVConfigureStrongerCryptoProtection\_Name |
| ADMX File Name | VolumeEncryption.admx |

## RemovableDrivesEncryptionType

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/BitLocker/RemovableDrivesEncryptionType
```

This policy setting allows you to configure the encryption type used by BitLocker Drive Encryption. This policy setting is applied when you turn on BitLocker. Changing the encryption type has no effect if the drive is already encrypted or if encryption is in progress. Choose full encryption to require that the entire drive be encrypted when BitLocker is turned on. Choose used space only encryption to require that only the portion of the drive used to store data is encrypted when BitLocker is turned on.

- If you enable this policy setting the encryption type that BitLocker will use to encrypt drives is defined by this policy and the encryption type option won't be presented in the BitLocker setup wizard.
- If you disable or don't configure this policy setting, the BitLocker setup wizard will ask the user to select the encryption type before turning on BitLocker.

Sample value for this node to enable this policy is:

```xml
<enabled/><data id="RDVEncryptionTypeDropDown_Name" value="2"/>
```

Possible values:

- 0: Allow user to choose.
- 1: Full encryption.
- 2: Used space only encryption.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Dependency [BDEAllowed] | Dependency Type: `DependsOn` Dependency URI: `Device/Vendor/MSFT/Bitlocker/RemovableDrivesConfigureBDE` Dependency Allowed Value Type: `ADMX` |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | RDVEncryptionType\_Name |
| Friendly Name | Enforce drive encryption type on removable data drives |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Removable Data Drives |
| Registry Key Name | SOFTWARE\Policies\Microsoft\FVE |
| Registry Value Name | RDVEncryptionType |
| ADMX File Name | VolumeEncryption.admx |

## RemovableDrivesExcludedFromEncryption

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/BitLocker/RemovableDrivesExcludedFromEncryption
```

When enabled, allows you to exclude removable drives and devices connected over USB interface from [BitLocker Device Encryption](/en-us/windows/security/information-protection/bitlocker/bitlocker-device-encryption-overview-windows-10#bitlocker-device-encryption). Excluded devices can't be encrypted, even manually. Additionally, if "Deny write access to removable drives not protected by BitLocker" is configured, user won't be prompted for encryption and drive will be mounted in read/write mode. Provide a comma separated list of excluded removable drives\devices, using the Hardware ID of the disk device. Example USBSTOR\SEAGATE\_ST39102LW\_\_\_\_\_\_\_0004.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Allowed Values | List (Delimiter: `,`) |

## RemovableDrivesRequireEncryption

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/BitLocker/RemovableDrivesRequireEncryption
```

This policy setting configures whether BitLocker protection is required for a computer to be able to write data to a removable data drive.

- If you enable this policy setting, all removable data drives that aren't BitLocker-protected will be mounted as read-only. If the drive is protected by BitLocker, it will be mounted with read and write access.

If the "Deny write access to devices configured in another organization" option is selected, only drives with identification fields matching the computer's identification fields will be given write access. When a removable data drive is accessed it will be checked for valid identification field and allowed identification fields. These fields are defined by the "Provide the unique identifiers for your organization" policy setting.

- If you disable or don't configure this policy setting, all removable data drives on the computer will be mounted with read and write access.

Note

This policy setting can be overridden by the policy settings under User Configuration\Administrative Templates\System\Removable Storage Access. If the "Removable Disks: Deny write access" policy setting is enabled this policy setting will be ignored.

Data ID elements:

- RDVCrossOrg: Deny write access to devices configured in another organization

Sample value for this node to enable this policy is:

```xml
 <enabled/><data id="RDVCrossOrg" value="xx"/>
```

The possible values for 'xx' are:

- true = Explicitly allow
- false = Policy not set

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | RDVDenyWriteAccess\_Name |
| Friendly Name | Deny write access to removable drives not protected by BitLocker |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Removable Data Drives |
| Registry Key Name | System\CurrentControlSet\Policies\Microsoft\FVE |
| Registry Value Name | RDVDenyWriteAccess |
| ADMX File Name | VolumeEncryption.admx |

**Example**:

To disable this policy, use the following SyncML:

```xml
 <Replace>
 <CmdID>$CmdID$</CmdID>
   <Item>
     <Target>
         <LocURI>./Device/Vendor/MSFT/BitLocker/RemovableDrivesRequireEncryption</LocURI>
     </Target>
     <Meta>
         <Format xmlns="syncml:metinf">chr</Format>
     </Meta>
     <Data><disabled/></Data>
   </Item>
 </Replace>
```

## RequireDeviceEncryption

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/BitLocker/RequireDeviceEncryption
```

Allows the Admin to require encryption to be turned on using BitLocker\Device Encryption.

Sample value for this node to enable this policy:

1

Disabling the policy won't turn off the encryption on the system drive. But will stop prompting the user to turn it on.

Note

Currently only full disk encryption is supported when using this CSP for silent encryption. For non-silent encryption, encryption type depends on `SystemDrivesEncryptionType` and `FixedDrivesEncryptionType` configured on the device.

The status of OS volumes and encryptable fixed data volumes is checked with a Get operation. Typically, BitLocker/Device Encryption will follow whichever value EncryptionMethodByDriveType policy is set to. However, this policy setting is ignored for self-encrypting fixed drives and self-encrypting OS drives.

Encryptable fixed data volumes are treated similarly to OS volumes. However, fixed data volumes must meet other criteria to be considered encryptable:

- It must not be a dynamic volume.
- It must not be a recovery partition.
- It must not be a hidden volume.
- It must not be a system partition.
- It must not be backed by virtual storage.
- It must not have a reference in the BCD store.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Disable. If the policy setting isn't set or is set to 0, the device's enforcement status isn't checked. The policy doesn't enforce encryption and it doesn't decrypt encrypted volumes. |
| 1 | Enable. The device's enforcement status is checked. Setting this policy to 1 triggers encryption of all drives (silently or non-silently based on AllowWarningForOtherDiskEncryption policy). |

**Example**:

To disable RequireDeviceEncryption:

```xml
<SyncML>
    <SyncBody>
        <Replace>
            <CmdID>$CmdID$</CmdID>
            <Item>
                <Target>
                    <LocURI>./Device/Vendor/MSFT/BitLocker/RequireDeviceEncryption</LocURI>
                </Target>
                <Meta>
                    <Format xmlns="syncml:metinf">int</Format>
                </Meta>
                <Data>0</Data>
            </Item>
        </Replace>
    </SyncBody>
</SyncML>
```

## RequireStorageCardEncryption

Note

This policy is deprecated and may be removed in a future release.

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/BitLocker/RequireStorageCardEncryption
```

Allows the Admin to require storage card encryption on the device.

This policy is only valid for mobile SKU.

Sample value for this node to enable this policy:

1

Disabling the policy won't turn off the encryption on the storage card. But will stop prompting the user to turn it on.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Storage cards don't need to be encrypted. |
| 1 | Require storage cards to be encrypted. |

## RotateRecoveryPasswords

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1909 [10.0.18363] and later |

```Device
./Device/Vendor/MSFT/BitLocker/RotateRecoveryPasswords
```

Allows admin to push one-time rotation of all numeric recovery passwords for OS and Fixed Data drives on an Entra ID or hybrid-joined device.

This policy is Execute type and rotates all numeric passwords when issued from MDM tools.

The policy only comes into effect when Active Directory backup for a recovery password is configured to "required".

- For OS drives, enable "Do not enable BitLocker until recovery information is stored to Active Directory Domain Services for operating system drives".
- For fixed drives, enable "Do not enable BitLocker until recovery information is stored to Active Directory Domain Services for fixed data drives".

Client returns status DM\_S\_ACCEPTED\_FOR\_PROCESSING to indicate the rotation has started. Server can query status with the following status nodes:

- status\RotateRecoveryPasswordsStatus
- status\RotateRecoveryPasswordsRequestID.

Supported Values: String form of request ID. Example format of request ID is GUID. Server can choose the format as needed according to the management tools.

Note

Key rotation is supported only on these enrollment types. For more information, see [deviceEnrollmentType enum](/en-us/graph/api/resources/intune-shared-deviceenrollmenttype?view=graph-rest-1.0).

- windowsAzureADJoin.
- windowsBulkAzureDomainJoin.
- windowsAzureADJoinUsingDeviceAuth.
- windowsCoManagement.

Tip

Key rotation feature will only work when:

- For Operating system drives:

    - OSRequireActiveDirectoryBackup\_Name is set to 1 ("Required").
    - OSActiveDirectoryBackup\_Name is set to true.
- For Fixed data drives:

    - FDVRequireActiveDirectoryBackup\_Name is set to 1 = ("Required").
    - FDVActiveDirectoryBackup\_Name is set to true.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Exec |

## Status

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1903 [10.0.18362] and later |

```Device
./Device/Vendor/MSFT/BitLocker/Status
```

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Get |

### Status/DeviceEncryptionStatus

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1903 [10.0.18362] and later |

```Device
./Device/Vendor/MSFT/BitLocker/Status/DeviceEncryptionStatus
```

This node reports compliance state of device encryption on the system.

Value '0' means the device is compliant. Any other value represents a non-compliant device.

This value represents a bitmask with each bit and the corresponding error code described in the following table:

| Bit | Error Code |
| --- | --- |
| 0 | The BitLocker policy requires user consent to launch the BitLocker Drive Encryption Wizard to start encryption of the OS volume, but the user didn't consent. |
| 1 | The encryption method of the OS volume doesn't match the BitLocker policy. |
| 2 | The OS volume is unprotected. |
| 3 | The BitLocker policy requires a TPM-only protector for the OS volume, but TPM protection isn't used. |
| 4 | The BitLocker policy requires TPM+PIN protection for the OS volume, but a TPM+PIN protector isn't used. |
| 5 | The BitLocker policy requires TPM+startup key protection for the OS volume, but a TPM+startup key protector isn't used. |
| 6 | The BitLocker policy requires TPM+PIN+startup key protection for the OS volume, but a TPM+PIN+startup key protector isn't used. |
| 7 | The BitLocker policy requires a TPM protector to protect the OS volume, but a TPM isn't used. |
| 8 | Recovery key backup failed. |
| 9 | A fixed drive is unprotected. |
| 10 | The encryption method of the fixed drive doesn't match the BitLocker policy. |
| 11 | To encrypt drives, the BitLocker policy requires either the user to sign in as an Administrator or if the device is joined to Microsoft Entra ID, the AllowStandardUserEncryption policy must be set to 1. |
| 12 | Windows Recovery Environment (WinRE) isn't configured. |
| 13 | A TPM isn't available for BitLocker, either because it isn't present, it has been made unavailable in the Registry, or the OS is on a removable drive. |
| 14 | The TPM isn't ready for BitLocker. |
| 15 | The network isn't available, which is required for recovery key backup. |
| 16 | The encryption type of the OS volume for full disk versus used space only encryption doesn't match the BitLocker policy. |
| 17 | The encryption type of the fixed drive for full disk versus used space only encryption doesn't match the BitLocker policy. |
| 18-31 | For future use. |

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Get |

### Status/RemovableDrivesEncryptionStatus

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/BitLocker/Status/RemovableDrivesEncryptionStatus
```

This node reports compliance state of removal drive encryption. "0" Value means the removal drive is encrypted following all set removal drive settings.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Get |

### Status/RotateRecoveryPasswordsRequestID

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1909 [10.0.18363] and later |

```Device
./Device/Vendor/MSFT/BitLocker/Status/RotateRecoveryPasswordsRequestID
```

This Node reports the RequestID corresponding to RotateRecoveryPasswordsStatus.

This node needs to be queried in synchronization with RotateRecoveryPasswordsStatus to ensure the status is correctly matched to the request ID.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Get |

### Status/RotateRecoveryPasswordsStatus

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1909 [10.0.18363] and later |

```Device
./Device/Vendor/MSFT/BitLocker/Status/RotateRecoveryPasswordsStatus
```

This Node reports the status of RotateRecoveryPasswords request.

Status code can be one of the following:

NotStarted(2), Pending (1), Pass (0), Other error codes in case of failure.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Get |

## SystemDriveConfigureStrongerCryptoProtection

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 26H2 [10.0.26300] and later |

```Device
./Device/Vendor/MSFT/BitLocker/SystemDriveConfigureStrongerCryptoProtection
```

This policy configures BitLocker to prefer the use of stronger cryptographic protections on operating system drive, when supported by the operating system and by device.

When enabled, BitLocker will use enhanced integrity validation algorithms and stronger cryptographic algorithms that align with modern security and postquantum readiness guidelines.

- If this policy is disabled or not configured, BitLocker will only use the default cryptographic protections that are included with the operating system.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | OSConfigureStrongerCryptoProtection\_Name |
| ADMX File Name | VolumeEncryption.admx |

## SystemDrivesDisallowStandardUsersCanChangePIN

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/BitLocker/SystemDrivesDisallowStandardUsersCanChangePIN
```

This policy setting allows you to configure whether or not standard users are allowed to change BitLocker volume PINs, provided they're able to provide the existing PIN first.

This policy setting is applied when you turn on BitLocker.

- If you enable this policy setting, standard users won't be allowed to change BitLocker PINs or passwords.
- If you disable or don't configure this policy setting, standard users will be permitted to change BitLocker PINs and passwords.

Note

To change the PIN or password, the user must be able to provide the current PIN or password.

Sample value for this node to disable this policy is: `<disabled/>`

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | DisallowStandardUsersCanChangePIN\_Name |
| Friendly Name | Disallow standard users from changing the PIN or password |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Operating System Drives |
| Registry Key Name | Software\Policies\Microsoft\FVE |
| Registry Value Name | DisallowStandardUserPINReset |
| ADMX File Name | VolumeEncryption.admx |

## SystemDrivesEnablePrebootInputProtectorsOnSlates

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/BitLocker/SystemDrivesEnablePrebootInputProtectorsOnSlates
```

This policy setting allows users to turn on authentication options that require user input from the pre-boot environment, even if the platform lacks pre-boot input capability.

The Windows touch keyboard (such as that used by tablets) isn't available in the pre-boot environment where BitLocker requires additional information such as a PIN or Password.

- If you enable this policy setting, devices must have an alternative means of pre-boot input (such as an attached USB keyboard).
- If this policy isn't enabled, the Windows Recovery Environment must be enabled on tablets to support the entry of the BitLocker recovery password. When the Windows Recovery Environment isn't enabled and this policy isn't enabled, you can't turn on BitLocker on a device that uses the Windows touch keyboard.

Note that if you don't enable this policy setting, options in the "Require additional authentication at startup" policy might not be available on such devices. These options include:

- Configure TPM startup PIN: Required/Allowed
- Configure TPM startup key and PIN: Required/Allowed
- Configure use of passwords for operating system drives.

Sample value for this node to enable this policy is: `<enabled/>`

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | EnablePrebootInputProtectorsOnSlates\_Name |
| Friendly Name | Enable use of BitLocker authentication requiring preboot keyboard input on slates |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Operating System Drives |
| Registry Key Name | Software\Policies\Microsoft\FVE |
| Registry Value Name | OSEnablePrebootInputProtectorsOnSlates |
| ADMX File Name | VolumeEncryption.admx |

## SystemDrivesEnablePreBootPinExceptionOnDECapableDevice

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/BitLocker/SystemDrivesEnablePreBootPinExceptionOnDECapableDevice
```

This policy setting allows users on devices that are compliant with InstantGo or Microsoft Hardware Security Test Interface (HSTI) to not have a PIN for pre-boot authentication. This overrides the "Require startup PIN with TPM" and "Require startup key and PIN with TPM" options of the "Require additional authentication at startup" policy on compliant hardware.

- If you enable this policy setting, users on InstantGo and HSTI compliant devices will have the choice to turn on BitLocker without pre-boot authentication.
- If this policy isn't enabled, the options of "Require additional authentication at startup" policy apply.

Sample value for this node to enable this policy is: `<enabled/>`

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | EnablePreBootPinExceptionOnDECapableDevice\_Name |
| Friendly Name | Allow devices compliant with InstantGo or HSTI to opt out of pre-boot PIN. |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Operating System Drives |
| Registry Key Name | Software\Policies\Microsoft\FVE |
| Registry Value Name | OSEnablePreBootPinExceptionOnDECapableDevice |
| ADMX File Name | VolumeEncryption.admx |

## SystemDrivesEncryptionType

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/BitLocker/SystemDrivesEncryptionType
```

This policy setting allows you to configure the encryption type used by BitLocker Drive Encryption. This policy setting is applied when you turn on BitLocker. Changing the encryption type has no effect if the drive is already encrypted or if encryption is in progress. Choose full encryption to require that the entire drive be encrypted when BitLocker is turned on. Choose used space only encryption to require that only the portion of the drive used to store data is encrypted when BitLocker is turned on.

- If you enable this policy setting the encryption type that BitLocker will use to encrypt drives is defined by this policy and the encryption type option won't be presented in the BitLocker setup wizard.
- If you disable or don't configure this policy setting, the BitLocker setup wizard will ask the user to select the encryption type before turning on BitLocker.

Sample value for this node to enable this policy is:

```xml
<enabled/><data id="OSEncryptionTypeDropDown_Name" value="1"/>
```

Possible values:

- 0: Allow user to choose.
- 1: Full encryption.
- 2: Used space only encryption.

Note

This policy is ignored when shrinking or expanding a volume, and the BitLocker driver uses the current encryption method. For example, when a drive that's using Used Space Only encryption is expanded, the new free space isn't wiped as it would be for a drive that uses Full encryption. The user could wipe the free space on a Used Space Only drive by using the following command: `manage-bde -w`. If the volume is shrunk, no action is taken for the new free space.

For more information about the tool to manage BitLocker, see [manage-bde](/en-us/windows-server/administration/windows-commands/manage-bde).

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | OSEncryptionType\_Name |
| Friendly Name | Enforce drive encryption type on operating system drives |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Operating System Drives |
| Registry Key Name | SOFTWARE\Policies\Microsoft\FVE |
| Registry Value Name | OSEncryptionType |
| ADMX File Name | VolumeEncryption.admx |

## SystemDrivesEnhancedPIN

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/BitLocker/SystemDrivesEnhancedPIN
```

This policy setting allows you to configure whether or not enhanced startup PINs are used with BitLocker.

Enhanced startup PINs permit the use of characters including uppercase and lowercase letters, symbols, numbers, and spaces. This policy setting is applied when you turn on BitLocker.

- If you enable this policy setting, all new BitLocker startup PINs set will be enhanced PINs.

Note

Not all computers may support enhanced PINs in the pre-boot environment. It's strongly recommended that users perform a system check during BitLocker setup.

- If you disable or don't configure this policy setting, enhanced PINs won't be used.

Sample value for this node to enable this policy is: `<enabled/>`

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | EnhancedPIN\_Name |
| Friendly Name | Allow enhanced PINs for startup |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Operating System Drives |
| Registry Key Name | Software\Policies\Microsoft\FVE |
| Registry Value Name | UseEnhancedPin |
| ADMX File Name | VolumeEncryption.admx |

## SystemDrivesMinimumPINLength

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/BitLocker/SystemDrivesMinimumPINLength
```

This policy setting allows you to configure a minimum length for a Trusted Platform Module (TPM) startup PIN. This policy setting is applied when you turn on BitLocker. The startup PIN must have a minimum length of 4 digits and can have a maximum length of 20 digits.

- If you enable this policy setting, you can require a minimum number of digits to be used when setting the startup PIN.
- If you disable or don't configure this policy setting, users can configure a startup PIN of any length between 6 and 20 digits.

Note

If minimum PIN length is set below 6 digits, Windows will attempt to update the TPM 2.0 lockout period to be greater than the default when a PIN is changed. If successful, Windows will only reset the TPM lockout period back to default if the TPM is reset.

Note

In Windows 10, version 1703 release B, you can use a minimum PIN length of 4 digits.

Sample value for this node to enable this policy is:

```xml
<enabled/><data id="MinPINLength" value="xx"/>
```

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | MinimumPINLength\_Name |
| Friendly Name | Configure minimum PIN length for startup |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Operating System Drives |
| Registry Key Name | Software\Policies\Microsoft\FVE |
| ADMX File Name | VolumeEncryption.admx |

**Example**:

To disable this policy, use the following SyncML:

```xml
 <Replace>
 <CmdID>$CmdID$</CmdID>
   <Item>
     <Target>
         <LocURI>./Device/Vendor/MSFT/BitLocker/SystemDrivesMinimumPINLength</LocURI>
     </Target>
     <Meta>
         <Format xmlns="syncml:metinf">chr</Format>
     </Meta>
     <Data><disabled/></Data>
   </Item>
 </Replace>
```

## SystemDrivesRecoveryMessage

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/BitLocker/SystemDrivesRecoveryMessage
```

This policy setting lets you configure the entire recovery message or replace the existing URL that are displayed on the pre-boot key recovery screen when the OS drive is locked.

If you select the "Use default recovery message and URL" option, the default BitLocker recovery message and URL will be displayed in the pre-boot key recovery screen. If you have previously configured a custom recovery message or URL and want to revert to the default message, you must keep the policy enabled and select the "Use default recovery message and URL" option.

If you select the "Use custom recovery message" option, the message you type in the "Custom recovery message option" text box will be displayed in the pre-boot key recovery screen. If a recovery URL is available, include it in the message.

If you select the "Use custom recovery URL" option, the URL you type in the "Custom recovery URL option" text box will replace the default URL in the default recovery message, which will be displayed in the pre-boot key recovery screen.

Note

Not all characters and languages are supported in pre-boot. It's strongly recommended that you test that the characters you use for the custom message or URL appear correctly on the pre-boot recovery screen.

Data ID elements:

- PrebootRecoveryInfoDropDown\_Name: Select an option for the pre-boot recovery message.
- RecoveryMessage\_Input: Custom recovery message
- RecoveryUrl\_Input: Custom recovery URL

Sample value for this node to enable this policy is:

```xml
<enabled/>
<data id="PrebootRecoveryInfoDropDown_Name" value="xx"/>
<data id="RecoveryMessage_Input" value="yy"/>
<data id="RecoveryUrl_Input" value="zz"/>
```

The possible values for 'xx' are:

- 0 = Empty
- 1 = Use default recovery message and URL (in this case you don't need to specify a value for "RecoveryMessage\_Input" or "RecoveryUrl\_Input").
- 2 = Custom recovery message is set.
- 3 = Custom recovery URL is set.

The possible value for 'yy' and 'zz' is a string of max length 900 and 500 respectively.

Note

- When you enable SystemDrivesRecoveryMessage, you must specify values for all three settings (pre-boot recovery screen, recovery message, and recovery URL), otherwise it fails (500 return status). For example, if you only specify values for message and URL, you get a 500 return status.
- Not all characters and languages are supported in pre-boot. It's strongly recommended that you test that the characters you use for the custom message or URL appear correctly on the pre-boot recovery screen.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | PrebootRecoveryInfo\_Name |
| Friendly Name | Configure pre-boot recovery message and URL |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Operating System Drives |
| Registry Key Name | Software\Policies\Microsoft\FVE |
| ADMX File Name | VolumeEncryption.admx |

**Example**:

To disable this policy, use the following SyncML:

```xml
<Replace>
 <CmdID>$CmdID$</CmdID>
   <Item>
     <Target>
         <LocURI>./Device/Vendor/MSFT/BitLocker/SystemDrivesRecoveryMessage</LocURI>
     </Target>
     <Meta>
         <Format xmlns="syncml:metinf">chr</Format>
     </Meta>
     <Data><disabled/></Data>
   </Item>
 </Replace>
```

## SystemDrivesRecoveryOptions

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/BitLocker/SystemDrivesRecoveryOptions
```

This policy setting allows you to control how BitLocker-protected operating system drives are recovered in the absence of the required startup key information. This policy setting is applied when you turn on BitLocker.

The "Allow certificate-based data recovery agent" check box is used to specify whether a data recovery agent can be used with BitLocker-protected operating system drives. Before a data recovery agent can be used it must be added from the Public Key Policies item in either the Group Policy Management Console or the Local Group Policy Editor. Consult the BitLocker Drive Encryption Deployment Guide on Microsoft TechNet for more information about adding data recovery agents.

In "Configure user storage of BitLocker recovery information" select whether users are allowed, required, or not allowed to generate a 48-digit recovery password or a 256-bit recovery key.

Select "Omit recovery options from the BitLocker setup wizard" to prevent users from specifying recovery options when they turn on BitLocker on a drive. This means that you won't be able to specify which recovery option to use when you turn on BitLocker, instead BitLocker recovery options for the drive are determined by the policy setting.

In "Save BitLocker recovery information to Active Directory Domain Services", choose which BitLocker recovery information to store in AD DS for operating system drives. If you select "Backup recovery password and key package", both the BitLocker recovery password and key package are stored in AD DS. Storing the key package supports recovering data from a drive that has been physically corrupted. If you select "Backup recovery password only," only the recovery password is stored in AD DS.

Select the "Do not enable BitLocker until recovery information is stored in AD DS for operating system drives" check box if you want to prevent users from enabling BitLocker unless the computer is connected to the domain and the backup of BitLocker recovery information to AD DS succeeds.

Note

If the "Do not enable BitLocker until recovery information is stored in AD DS for operating system drives" check box is selected, a recovery password is automatically generated.

- If you enable this policy setting, you can control the methods available to users to recover data from BitLocker-protected operating system drives.
- If this policy setting is disabled or not configured, the default recovery options are supported for BitLocker recovery. By default a DRA is allowed, the recovery options can be specified by the user including the recovery password and recovery key, and recovery information isn't backed up to AD DS.

Data ID elements:

- OSAllowDRA\_Name: Allow certificate-based data recovery agent
- OSRecoveryPasswordUsageDropDown\_Name and OSRecoveryKeyUsageDropDown\_Name: Configure user storage of BitLocker recovery information
- OSHideRecoveryPage\_Name: Omit recovery options from the BitLocker setup wizard
- OSActiveDirectoryBackup\_Name and OSActiveDirectoryBackupDropDown\_Name: Save BitLocker recovery information to Active Directory Domain Services
- OSRequireActiveDirectoryBackup\_Name: Do not enable BitLocker until recovery information is stored in AD DS for operating system drives

Sample value for this node to enable this policy is:

```xml
<enabled/>
<data id="OSAllowDRA_Name" value="xx"/>
<data id="OSRecoveryPasswordUsageDropDown_Name" value="yy"/>
<data id="OSRecoveryKeyUsageDropDown_Name" value="yy"/>
<data id="OSHideRecoveryPage_Name" value="xx"/>
<data id="OSActiveDirectoryBackup_Name" value="xx"/>
<data id="OSActiveDirectoryBackupDropDown_Name" value="zz"/>
<data id="OSRequireActiveDirectoryBackup_Name" value="xx"/>
```

The possible values for 'xx' are:

- true = Explicitly allow
- false = Policy not set

The possible values for 'yy' are:

- 0 = Disallowed
- 1 = Required
- 2 = Allowed

The possible values for 'zz' are:

- 1 = Store recovery passwords and key packages.
- 2 = Store recovery passwords only.

For Microsoft Entra hybrid joined devices, the BitLocker recovery password is backed up to both Active Directory and Entra ID.

For Microsoft Entra joined devices, the BitLocker recovery password is backed up to Entra ID.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | OSRecoveryUsage\_Name |
| Friendly Name | Choose how BitLocker-protected operating system drives can be recovered |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Operating System Drives |
| Registry Key Name | SOFTWARE\Policies\Microsoft\FVE |
| Registry Value Name | OSRecovery |
| ADMX File Name | VolumeEncryption.admx |

**Example**:

To disable this policy, use the following SyncML:

```xml
 <Replace>
 <CmdID>$CmdID$</CmdID>
   <Item>
     <Target>
         <LocURI>./Device/Vendor/MSFT/BitLocker/SystemDrivesRecoveryOptions</LocURI>
     </Target>
     <Meta>
         <Format xmlns="syncml:metinf">chr</Format>
     </Meta>
     <Data><disabled/></Data>
   </Item>
 </Replace>
```

## SystemDrivesRequireStartupAuthentication

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/BitLocker/SystemDrivesRequireStartupAuthentication
```

This policy setting allows you to configure whether BitLocker requires additional authentication each time the computer starts and whether you are using BitLocker with or without a Trusted Platform Module (TPM). This policy setting is applied when you turn on BitLocker.

Note

Only one of the additional authentication options can be required at startup, otherwise a policy error occurs.

If you want to use BitLocker on a computer without a TPM, select the "Allow BitLocker without a compatible TPM" check box. In this mode either a password or a USB drive is required for start-up. When using a startup key, the key information used to encrypt the drive is stored on the USB drive, creating a USB key. When the USB key is inserted the access to the drive is authenticated and the drive is accessible. If the USB key is lost or unavailable or if you have forgotten the password then you'll need to use one of the BitLocker recovery options to access the drive.

On a computer with a compatible TPM, four types of authentication methods can be used at startup to provide added protection for encrypted data. When the computer starts, it can use only the TPM for authentication, or it can also require insertion of a USB flash drive containing a startup key, the entry of a 6-digit to 20-digit personal identification number (PIN), or both.

- If you enable this policy setting, users can configure advanced startup options in the BitLocker setup wizard.
- If you disable or don't configure this policy setting, users can configure only basic options on computers with a TPM.

Note

If you want to require the use of a startup PIN and a USB flash drive, you must configure BitLocker settings using the command-line tool [manage-bde](/en-us/windows-server/administration/windows-commands/manage-bde) instead of the BitLocker Drive Encryption setup wizard.

Note

- In Windows 10, version 1703 release B, you can use a minimum PIN of 4 digits. SystemDrivesMinimumPINLength policy must be set to allow PINs shorter than 6 digits.
- Devices that pass Hardware Security Testability Specification (HSTI) validation or Modern Standby devices won't be able to configure a Startup PIN using this CSP. Users are required to manually configure the PIN. Data ID elements:

- ConfigureNonTPMStartupKeyUsage\_Name = Allow BitLocker without a compatible TPM (requires a password or a startup key on a USB flash drive).
- ConfigureTPMStartupKeyUsageDropDown\_Name = (for computer with TPM) Configure TPM startup key.
- ConfigurePINUsageDropDown\_Name = (for computer with TPM) Configure TPM startup PIN.
- ConfigureTPMPINKeyUsageDropDown\_Name = (for computer with TPM) Configure TPM startup key and PIN.
- ConfigureTPMUsageDropDown\_Name = (for computer with TPM) Configure TPM startup.

Sample value for this node to enable this policy is:

```xml
<enabled/>
<data id="ConfigureNonTPMStartupKeyUsage_Name" value="xx"/>
<data id="ConfigureTPMStartupKeyUsageDropDown_Name" value="yy"/>
<data id="ConfigurePINUsageDropDown_Name" value="yy"/>
<data id="ConfigureTPMPINKeyUsageDropDown_Name" value="yy"/>
<data id="ConfigureTPMUsageDropDown_Name" value="yy"/>
```

The possible values for 'xx' are:

- true = Explicitly allow
- false = Policy not set

The possible values for 'yy' are:

- 2 = Optional
- 1 = Required
- 0 = Disallowed

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | ConfigureAdvancedStartup\_Name |
| Friendly Name | Require additional authentication at startup |
| Location | Computer Configuration |
| Path | Windows Components &gt; BitLocker Drive Encryption &gt; Operating System Drives |
| Registry Key Name | SOFTWARE\Policies\Microsoft\FVE |
| Registry Value Name | UseAdvancedStartup |
| ADMX File Name | VolumeEncryption.admx |

**Example**:

To disable this policy, use the following SyncML:

```xml
 <Replace>
 <CmdID>$CmdID$</CmdID>
   <Item>
     <Target>
         <LocURI>./Device/Vendor/MSFT/BitLocker/SystemDrivesRequireStartupAuthentication</LocURI>
     </Target>
     <Meta>
         <Format xmlns="syncml:metinf">chr</Format>
     </Meta>
     <Data><disabled/></Data>
   </Item>
 </Replace>
```

## SyncML example

The following example is provided to show proper format and shouldn't be taken as a recommendation.

```xml
<SyncML xmlns="SYNCML:SYNCML1.2">
    <SyncBody>

      <!-- Phone only policy -->
      <Replace>
        <CmdID>$CmdID$</CmdID>
        <Item>
          <Target>
            <LocURI>./Device/Vendor/MSFT/BitLocker/RequireStorageCardEncryption</LocURI>
          </Target>
          <Meta>
            <Format xmlns="syncml:metinf">int</Format>
          </Meta>
          <Data>1</Data>
        </Item>
      </Replace>

      <Replace>
        <CmdID>$CmdID$</CmdID>
        <Item>
          <Target>
            <LocURI>./Device/Vendor/MSFT/BitLocker/RequireDeviceEncryption</LocURI>
          </Target>
          <Meta>
            <Format xmlns="syncml:metinf">int</Format>
          </Meta>
          <Data>1</Data>
        </Item>
      </Replace>

      <!-- All of the following policies are only supported on desktop SKU -->
      <Replace>
        <CmdID>$CmdID$</CmdID>
        <Item>
          <Target>
            <LocURI>./Device/Vendor/MSFT/BitLocker/EncryptionMethodByDriveType</LocURI>
          </Target>
          <Data>
            <enabled/>
            <data id="EncryptionMethodWithXtsOsDropDown_Name" value="4"/>
            <data id="EncryptionMethodWithXtsFdvDropDown_Name" value="7"/>
            <data id="EncryptionMethodWithXtsRdvDropDown_Name" value="4"/>
          </Data>
        </Item>
      </Replace>

      <Replace>
        <CmdID>$CmdID$</CmdID>
        <Item>
          <Target>
            <LocURI>./Device/Vendor/MSFT/BitLocker/SystemDrivesRequireStartupAuthentication</LocURI>
          </Target>
          <Data>
            <enabled/>
            <data id="ConfigureNonTPMStartupKeyUsage_Name" value="true"/>
            <data id="ConfigureTPMStartupKeyUsageDropDown_Name" value="2"/>
            <data id="ConfigurePINUsageDropDown_Name" value="2"/>
            <data id="ConfigureTPMPINKeyUsageDropDown_Name" value="2"/>
            <data id="ConfigureTPMUsageDropDown_Name" value="2"/>
          </Data>
        </Item>
      </Replace>

      <Replace>
        <CmdID>$CmdID$</CmdID>
        <Item>
          <Target>
            <LocURI>./Device/Vendor/MSFT/BitLocker/SystemDrivesMinimumPINLength</LocURI>
          </Target>
          <Data>
            <enabled/>
            <data id="MinPINLength" value="6"/>
          </Data>
        </Item>
      </Replace>

      <Replace>
        <CmdID>$CmdID$</CmdID>
        <Item>
          <Target>
            <LocURI>./Device/Vendor/MSFT/BitLocker/SystemDrivesRecoveryMessage</LocURI>
          </Target>
          <Data>
            <enabled/>
            <data id="RecoveryMessage_Input" value="blablablabla"/>
            <data id="PrebootRecoveryInfoDropDown_Name" value="2"/>
            <data id="RecoveryUrl_Input" value="blablabla"/>
          </Data>
        </Item>
      </Replace>

      <Replace>
        <CmdID>$CmdID$</CmdID>
        <Item>
          <Target>
            <LocURI>./Device/Vendor/MSFT/BitLocker/SystemDrivesRecoveryOptions</LocURI>
          </Target>
          <Data>
            <enabled/>
            <data id="OSAllowDRA_Name" value="true"/>
            <data id="OSRecoveryPasswordUsageDropDown_Name" value="2"/>
            <data id="OSRecoveryKeyUsageDropDown_Name" value="2"/>
            <data id="OSHideRecoveryPage_Name" value="true"/>
            <data id="OSActiveDirectoryBackup_Name" value="true"/>
            <data id="OSActiveDirectoryBackupDropDown_Name" value="2"/>
            <data id="OSRequireActiveDirectoryBackup_Name" value="true"/>
          </Data>
        </Item>
      </Replace>

      <Replace>
        <CmdID>$CmdID$</CmdID>
        <Item>
          <Target>
            <LocURI>./Device/Vendor/MSFT/BitLocker/FixedDrivesRecoveryOptions</LocURI>
          </Target>
          <Data>
            <enabled/>
            <data id="FDVAllowDRA_Name" value="true"/>
            <data id="FDVRecoveryPasswordUsageDropDown_Name" value="2"/>
            <data id="FDVRecoveryKeyUsageDropDown_Name" value="2"/>
            <data id="FDVHideRecoveryPage_Name" value="true"/>
            <data id="FDVActiveDirectoryBackup_Name" value="true"/>
            <data id="FDVActiveDirectoryBackupDropDown_Name" value="2"/>
            <data id="FDVRequireActiveDirectoryBackup_Name" value="true"/>
          </Data>
        </Item>
      </Replace>

      <Replace>
        <CmdID>$CmdID$</CmdID>
        <Item>
          <Target>
            <LocURI>./Device/Vendor/MSFT/BitLocker/FixedDrivesRequireEncryption</LocURI>
          </Target>
          <Data>
            <enabled/>
          </Data>
        </Item>
      </Replace>

      <Replace>
        <CmdID>$CmdID$</CmdID>
        <Item>
          <Target>
            <LocURI>./Device/Vendor/MSFT/BitLocker/RemovableDrivesRequireEncryption</LocURI>
          </Target>
          <Data>
            <enabled/>
            <data id="RDVCrossOrg" value="true"/>
          </Data>
        </Item>
      </Replace>

      <Final/>
    </SyncBody>
</SyncML>
```

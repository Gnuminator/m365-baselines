---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-configuration-service-provider
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "5fc4jdzu04jF8hTkORgnOUm/aeQ="
last_modified: Fri, 04 Dec 2026 04:48:18 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-configuration-service-provider
sha256: ca3beff4efdbb86f19600bd927b581e416791de43661ba90faa5a9962417ede7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Policy CSP

The Policy configuration service provider enables the enterprise to configure policies on Windows 10 and Windows 11. Use this configuration service provider to configure any company policies.

The Policy configuration service provider has the following sub-categories:

- Policy/Config/**AreaName** - Handles the policy configuration request from the server.
- Policy/Result/**AreaName** - Provides a read-only path to policies enforced on the device.

## Policy scope

Policy scope is the level at which a policy can be configured. Some policies can only be configured at the device level, meaning the policy will take effect independent of who is logged into the device. Other policies can be configured at the user level, meaning the policy will only take effect for that user. To configure a policy under a specific scope (user vs. device), please use the following paths:

**User scope**:

- **./User/Vendor/MSFT/Policy/Config/*AreaName/PolicyName*** to configure the policy.
- **./User/Vendor/MSFT/Policy/Result/*AreaName/PolicyName*** to get the result.

**Device scope**:

- **./Device/Vendor/MSFT/Policy/Config/*AreaName/PolicyName*** to configure the policy.
- **./Device/Vendor/MSFT/Policy/Result/*AreaName/PolicyName*** to get the result.

Note

For device wide configuration the ***Device/*** portion may be omitted from the path, deeming the following paths respectively equivalent to the paths provided above:

- **./Vendor/MSFT/Policy/Config/*AreaName/PolicyName*** to configure the policy.
- **./Vendor/MSFT/Policy/Result/*AreaName/PolicyName*** to get the result.

The following list shows the Policy configuration service provider nodes:

- ./Device/Vendor/MSFT/Policy
    - Config
        - {AreaName}
            - {PolicyName}
    - ConfigOperations
        - ADMXInstall
            - {AppName}
                - {SettingsType}
                    - {AdmxFileId}
                - Properties
                    - {SettingsType}
                        - {AdmxFileId}
                            - Version
    - Result
        - {AreaName}
            - {PolicyName}
- ./User/Vendor/MSFT/Policy
    - Config
        - {AreaName}
            - {PolicyName}
    - Result
        - {AreaName}
            - {PolicyName}

## Device/Config

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1507 [10.0.10240] and later |

```Device
./Device/Vendor/MSFT/Policy/Config
```

Node for grouping all policies configured by one source. The configuration source can use this path to set policy values and later query any policy value that it previously set. One policy can be configured by multiple configuration sources. If a configuration source wants to query the result of conflict resolution (for example, if Exchange and MDM both attempt to set a value,) the configuration source can use the Policy/Result path to retrieve the resulting value.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |

### Device/Config/{AreaName}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1507 [10.0.10240] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/{AreaName}
```

The area group that can be configured by a single technology for a single provider. Once added, you can't change the value. See the individual Area DDFs for Policy CSP for a list of Areas that can be configured.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |
| Dynamic Node Naming | ClientInventory |

#### Device/Config/{AreaName}/{PolicyName}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1507 [10.0.10240] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/{AreaName}/{PolicyName}
```

Specifies the name/value pair used in the policy. See the individual Area DDFs for more information about the policies available to configure.

The following list shows some tips to help you when configuring policies:

- Separate substring values by Unicode `0xF000` in the XML file.
    Note

    A query from a different caller could provide a different value as each caller could have different values for a named policy.
- In SyncML, wrap this policy with the Atomic command so that the policy settings are treated as a single transaction.
- Supported operations are Add, Get, Delete, and Replace.
- Value type is string.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `null` |
| Access Type | Add, Delete, Get, Replace |
| Dynamic Node Naming | ClientInventory |

## Device/ConfigOperations

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1507 [10.0.10240] and later |

```Device
./Device/Vendor/MSFT/Policy/ConfigOperations
```

The root node for grouping different configuration operations.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |

### Device/ConfigOperations/ADMXInstall

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1709 [10.0.16299] and later |

```Device
./Device/Vendor/MSFT/Policy/ConfigOperations/ADMXInstall
```

Allows settings for ADMX files for Win32 and Desktop Bridge apps to be imported (ingested) by your device and processed into new ADMX-backed policies or preferences. By using ADMXInstall, you can add ADMX-backed policies for those Win32 or Desktop Bridge apps that have been added between OS releases. ADMX-backed policies are ingested to your device by using the Policy CSP URI: ./Vendor/MSFT/Policy/ConfigOperations/ADMXInstall. Each ADMX-backed policy or preference that's added is assigned a unique ID. ADMX files that have been installed by using ConfigOperations/ADMXInstall can later be deleted by using the URI delete operation. Deleting an ADMX file will delete the ADMX file from disk, remove the metadata from the ADMXdefault registry hive, and delete all the policies that were set from the file. The MDM server can also delete all ADMX policies that are tied to a particular app by calling delete on the URI, ./Vendor/MSFT/Policy/ConfigOperations/ADMXInstall/{AppName}.

For more information about using Policy CSP to configure Win32 and Desktop Bridge app policies, see [Win32 and Desktop Bridge app policy configuration](../win32-and-centennial-app-policy-configuration).

Note

The OPAX settings that are managed by the Microsoft Office Customization Tool are not supported by MDM. For more information about this tool, see [Office Customization Tool](/en-us/previous-versions/office/office-2013-resource-kit/cc179097%28v=office.15%29).

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |

#### Device/ConfigOperations/ADMXInstall/{AppName}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1709 [10.0.16299] and later |

```Device
./Device/Vendor/MSFT/Policy/ConfigOperations/ADMXInstall/{AppName}
```

Specifies the name of the Win32 or Desktop Bridge app associated with the ADMX file.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |
| Dynamic Node Naming | UniqueName: Specifies the name of the Win32 or Desktop Bridge app associated with the ADMX file. |

##### Device/ConfigOperations/ADMXInstall/{AppName}/{SettingsType}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1709 [10.0.16299] and later |

```Device
./Device/Vendor/MSFT/Policy/ConfigOperations/ADMXInstall/{AppName}/{SettingsType}
```

Setting Type of Win32 App. Policy Or Preference.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |
| Dynamic Node Naming | UniqueName: Setting Type of Win32 App. Policy Or Preference |

###### Device/ConfigOperations/ADMXInstall/{AppName}/{SettingsType}/{AdmxFileId}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1709 [10.0.16299] and later |

```Device
./Device/Vendor/MSFT/Policy/ConfigOperations/ADMXInstall/{AppName}/{SettingsType}/{AdmxFileId}
```

Unique ID of ADMX file.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |

##### Device/ConfigOperations/ADMXInstall/{AppName}/Properties

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1709 with [KB4520006](https://support.microsoft.com/help/4520006) [10.0.16299.1481] and later  ✅ Windows 10, version 1803 with [KB4519978](https://support.microsoft.com/help/4519978) [10.0.17134.1099] and later  ✅ Windows 10, version 1809 with [KB4520062](https://support.microsoft.com/help/4520062) [10.0.17763.832] and later  ✅ Windows 10, version 1903 with [KB4517211](https://support.microsoft.com/help/4517211) [10.0.18362.387] and later  ✅ Windows 10, version 1909 [10.0.18363] and later |

```Device
./Device/Vendor/MSFT/Policy/ConfigOperations/ADMXInstall/{AppName}/Properties
```

Properties of Win32 App ADMX Ingestion.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |

###### Device/ConfigOperations/ADMXInstall/{AppName}/Properties/{SettingsType}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1709 with [KB4520006](https://support.microsoft.com/help/4520006) [10.0.16299.1481] and later  ✅ Windows 10, version 1803 with [KB4519978](https://support.microsoft.com/help/4519978) [10.0.17134.1099] and later  ✅ Windows 10, version 1809 with [KB4520062](https://support.microsoft.com/help/4520062) [10.0.17763.832] and later  ✅ Windows 10, version 1903 with [KB4517211](https://support.microsoft.com/help/4517211) [10.0.18362.387] and later  ✅ Windows 10, version 1909 [10.0.18363] and later |

```Device
./Device/Vendor/MSFT/Policy/ConfigOperations/ADMXInstall/{AppName}/Properties/{SettingsType}
```

Setting Type of Win32 App. Policy Or Preference.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |
| Dynamic Node Naming | UniqueName: Setting Type of Win32 App. Policy Or Preference |

###### Device/ConfigOperations/ADMXInstall/{AppName}/Properties/{SettingsType}/{AdmxFileId}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1709 with [KB4520006](https://support.microsoft.com/help/4520006) [10.0.16299.1481] and later  ✅ Windows 10, version 1803 with [KB4519978](https://support.microsoft.com/help/4519978) [10.0.17134.1099] and later  ✅ Windows 10, version 1809 with [KB4520062](https://support.microsoft.com/help/4520062) [10.0.17763.832] and later  ✅ Windows 10, version 1903 with [KB4517211](https://support.microsoft.com/help/4517211) [10.0.18362.387] and later  ✅ Windows 10, version 1909 [10.0.18363] and later |

```Device
./Device/Vendor/MSFT/Policy/ConfigOperations/ADMXInstall/{AppName}/Properties/{SettingsType}/{AdmxFileId}
```

Unique ID of ADMX file.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |

###### Device/ConfigOperations/ADMXInstall/{AppName}/Properties/{SettingsType}/{AdmxFileId}/Version

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1709 with [KB4520006](https://support.microsoft.com/help/4520006) [10.0.16299.1481] and later  ✅ Windows 10, version 1803 with [KB4519978](https://support.microsoft.com/help/4519978) [10.0.17134.1099] and later  ✅ Windows 10, version 1809 with [KB4520062](https://support.microsoft.com/help/4520062) [10.0.17763.832] and later  ✅ Windows 10, version 1903 with [KB4517211](https://support.microsoft.com/help/4517211) [10.0.18362.387] and later  ✅ Windows 10, version 1909 [10.0.18363] and later |

```Device
./Device/Vendor/MSFT/Policy/ConfigOperations/ADMXInstall/{AppName}/Properties/{SettingsType}/{AdmxFileId}/Version
```

Version of ADMX file. This can be set by the server to keep a record of the versioning of the ADMX file ingested by the device.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

## Device/Result

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1507 [10.0.10240] and later |

```Device
./Device/Vendor/MSFT/Policy/Result
```

Groups the evaluated policies from all providers that can be configured.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Get |

### Device/Result/{AreaName}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1507 [10.0.10240] and later |

```Device
./Device/Vendor/MSFT/Policy/Result/{AreaName}
```

The area group that can be configured by a single technology independent of the providers. See the individual Area DDFs for Policy CSP for a list of Areas that can be configured.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Get |
| Dynamic Node Naming | ClientInventory |

#### Device/Result/{AreaName}/{PolicyName}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1507 [10.0.10240] and later |

```Device
./Device/Vendor/MSFT/Policy/Result/{AreaName}/{PolicyName}
```

Specifies the name/value pair used in the policy. See the individual Area DDFs for more information about the policies available to configure.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `null` |
| Access Type | Get |
| Dynamic Node Naming | ClientInventory |

## User/Config

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ❌ Pro  ❌ Enterprise  ❌ Education  ❌ IoT Enterprise / IoT Enterprise LTSC |  |

```User
./User/Vendor/MSFT/Policy/Config
```

Node for grouping all policies configured by one source. The configuration source can use this path to set policy values and later query any policy value that it previously set. One policy can be configured by multiple configuration sources. If a configuration source wants to query the result of conflict resolution (for example, if Exchange and MDM both attempt to set a value,) the configuration source can use the Policy/Result path to retrieve the resulting value.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |

### User/Config/{AreaName}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ❌ Pro  ❌ Enterprise  ❌ Education  ❌ IoT Enterprise / IoT Enterprise LTSC |  |

```User
./User/Vendor/MSFT/Policy/Config/{AreaName}
```

The area group that can be configured by a single technology for a single provider. Once added, you can't change the value. See the individual Area DDFs for Policy CSP for a list of Areas that can be configured.

The following list shows some tips to help you when configuring policies:

- Separate substring values by Unicode `0xF000` in the XML file.
    Note

    A query from a different caller could provide a different value as each caller could have different values for a named policy.
- In SyncML, wrap this policy with the Atomic command so that the policy settings are treated as a single transaction.
- Supported operations are Add, Get, Delete, and Replace.
- Value type is string.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |
| Dynamic Node Naming | ClientInventory |

#### User/Config/{AreaName}/{PolicyName}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ❌ Pro  ❌ Enterprise  ❌ Education  ❌ IoT Enterprise / IoT Enterprise LTSC |  |

```User
./User/Vendor/MSFT/Policy/Config/{AreaName}/{PolicyName}
```

Specifies the name/value pair used in the policy. See the individual Area DDFs for more information about the policies available to configure.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `null` |
| Access Type | Add, Delete, Get, Replace |
| Dynamic Node Naming | ClientInventory |

## User/Result

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ❌ Pro  ❌ Enterprise  ❌ Education  ❌ IoT Enterprise / IoT Enterprise LTSC |  |

```User
./User/Vendor/MSFT/Policy/Result
```

Groups the evaluated policies from all providers that can be configured.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Get |

### User/Result/{AreaName}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ❌ Pro  ❌ Enterprise  ❌ Education  ❌ IoT Enterprise / IoT Enterprise LTSC |  |

```User
./User/Vendor/MSFT/Policy/Result/{AreaName}
```

The area group that can be configured by a single technology independent of the providers. See the individual Area DDFs for Policy CSP for a list of Areas that can be configured.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Get |
| Dynamic Node Naming | ClientInventory |

#### User/Result/{AreaName}/{PolicyName}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ❌ Pro  ❌ Enterprise  ❌ Education  ❌ IoT Enterprise / IoT Enterprise LTSC |  |

```User
./User/Vendor/MSFT/Policy/Result/{AreaName}/{PolicyName}
```

Specifies the name/value pair used in the policy. See the individual Area DDFs for more information about the policies available to configure.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `null` |
| Access Type | Get |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |

## Policy Areas

- [AboveLock](policy-csp-abovelock)
- [Accounts](policy-csp-accounts)
- [ActiveXControls](policy-csp-activexcontrols)
- [ADMX_ActiveXInstallService](policy-csp-admx-activexinstallservice)
- [ADMX_AddRemovePrograms](policy-csp-admx-addremoveprograms)
- [ADMX_AdmPwd](policy-csp-admx-admpwd)
- [ADMX_AppCompat](policy-csp-admx-appcompat)
- [ADMX_AppxPackageManager](policy-csp-admx-appxpackagemanager)
- [ADMX_AppXRuntime](policy-csp-admx-appxruntime)
- [ADMX_AttachmentManager](policy-csp-admx-attachmentmanager)
- [ADMX_AuditSettings](policy-csp-admx-auditsettings)
- [ADMX_Bits](policy-csp-admx-bits)
- [ADMX_CipherSuiteOrder](policy-csp-admx-ciphersuiteorder)
- [ADMX_COM](policy-csp-admx-com)
- [ADMX_ControlPanel](policy-csp-admx-controlpanel)
- [ADMX_ControlPanelDisplay](policy-csp-admx-controlpaneldisplay)
- [ADMX_Cpls](policy-csp-admx-cpls)
- [ADMX_CredentialProviders](policy-csp-admx-credentialproviders)
- [ADMX_CredSsp](policy-csp-admx-credssp)
- [ADMX_CredUI](policy-csp-admx-credui)
- [ADMX_CtrlAltDel](policy-csp-admx-ctrlaltdel)
- [ADMX_DataCollection](policy-csp-admx-datacollection)
- [ADMX_DCOM](policy-csp-admx-dcom)
- [ADMX_Desktop](policy-csp-admx-desktop)
- [ADMX_DeviceCompat](policy-csp-admx-devicecompat)
- [ADMX_DeviceGuard](policy-csp-admx-deviceguard)
- [ADMX_DeviceInstallation](policy-csp-admx-deviceinstallation)
- [ADMX_DeviceSetup](policy-csp-admx-devicesetup)
- [ADMX_DFS](policy-csp-admx-dfs)
- [ADMX_DigitalLocker](policy-csp-admx-digitallocker)
- [ADMX_DiskDiagnostic](policy-csp-admx-diskdiagnostic)
- [ADMX_DiskNVCache](policy-csp-admx-disknvcache)
- [ADMX_DiskQuota](policy-csp-admx-diskquota)
- [ADMX_DistributedLinkTracking](policy-csp-admx-distributedlinktracking)
- [ADMX_DnsClient](policy-csp-admx-dnsclient)
- [ADMX_DWM](policy-csp-admx-dwm)
- [ADMX_EAIME](policy-csp-admx-eaime)
- [ADMX_EncryptFilesonMove](policy-csp-admx-encryptfilesonmove)
- [ADMX_EnhancedStorage](policy-csp-admx-enhancedstorage)
- [ADMX_ErrorReporting](policy-csp-admx-errorreporting)
- [ADMX_EventForwarding](policy-csp-admx-eventforwarding)
- [ADMX_EventLog](policy-csp-admx-eventlog)
- [ADMX_EventLogging](policy-csp-admx-eventlogging)
- [ADMX_EventViewer](policy-csp-admx-eventviewer)
- [ADMX_Explorer](policy-csp-admx-explorer)
- [ADMX_ExternalBoot](policy-csp-admx-externalboot)
- [ADMX_FileRecovery](policy-csp-admx-filerecovery)
- [ADMX_FileRevocation](policy-csp-admx-filerevocation)
- [ADMX_FileServerVSSProvider](policy-csp-admx-fileservervssprovider)
- [ADMX_FileSys](policy-csp-admx-filesys)
- [ADMX_FolderRedirection](policy-csp-admx-folderredirection)
- [ADMX_FramePanes](policy-csp-admx-framepanes)
- [ADMX_fthsvc](policy-csp-admx-fthsvc)
- [ADMX_Globalization](policy-csp-admx-globalization)
- [ADMX_GroupPolicy](policy-csp-admx-grouppolicy)
- [ADMX_Help](policy-csp-admx-help)
- [ADMX_HelpAndSupport](policy-csp-admx-helpandsupport)
- [ADMX_hotspotauth](policy-csp-admx-hotspotauth)
- [ADMX_ICM](policy-csp-admx-icm)
- [ADMX_IIS](policy-csp-admx-iis)
- [ADMX_iSCSI](policy-csp-admx-iscsi)
- [ADMX_kdc](policy-csp-admx-kdc)
- [ADMX_Kerberos](policy-csp-admx-kerberos)
- [ADMX_LanmanServer](policy-csp-admx-lanmanserver)
- [ADMX_LanmanWorkstation](policy-csp-admx-lanmanworkstation)
- [ADMX_LeakDiagnostic](policy-csp-admx-leakdiagnostic)
- [ADMX_LinkLayerTopologyDiscovery](policy-csp-admx-linklayertopologydiscovery)
- [ADMX_LocationProviderAdm](policy-csp-admx-locationprovideradm)
- [ADMX_Logon](policy-csp-admx-logon)
- [ADMX_MicrosoftDefenderAntivirus](policy-csp-admx-microsoftdefenderantivirus)
- [ADMX_MMC](policy-csp-admx-mmc)
- [ADMX_MMCSnapins](policy-csp-admx-mmcsnapins)
- [ADMX_MobilePCMobilityCenter](policy-csp-admx-mobilepcmobilitycenter)
- [ADMX_MobilePCPresentationSettings](policy-csp-admx-mobilepcpresentationsettings)
- [ADMX_MSAPolicy](policy-csp-admx-msapolicy)
- [ADMX_msched](policy-csp-admx-msched)
- [ADMX_MSDT](policy-csp-admx-msdt)
- [ADMX_MSI](policy-csp-admx-msi)
- [ADMX_MsiFileRecovery](policy-csp-admx-msifilerecovery)
- [ADMX_MSS-legacy](policy-csp-admx-mss-legacy)
- [ADMX_nca](policy-csp-admx-nca)
- [ADMX_NCSI](policy-csp-admx-ncsi)
- [ADMX_Netlogon](policy-csp-admx-netlogon)
- [ADMX_NetworkConnections](policy-csp-admx-networkconnections)
- [ADMX_OfflineFiles](policy-csp-admx-offlinefiles)
- [ADMX_pca](policy-csp-admx-pca)
- [ADMX_PeerToPeerCaching](policy-csp-admx-peertopeercaching)
- [ADMX_PenTraining](policy-csp-admx-pentraining)
- [ADMX_PerformanceDiagnostics](policy-csp-admx-performancediagnostics)
- [ADMX_Power](policy-csp-admx-power)
- [ADMX_PowerShellExecutionPolicy](policy-csp-admx-powershellexecutionpolicy)
- [ADMX_PreviousVersions](policy-csp-admx-previousversions)
- [ADMX_Printing](policy-csp-admx-printing)
- [ADMX_Printing2](policy-csp-admx-printing2)
- [ADMX_Programs](policy-csp-admx-programs)
- [ADMX_PushToInstall](policy-csp-admx-pushtoinstall)
- [ADMX_QOS](policy-csp-admx-qos)
- [ADMX_Radar](policy-csp-admx-radar)
- [ADMX_Reliability](policy-csp-admx-reliability)
- [ADMX_RemoteAssistance](policy-csp-admx-remoteassistance)
- [ADMX_RemovableStorage](policy-csp-admx-removablestorage)
- [ADMX_RPC](policy-csp-admx-rpc)
- [ADMX_sam](policy-csp-admx-sam)
- [ADMX_Scripts](policy-csp-admx-scripts)
- [ADMX_sdiageng](policy-csp-admx-sdiageng)
- [ADMX_sdiagschd](policy-csp-admx-sdiagschd)
- [ADMX_Securitycenter](policy-csp-admx-securitycenter)
- [ADMX_Sensors](policy-csp-admx-sensors)
- [ADMX_ServerManager](policy-csp-admx-servermanager)
- [ADMX_Servicing](policy-csp-admx-servicing)
- [ADMX_SettingSync](policy-csp-admx-settingsync)
- [ADMX_SharedFolders](policy-csp-admx-sharedfolders)
- [ADMX_Sharing](policy-csp-admx-sharing)
- [ADMX_ShellCommandPromptRegEditTools](policy-csp-admx-shellcommandpromptregedittools)
- [ADMX_Smartcard](policy-csp-admx-smartcard)
- [ADMX_Snmp](policy-csp-admx-snmp)
- [ADMX_SoundRec](policy-csp-admx-soundrec)
- [ADMX_srmfci](policy-csp-admx-srmfci)
- [ADMX_StartMenu](policy-csp-admx-startmenu)
- [ADMX_SystemRestore](policy-csp-admx-systemrestore)
- [ADMX_TabletPCInputPanel](policy-csp-admx-tabletpcinputpanel)
- [ADMX_TabletShell](policy-csp-admx-tabletshell)
- [ADMX_Taskbar](policy-csp-admx-taskbar)
- [ADMX_tcpip](policy-csp-admx-tcpip)
- [ADMX_TerminalServer](policy-csp-admx-terminalserver)
- [ADMX_Thumbnails](policy-csp-admx-thumbnails)
- [ADMX_TouchInput](policy-csp-admx-touchinput)
- [ADMX_TPM](policy-csp-admx-tpm)
- [ADMX_UserExperienceVirtualization](policy-csp-admx-userexperiencevirtualization)
- [ADMX_UserProfiles](policy-csp-admx-userprofiles)
- [ADMX_W32Time](policy-csp-admx-w32time)
- [ADMX_WCM](policy-csp-admx-wcm)
- [ADMX_WDI](policy-csp-admx-wdi)
- [ADMX_WinCal](policy-csp-admx-wincal)
- [ADMX_WindowsColorSystem](policy-csp-admx-windowscolorsystem)
- [ADMX_WindowsConnectNow](policy-csp-admx-windowsconnectnow)
- [ADMX_WindowsExplorer](policy-csp-admx-windowsexplorer)
- [ADMX_WindowsMediaDRM](policy-csp-admx-windowsmediadrm)
- [ADMX_WindowsMediaPlayer](policy-csp-admx-windowsmediaplayer)
- [ADMX_WindowsRemoteManagement](policy-csp-admx-windowsremotemanagement)
- [ADMX_WindowsStore](policy-csp-admx-windowsstore)
- [ADMX_WinInit](policy-csp-admx-wininit)
- [ADMX_WinLogon](policy-csp-admx-winlogon)
- [ADMX_Winsrv](policy-csp-admx-winsrv)
- [ADMX_wlansvc](policy-csp-admx-wlansvc)
- [ADMX_WordWheel](policy-csp-admx-wordwheel)
- [ADMX_WorkFoldersClient](policy-csp-admx-workfoldersclient)
- [ADMX_WPN](policy-csp-admx-wpn)
- [AppDeviceInventory](policy-csp-appdeviceinventory)
- [ApplicationDefaults](policy-csp-applicationdefaults)
- [ApplicationManagement](policy-csp-applicationmanagement)
- [AppRuntime](policy-csp-appruntime)
- [AppVirtualization](policy-csp-appvirtualization)
- [AttachmentManager](policy-csp-attachmentmanager)
- [Audit](policy-csp-audit)
- [Authentication](policy-csp-authentication)
- [Autoplay](policy-csp-autoplay)
- [Bitlocker](policy-csp-bitlocker)
- [BITS](policy-csp-bits)
- [Bluetooth](policy-csp-bluetooth)
- [Browser](policy-csp-browser)
- [Camera](policy-csp-camera)
- [Cellular](policy-csp-cellular)
- [CloudDesktop](policy-csp-clouddesktop)
- [CloudPCDevice](policy-csp-cloudpcdevice)
- [Connectivity](policy-csp-connectivity)
- [ControlPolicyConflict](policy-csp-controlpolicyconflict)
- [CredentialProviders](policy-csp-credentialproviders)
- [CredentialsDelegation](policy-csp-credentialsdelegation)
- [CredentialsUI](policy-csp-credentialsui)
- [Cryptography](policy-csp-cryptography)
- [DataProtection](policy-csp-dataprotection)
- [DataUsage](policy-csp-datausage)
- [Defender](policy-csp-defender)
- [DeliveryOptimization](policy-csp-deliveryoptimization)
- [Desktop](policy-csp-desktop)
- [DesktopAppInstaller](policy-csp-desktopappinstaller)
- [DeviceGuard](policy-csp-deviceguard)
- [DeviceHealthMonitoring](policy-csp-devicehealthmonitoring)
- [DeviceInstallation](policy-csp-deviceinstallation)
- [DeviceLock](policy-csp-devicelock)
- [Display](policy-csp-display)
- [DmaGuard](policy-csp-dmaguard)
- [Eap](policy-csp-eap)
- [Education](policy-csp-education)
- [EnterpriseCloudPrint](policy-csp-enterprisecloudprint)
- [ErrorReporting](policy-csp-errorreporting)
- [EventLogService](policy-csp-eventlogservice)
- [Experience](policy-csp-experience)
- [ExploitGuard](policy-csp-exploitguard)
- [FederatedAuthentication](policy-csp-federatedauthentication)
- [FileExplorer](policy-csp-fileexplorer)
- [FileSystem](policy-csp-filesystem)
- [Games](policy-csp-games)
- [Handwriting](policy-csp-handwriting)
- [HumanPresence](policy-csp-humanpresence)
- [InternetExplorer](policy-csp-internetexplorer)
- [Kerberos](policy-csp-kerberos)
- [KioskBrowser](policy-csp-kioskbrowser)
- [LanmanServer](policy-csp-lanmanserver)
- [LanmanWorkstation](policy-csp-lanmanworkstation)
- [Licensing](policy-csp-licensing)
- [LocalPoliciesSecurityOptions](policy-csp-localpoliciessecurityoptions)
- [LocalSecurityAuthority](policy-csp-lsa)
- [LocalUsersAndGroups](policy-csp-localusersandgroups)
- [LockDown](policy-csp-lockdown)
- [Maps](policy-csp-maps)
- [MemoryDump](policy-csp-memorydump)
- [Messaging](policy-csp-messaging)
- [MixedReality](policy-csp-mixedreality)
- [MSSecurityGuide](policy-csp-mssecurityguide)
- [MSSLegacy](policy-csp-msslegacy)
- [Multitasking](policy-csp-multitasking)
- [NetworkIsolation](policy-csp-networkisolation)
- [NetworkListManager](policy-csp-networklistmanager)
- [NewsAndInterests](policy-csp-newsandinterests)
- [Notifications](policy-csp-notifications)
- [NTLM](policy-csp-ntlm)
- [Power](policy-csp-power)
- [Printers](policy-csp-printers)
- [Privacy](policy-csp-privacy)
- [RemoteAssistance](policy-csp-remoteassistance)
- [RemoteDesktop](policy-csp-remotedesktop)
- [RemoteDesktopServices](policy-csp-remotedesktopservices)
- [RemoteManagement](policy-csp-remotemanagement)
- [RemoteProcedureCall](policy-csp-remoteprocedurecall)
- [RemoteShell](policy-csp-remoteshell)
- [RestrictedGroups](policy-csp-restrictedgroups)
- [Run](policy-csp-run)
- [Search](policy-csp-search)
- [SecureBoot](policy-csp-secureboot)
- [Security](policy-csp-security)
- [ServiceControlManager](policy-csp-servicecontrolmanager)
- [Settings](policy-csp-settings)
- [SettingsSync](policy-csp-settingssync)
- [SmartScreen](policy-csp-smartscreen)
- [Speech](policy-csp-speech)
- [Start](policy-csp-start)
- [Stickers](policy-csp-stickers)
- [Storage](policy-csp-storage)
- [Sudo](policy-csp-sudo)
- [System](policy-csp-system)
- [SystemServices](policy-csp-systemservices)
- [TaskManager](policy-csp-taskmanager)
- [TaskScheduler](policy-csp-taskscheduler)
- [TenantDefinedTelemetry](policy-csp-tenantdefinedtelemetry)
- [TenantRestrictions](policy-csp-tenantrestrictions)
- [TextInput](policy-csp-textinput)
- [TimeLanguageSettings](policy-csp-timelanguagesettings)
- [Troubleshooting](policy-csp-troubleshooting)
- [Update](policy-csp-update)
- [UserRights](policy-csp-userrights)
- [VirtualizationBasedTechnology](policy-csp-virtualizationbasedtechnology)
- [WebThreatDefense](policy-csp-webthreatdefense)
- [Wifi](policy-csp-wifi)
- [WindowsAI](policy-csp-windowsai)
- [WindowsAutopilot](policy-csp-windowsautopilot)
- [WindowsConnectionManager](policy-csp-windowsconnectionmanager)
- [WindowsDefenderSecurityCenter](policy-csp-windowsdefendersecuritycenter)
- [WindowsInkWorkspace](policy-csp-windowsinkworkspace)
- [WindowsLogon](policy-csp-windowslogon)
- [WindowsPowerShell](policy-csp-windowspowershell)
- [WindowsSandbox](policy-csp-windowssandbox)
- [WirelessDisplay](policy-csp-wirelessdisplay)

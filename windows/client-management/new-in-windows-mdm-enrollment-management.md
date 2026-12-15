---
source: https://learn.microsoft.com/windows/client-management/new-in-windows-mdm-enrollment-management
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9S+bSjFFJhN1odZOXHX6g1rsGLs="
last_modified: Fri, 04 Dec 2026 17:46:25 GMT
learn_updated_at: 2025-08-04T17:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/new-in-windows-mdm-enrollment-management
sha256: a4d5e93e476a0d0ef14ba9b117ac7a762a2752043290d53ae8ffc68c2dcda4b1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What's new in MDM enrollment and management

This article provides information about what's new in mobile device management (MDM) enrollment and management experience across all Windows devices. This article also provides details about the breaking changes and known issues and frequently asked questions.

For details about Microsoft mobile device management protocols for Windows, see [\[MS-MDM\]: Mobile Device Management Protocol](/en-us/openspecs/windows_protocols/ms-mdm/33769a92-ac31-47ef-ae7b-dc8501f7104f) and [\[MS-MDE2\]: Mobile Device Enrollment Protocol Version 2](https://go.microsoft.com/fwlink/p/?LinkId=619347).

## What's new in MDM for Windows 11, version 22H2

| New or updated article | Description |
| --- | --- |
| [DeviceStatus](mdm/devicestatus-csp) | Added the following node:- MDMClientCertAttestation |
| [eUUICs](mdm/euiccs-csp) | Added the following node:- IsDiscoveryServer |
| [PersonalDataEncryption](mdm/personaldataencryption-csp) | New CSP |
| [Policy CSP](mdm/policy-configuration-service-provider) | Added the following nodes:- Accounts/RestrictToEnterpriseDeviceAuthenticationOnly<br>- DesktopAppInstaller/EnableAdditionalSources<br>- DesktopAppInstaller/EnableAllowedSources<br>- DesktopAppInstaller/EnableAppInstaller<br>- DesktopAppInstaller/EnableDefaultSource<br>- DesktopAppInstaller/EnableExperimentalFeatures<br>- DesktopAppInstaller/EnableHashOverride<br>- DesktopAppInstaller/EnableLocalManifestFiles<br>- DesktopAppInstaller/EnableMicrosoftStoreSource<br>- DesktopAppInstaller/EnableMSAppInstallerProtocol<br>- DesktopAppInstaller/EnableSettings<br>- DesktopAppInstaller/SourceAutoUpdateInterval<br>- Education/EnableEduThemes<br>- Experience/AllowSpotlightCollectionOnDesktop<br>- FileExplorer/DisableGraphRecentItems<br>- HumanPresence/ForceInstantDim<br>- InternetExplorer/EnableGlobalWindowListInIEMode<br>- InternetExplorer/HideIEAppRetirementNotification<br>- InternetExplorer/ResetZoomForDialogInIEMode<br>- LocalSecurityAuthority/AllowCustomSSPsAPs<br>- LocalSecurityAuthority/ConfigureLsaProtectedProcess<br>- MixedReality/AllowCaptivePortalBeforeLogon<br>- MixedReality/AllowLaunchUriInSingleAppKiosk<br>- MixedReality/AutoLogonUser<br>- MixedReality/ConfigureMovingPlatform<br>- MixedReality/ConfigureNtpClient<br>- MixedReality/ManualDownDirectionDisabled<br>- MixedReality/NtpClientEnabled<br>- MixedReality/SkipCalibrationDuringSetup<br>- MixedReality/SkipTrainingDuringSetup<br>- NetworkListManager/AllowedTlsAuthenticationEndpoints<br>- NetworkListManager/ConfiguredTLSAuthenticationNetworkName<br>- Printers/ConfigureCopyFilesPolicy<br>- Printers/ConfigureDriverValidationLevel<br>- Printers/ConfigureIppPageCountsPolicy<br>- Printers/ConfigureRedirectionGuard<br>- Printers/ConfigureRpcConnectionPolicy<br>- Printers/ConfigureRpcListenerPolicy<br>- Printers/ConfigureRpcTcpPort<br>- Printers/ManageDriverExclusionList<br>- Printers/RestrictDriverInstallationToAdministrators<br>- RemoteDesktopServices/DoNotAllowWebAuthnRedirection<br>- Search/AllowSearchHighlights<br>- Search/DisableSearch<br>- SharedPC/EnableSharedPCModeWithOneDriveSync<br>- Start/DisableControlCenter<br>- Start/DisableEditingQuickSettings<br>- Start/HideRecommendedSection<br>- Start/HideTaskViewButton<br>- Start/SimplifyQuickSettings<br>- Stickers/EnableStickers<br>- Textinput/allowimenetworkaccess<br>- Update/NoUpdateNotificationDuringActiveHours<br>- WebThreatDefense/EnableService<br>- WebThreatDefense/NotifyMalicious<br>- WebThreatDefense/NotifyPasswordReuse<br>- WebThreatDefense/NotifyUnsafeApp<br>- Windowslogon/EnableMPRNotifications |
| [SecureAssessment](mdm/secureassessment-csp) | Added the following node:- Assessments |
| [WindowsAutopilot](mdm/windowsautopilot-csp) | Added the following node:- HardwareMismatchRemediationData |

## What's new in MDM for Windows 11, version 21H2

| New or updated article | Description |
| --- | --- |
| [Policy CSP](mdm/policy-configuration-service-provider) | Added the following nodes:- Kerberos/PKInitHashAlgorithmConfiguration<br>- Kerberos/PKInitHashAlgorithmSHA1<br>- Kerberos/PKInitHashAlgorithmSHA256<br>- Kerberos/PKInitHashAlgorithmSHA384<br>- Kerberos/PKInitHashAlgorithmSHA512<br>- NewsAndInterests/AllowNewsAndInterests<br>- Experiences/ConfigureChatIcon<br>- Start/ConfigureStartPins<br>- Virtualizationbasedtechnology/HypervisorEnforcedCodeIntegrity<br>- Virtualizationbasedtechnology/RequireUEFIMemoryAttributesTable |
| [DMClient CSP](mdm/dmclient-csp) | Updated the description of the following nodes:- Provider/ProviderID/ConfigLock/Lock<br>- Provider/ProviderID/ConfigLock/UnlockDuration<br>- Provider/ProviderID/ConfigLock/SecuredCore |
| [PrinterProvisioning](mdm/universalprint-csp) | New CSP |

## What's new in MDM for Windows 10, version 20H2

| New or updated article | Description |
| --- | --- |
| [Policy CSP](mdm/policy-configuration-service-provider) | Added the following nodes:- Experience/DisableCloudOptimizedContent<br>- LocalUsersAndGroups/Configure<br>- MixedReality/AADGroupMembershipCacheValidityInDays<br>- MixedReality/BrightnessButtonDisabled<br>- MixedReality/FallbackDiagnostics<br>- MixedReality/MicrophoneDisabled<br>- MixedReality/VolumeButtonDisabled<br>- Multitasking/BrowserAltTabBlowout |
| [SurfaceHub CSP](mdm/surfacehub-csp) | Added the following new node:- Properties/SleepMode |
| [WindowsDefenderApplicationGuard CSP](mdm/windowsdefenderapplicationguard-csp) | Updated the description of the following node:- Settings/AllowWindowsDefenderApplicationGuard |

## What's new in MDM for Windows 10, version 2004

| New or updated article | Description |
| --- | --- |
| [Policy CSP](mdm/policy-configuration-service-provider) | Added the following nodes:- ApplicationManagement/BlockNonAdminUserInstall<br>- Bluetooth/SetMinimumEncryptionKeySize<br>- DeliveryOptimization/DOCacheHostSource<br>- DeliveryOptimization/DOMaxBackgroundDownloadBandwidth<br>- DeliveryOptimization/DOMaxForegroundDownloadBandwidth<br>- Education/AllowGraphingCalculator<br>- TextInput/ConfigureJapaneseIMEVersion<br>- TextInput/ConfigureSimplifiedChineseIMEVersion<br>- TextInput/ConfigureTraditionalChineseIMEVersion Updated the following policy:<br>- DeliveryOptimization/DOCacheHost Deprecated the following policies:<br>- DeliveryOptimization/DOMaxDownloadBandwidth<br>- DeliveryOptimization/DOMaxUploadBandwidth<br>- DeliveryOptimization/DOPercentageMaxDownloadBandwidth |
| [DevDetail CSP](mdm/devdetail-csp) | Added the following new node:- Ext/Microsoft/DNSComputerName |
| [EnterpriseModernAppManagement CSP](mdm/enterprisemodernappmanagement-csp) | Added the following node:- IsStub |
| [SUPL CSP](mdm/supl-csp) | Added the following node:- FullVersion |

## What's new in MDM for Windows 10, version 1909

| New or updated article | Description |
| --- | --- |
| [BitLocker CSP](mdm/bitlocker-csp) | Added the following nodes:- ConfigureRecoveryPasswordRotation<br>- RotateRecoveryPasswords<br>- RotateRecoveryPasswordsStatus<br>- RotateRecoveryPasswordsRequestID |

## What's new in MDM for Windows 10, version 1903

| New or updated article | Description |
| --- | --- |
| [Policy CSP](mdm/policy-configuration-service-provider) | Added the following nodes:- DeliveryOptimization/DODelayCacheServerFallbackBackground<br>- DeliveryOptimization/DODelayCacheServerFallbackForeground<br>- DeviceHealthMonitoring/AllowDeviceHealthMonitoring<br>- DeviceHealthMonitoring/ConfigDeviceHealthMonitoringScope<br>- DeviceHealthMonitoring/ConfigDeviceHealthMonitoringUploadDestination<br>- DeviceInstallation/AllowInstallationOfMatchingDeviceInstanceIDs<br>- DeviceInstallation/PreventInstallationOfMatchingDeviceInstanceIDs<br>- Experience/ShowLockOnUserTile<br>- InternetExplorer/AllowEnhancedSuggestionsInAddressBar<br>- InternetExplorer/DisableActiveXVersionListAutoDownload<br>- InternetExplorer/DisableCompatView<br>- InternetExplorer/DisableFeedsBackgroundSync<br>- InternetExplorer/DisableGeolocation<br>- InternetExplorer/DisableWebAddressAutoComplete<br>- InternetExplorer/NewTabDefaultPage<br>- Power/EnergySaverBatteryThresholdOnBattery<br>- Power/EnergySaverBatteryThresholdPluggedIn<br>- Power/SelectLidCloseActionOnBatterybr&gt;<br>- Power/SelectLidCloseActionPluggedIn<br>- Power/SelectPowerButtonActionOnBattery<br>- Power/SelectPowerButtonActionPluggedIn<br>- Power/SelectSleepButtonActionOnBattery<br>- Power/SelectSleepButtonActionPluggedIn<br>- Power/TurnOffHybridSleepOnBattery<br>- Power/TurnOffHybridSleepPluggedIn<br>- Power/UnattendedSleepTimeoutOnBattery<br>- Power/UnattendedSleepTimeoutPluggedIn<br>- Privacy/LetAppsActivateWithVoice<br>- Privacy/LetAppsActivateWithVoiceAboveLock<br>- Search/AllowFindMyFiles<br>- ServiceControlManager/SvchostProcessMitigation<br>- System/AllowCommercialDataPipelinebr&gt;<br>- System/TurnOffFileHistory<br>- TimeLanguageSettings/ConfigureTimeZonebr&gt;<br>- Troubleshooting/AllowRecommendations<br>- Update/AutomaticMaintenanceWakeUp<br>- Update/ConfigureDeadlineForFeatureUpdates<br>- Update/ConfigureDeadlineForQualityUpdates<br>- Update/ConfigureDeadlineGracePeriod<br>- WindowsLogon/AllowAutomaticRestartSignOn<br>- WindowsLogon/ConfigAutomaticRestartSignOn<br>- WindowsLogon/EnableFirstLogonAnimation |
| [Policy CSP - Audit](mdm/policy-csp-audit) | Added the new Audit policy CSP. |
| [ApplicationControl CSP](mdm/applicationcontrol-csp) | Added the new CSP. |
| [Defender CSP](mdm/defender-csp) | Added the following new nodes:- Health/TamperProtectionEnabled<br>- Health/IsVirtualMachine<br>- Configuration<br>- Configuration/TamperProtection<br>- Configuration/EnableFileHashComputation |
| [DiagnosticLog CSP](mdm/diagnosticlog-csp) [DiagnosticLog DDF](mdm/diagnosticlog-ddf) | Added version 1.4 of the CSP. Added the new 1.4 version of the DDF. Added the following new nodes:- Policy<br>- Policy/Channels<br>- Policy/Channels/ChannelName<br>- Policy/Channels/ChannelName/MaximumFileSize<br>- Policy/Channels/ChannelName/SDDL<br>- Policy/Channels/ChannelName/ActionWhenFull<br>- Policy/Channels/ChannelName/Enabled<br>- DiagnosticArchive<br>- DiagnosticArchive/ArchiveDefinition<br>- DiagnosticArchive/ArchiveResults |
| [EnrollmentStatusTracking CSP](mdm/enrollmentstatustracking-csp) | Added the new CSP. |
| [PassportForWork CSP](mdm/passportforwork-csp) | Added the following new nodes:- SecurityKey<br>- SecurityKey/UseSecurityKeyForSignin |

## What's new in MDM for Windows 10, version 1809

| New or updated article | Description |
| --- | --- |
| [Policy CSP](mdm/policy-configuration-service-provider) | Added the following nodes:- ApplicationManagement/LaunchAppAfterLogOn<br>- ApplicationManagement/ScheduleForceRestartForUpdateFailures<br>- Authentication/EnableFastFirstSignIn (Preview mode only<br>- Authentication/EnableWebSignIn (Preview mode only<br>- Authentication/PreferredAadTenantDomainName<br>- Browser/AllowFullScreenMode<br>- Browser/AllowPrelaunch<br>- Browser/AllowPrinting<br>- Browser/AllowSavingHistory<br>- Browser/AllowSideloadingOfExtensions<br>- Browser/AllowTabPreloading<br>- Browser/AllowWebContentOnNewTabPage<br>- Browser/ConfigureFavoritesBar<br>- Browser/ConfigureHomeButton<br>- Browser/ConfigureKioskMode<br>- Browser/ConfigureKioskResetAfterIdleTimeout<br>- Browser/ConfigureOpenMicrosoftEdgeWith<br>- Browser/ConfigureTelemetryForMicrosoft365Analytics<br>- Browser/PreventCertErrorOverrides<br>- Browser/SetHomeButtonURL<br>- Browser/SetNewTabPageURL<br>- Browser/UnlockHomeButton<br>- Defender/CheckForSignaturesBeforeRunningScan<br>- Defender/DisableCatchupFullScan<br>- Defender/DisableCatchupQuickScan<br>- Defender/EnableLowCPUPriority<br>- Defender/SignatureUpdateFallbackOrder<br>- Defender/SignatureUpdateFileSharesSources<br>- DeviceGuard/ConfigureSystemGuardLaunch<br>- DeviceInstallation/AllowInstallationOfMatchingDeviceIDs<br>- DeviceInstallation/AllowInstallationOfMatchingDeviceSetupClasses<br>- DeviceInstallation/PreventDeviceMetadataFromNetwork<br>- DeviceInstallation/PreventInstallationOfDevicesNotDescribedByOtherPolicySettings<br>- DmaGuard/DeviceEnumerationPolicy<br>- Experience/AllowClipboardHistory<br>- Experience/DoNotSyncBrowserSettings<br>- Experience/PreventUsersFromTurningOnBrowserSyncing<br>- Kerberos/UPNNameHints<br>- Privacy/AllowCrossDeviceClipboard<br>- Privacy/DisablePrivacyExperience<br>- Privacy/UploadUserActivities<br>- Security/RecoveryEnvironmentAuthentication<br>- System/AllowDeviceNameInDiagnosticData<br>- System/ConfigureMicrosoft365UploadEndpoint<br>- System/DisableDeviceDelete<br>- System/DisableDiagnosticDataViewer<br>- Storage/RemovableDiskDenyWriteAccess<br>- TaskManager/AllowEndTask<br>- Update/DisableWUfBSafeguards<br>- Update/EngagedRestartDeadlineForFeatureUpdates<br>- Update/EngagedRestartSnoozeScheduleForFeatureUpdates<br>- Update/EngagedRestartTransitionScheduleForFeatureUpdates<br>- Update/SetDisablePauseUXAccess<br>- Update/SetDisableUXWUAccess<br>- WindowsDefenderSecurityCenter/DisableClearTpmButton<br>- WindowsDefenderSecurityCenter/DisableTpmFirmwareUpdateWarning<br>- WindowsDefenderSecurityCenter/HideWindowsSecurityNotificationAreaControl<br>- WindowsLogon/DontDisplayNetworkSelectionUI |
| [BitLocker CSP](mdm/bitlocker-csp) | Added a new node AllowStandardUserEncryption.- Added support for Pro edition. |
| [Defender CSP](mdm/defender-csp) | Added a new node Health/ProductStatus. |
| [DevDetail CSP](mdm/devdetail-csp) | Added a new node SMBIOSSerialNumber. |
| [EnterpriseModernAppManagement CSP](mdm/enterprisemodernappmanagement-csp) | Added Non-Removable setting under AppManagement node. |
| [Office CSP](mdm/office-csp) | Added FinalStatus setting. |
| [PassportForWork CSP](mdm/passportforwork-csp) | Added new settings. |
| [RemoteWipe CSP](mdm/remotewipe-csp) | Added new settings. |
| [SUPL CSP](mdm/supl-csp) | Added three new certificate nodes. |
| [TenantLockdown CSP](mdm/tenantlockdown-csp) | Added new CSP. |
| [Wifi CSP](mdm/wifi-csp) | Added a new node WifiCost. |
| [WindowsDefenderApplicationGuard CSP](mdm/windowsdefenderapplicationguard-csp) | Added new settings. |
| [WindowsLicensing CSP](mdm/windowslicensing-csp) | Added S mode settings and SyncML examples. |
| [Win32CompatibilityAppraiser CSP](mdm/win32compatibilityappraiser-csp) | New CSP. |

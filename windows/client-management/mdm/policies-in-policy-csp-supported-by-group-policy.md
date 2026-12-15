---
source: https://learn.microsoft.com/windows/client-management/mdm/policies-in-policy-csp-supported-by-group-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "m1KBGQqVrkuU5PapBZSkvA4HjdE="
last_modified: Fri, 04 Dec 2026 05:18:36 GMT
learn_updated_at: 2024-06-28T22:54:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policies-in-policy-csp-supported-by-group-policy
sha256: af9ed2c5166a31cfc97b5259ba4013da27f037d66146ce73447fdf05db67bb4c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Policies in Policy CSP supported by Group Policy

This article lists the policies in Policy CSP that have a group policy mapping.

## AboveLock

- [AllowCortanaAboveLock](policy-csp-abovelock)

## Accounts

- [RestrictToEnterpriseDeviceAuthenticationOnly](policy-csp-accounts)

## ApplicationDefaults

- [DefaultAssociationsConfiguration](policy-csp-applicationdefaults)
- [EnableAppUriHandlers](policy-csp-applicationdefaults)

## ApplicationManagement

- [RequirePrivateStoreOnly](policy-csp-applicationmanagement)
- [MSIAlwaysInstallWithElevatedPrivileges](policy-csp-applicationmanagement)
- [AllowAllTrustedApps](policy-csp-applicationmanagement)
- [AllowAppStoreAutoUpdate](policy-csp-applicationmanagement)
- [AllowAutomaticAppArchiving](policy-csp-applicationmanagement)
- [AllowDeveloperUnlock](policy-csp-applicationmanagement)
- [AllowGameDVR](policy-csp-applicationmanagement)
- [AllowSharedUserAppData](policy-csp-applicationmanagement)
- [MSIAllowUserControlOverInstall](policy-csp-applicationmanagement)
- [RestrictAppDataToSystemVolume](policy-csp-applicationmanagement)
- [RestrictAppToSystemVolume](policy-csp-applicationmanagement)
- [DisableStoreOriginatedApps](policy-csp-applicationmanagement)
- [BlockNonAdminUserInstall](policy-csp-applicationmanagement)

## Audit

- [AccountLogon_AuditCredentialValidation](policy-csp-audit)
- [AccountLogon_AuditKerberosAuthenticationService](policy-csp-audit)
- [AccountLogon_AuditKerberosServiceTicketOperations](policy-csp-audit)
- [AccountLogon_AuditOtherAccountLogonEvents](policy-csp-audit)
- [AccountManagement_AuditApplicationGroupManagement](policy-csp-audit)
- [AccountManagement_AuditComputerAccountManagement](policy-csp-audit)
- [AccountManagement_AuditDistributionGroupManagement](policy-csp-audit)
- [AccountManagement_AuditOtherAccountManagementEvents](policy-csp-audit)
- [AccountManagement_AuditSecurityGroupManagement](policy-csp-audit)
- [AccountManagement_AuditUserAccountManagement](policy-csp-audit)
- [DetailedTracking_AuditDPAPIActivity](policy-csp-audit)
- [DetailedTracking_AuditPNPActivity](policy-csp-audit)
- [DetailedTracking_AuditProcessCreation](policy-csp-audit)
- [DetailedTracking_AuditProcessTermination](policy-csp-audit)
- [DetailedTracking_AuditRPCEvents](policy-csp-audit)
- [DetailedTracking_AuditTokenRightAdjusted](policy-csp-audit)
- [DSAccess_AuditDetailedDirectoryServiceReplication](policy-csp-audit)
- [DSAccess_AuditDirectoryServiceAccess](policy-csp-audit)
- [DSAccess_AuditDirectoryServiceChanges](policy-csp-audit)
- [DSAccess_AuditDirectoryServiceReplication](policy-csp-audit)
- [AccountLogonLogoff_AuditAccountLockout](policy-csp-audit)
- [AccountLogonLogoff_AuditUserDeviceClaims](policy-csp-audit)
- [AccountLogonLogoff_AuditGroupMembership](policy-csp-audit)
- [AccountLogonLogoff_AuditIPsecExtendedMode](policy-csp-audit)
- [AccountLogonLogoff_AuditIPsecMainMode](policy-csp-audit)
- [AccountLogonLogoff_AuditIPsecQuickMode](policy-csp-audit)
- [AccountLogonLogoff_AuditLogoff](policy-csp-audit)
- [AccountLogonLogoff_AuditLogon](policy-csp-audit)
- [AccountLogonLogoff_AuditNetworkPolicyServer](policy-csp-audit)
- [AccountLogonLogoff_AuditOtherLogonLogoffEvents](policy-csp-audit)
- [AccountLogonLogoff_AuditSpecialLogon](policy-csp-audit)
- [ObjectAccess_AuditApplicationGenerated](policy-csp-audit)
- [ObjectAccess_AuditCertificationServices](policy-csp-audit)
- [ObjectAccess_AuditDetailedFileShare](policy-csp-audit)
- [ObjectAccess_AuditFileShare](policy-csp-audit)
- [ObjectAccess_AuditFileSystem](policy-csp-audit)
- [ObjectAccess_AuditFilteringPlatformConnection](policy-csp-audit)
- [ObjectAccess_AuditFilteringPlatformPacketDrop](policy-csp-audit)
- [ObjectAccess_AuditHandleManipulation](policy-csp-audit)
- [ObjectAccess_AuditKernelObject](policy-csp-audit)
- [ObjectAccess_AuditOtherObjectAccessEvents](policy-csp-audit)
- [ObjectAccess_AuditRegistry](policy-csp-audit)
- [ObjectAccess_AuditRemovableStorage](policy-csp-audit)
- [ObjectAccess_AuditSAM](policy-csp-audit)
- [ObjectAccess_AuditCentralAccessPolicyStaging](policy-csp-audit)
- [PolicyChange_AuditPolicyChange](policy-csp-audit)
- [PolicyChange_AuditAuthenticationPolicyChange](policy-csp-audit)
- [PolicyChange_AuditAuthorizationPolicyChange](policy-csp-audit)
- [PolicyChange_AuditFilteringPlatformPolicyChange](policy-csp-audit)
- [PolicyChange_AuditMPSSVCRuleLevelPolicyChange](policy-csp-audit)
- [PolicyChange_AuditOtherPolicyChangeEvents](policy-csp-audit)
- [PrivilegeUse_AuditNonSensitivePrivilegeUse](policy-csp-audit)
- [PrivilegeUse_AuditOtherPrivilegeUseEvents](policy-csp-audit)
- [PrivilegeUse_AuditSensitivePrivilegeUse](policy-csp-audit)
- [System_AuditIPsecDriver](policy-csp-audit)
- [System_AuditOtherSystemEvents](policy-csp-audit)
- [System_AuditSecurityStateChange](policy-csp-audit)
- [System_AuditSecuritySystemExtension](policy-csp-audit)
- [System_AuditSystemIntegrity](policy-csp-audit)

## Authentication

- [AllowSecondaryAuthenticationDevice](policy-csp-authentication)

## BITS

- [JobInactivityTimeout](policy-csp-bits)
- [BandwidthThrottlingStartTime](policy-csp-bits)
- [BandwidthThrottlingEndTime](policy-csp-bits)
- [BandwidthThrottlingTransferRate](policy-csp-bits)
- [CostedNetworkBehaviorForegroundPriority](policy-csp-bits)
- [CostedNetworkBehaviorBackgroundPriority](policy-csp-bits)

## Browser

- [AllowAddressBarDropdown](policy-csp-browser)
- [AllowAutofill](policy-csp-browser)
- [AllowCookies](policy-csp-browser)
- [AllowDeveloperTools](policy-csp-browser)
- [AllowDoNotTrack](policy-csp-browser)
- [AllowExtensions](policy-csp-browser)
- [AllowFlash](policy-csp-browser)
- [AllowFlashClickToRun](policy-csp-browser)
- [AllowFullScreenMode](policy-csp-browser)
- [AllowInPrivate](policy-csp-browser)
- [AllowMicrosoftCompatibilityList](policy-csp-browser)
- [ConfigureTelemetryForMicrosoft365Analytics](policy-csp-browser)
- [AllowPasswordManager](policy-csp-browser)
- [AllowPopups](policy-csp-browser)
- [AllowPrinting](policy-csp-browser)
- [AllowSavingHistory](policy-csp-browser)
- [AllowSearchEngineCustomization](policy-csp-browser)
- [AllowSearchSuggestionsinAddressBar](policy-csp-browser)
- [AllowSideloadingOfExtensions](policy-csp-browser)
- [AllowSmartScreen](policy-csp-browser)
- [AllowWebContentOnNewTabPage](policy-csp-browser)
- [AlwaysEnableBooksLibrary](policy-csp-browser)
- [ClearBrowsingDataOnExit](policy-csp-browser)
- [ConfigureAdditionalSearchEngines](policy-csp-browser)
- [ConfigureFavoritesBar](policy-csp-browser)
- [ConfigureHomeButton](policy-csp-browser)
- [ConfigureOpenMicrosoftEdgeWith](policy-csp-browser)
- [DisableLockdownOfStartPages](policy-csp-browser)
- [EnableExtendedBooksTelemetry](policy-csp-browser)
- [AllowTabPreloading](policy-csp-browser)
- [AllowPrelaunch](policy-csp-browser)
- [EnterpriseModeSiteList](policy-csp-browser)
- [PreventTurningOffRequiredExtensions](policy-csp-browser)
- [HomePages](policy-csp-browser)
- [LockdownFavorites](policy-csp-browser)
- [ConfigureKioskMode](policy-csp-browser)
- [ConfigureKioskResetAfterIdleTimeout](policy-csp-browser)
- [PreventAccessToAboutFlagsInMicrosoftEdge](policy-csp-browser)
- [PreventFirstRunPage](policy-csp-browser)
- [PreventCertErrorOverrides](policy-csp-browser)
- [PreventSmartScreenPromptOverride](policy-csp-browser)
- [PreventSmartScreenPromptOverrideForFiles](policy-csp-browser)
- [PreventLiveTileDataCollection](policy-csp-browser)
- [PreventUsingLocalHostIPAddressForWebRTC](policy-csp-browser)
- [ProvisionFavorites](policy-csp-browser)
- [SendIntranetTraffictoInternetExplorer](policy-csp-browser)
- [SetDefaultSearchEngine](policy-csp-browser)
- [SetHomeButtonURL](policy-csp-browser)
- [SetNewTabPageURL](policy-csp-browser)
- [ShowMessageWhenOpeningSitesInInternetExplorer](policy-csp-browser)
- [SyncFavoritesBetweenIEAndMicrosoftEdge](policy-csp-browser)
- [UnlockHomeButton](policy-csp-browser)
- [UseSharedFolderForBooks](policy-csp-browser)

## Camera

- [AllowCamera](policy-csp-camera)

## Cellular

- [LetAppsAccessCellularData](policy-csp-cellular)
- [LetAppsAccessCellularData_ForceAllowTheseApps](policy-csp-cellular)
- [LetAppsAccessCellularData_ForceDenyTheseApps](policy-csp-cellular)
- [LetAppsAccessCellularData_UserInControlOfTheseApps](policy-csp-cellular)

## Connectivity

- [AllowCellularDataRoaming](policy-csp-connectivity)
- [AllowPhonePCLinking](policy-csp-connectivity)
- [DisallowNetworkConnectivityActiveTests](policy-csp-connectivity)

## Cryptography

- [AllowFipsAlgorithmPolicy](policy-csp-cryptography)
- [TLSCipherSuites](policy-csp-cryptography)
- [ConfigureEllipticCurveCryptography](policy-csp-cryptography)

## Defender

- [AllowArchiveScanning](policy-csp-defender)
- [AllowBehaviorMonitoring](policy-csp-defender)
- [AllowCloudProtection](policy-csp-defender)
- [AllowEmailScanning](policy-csp-defender)
- [AllowFullScanOnMappedNetworkDrives](policy-csp-defender)
- [AllowFullScanRemovableDriveScanning](policy-csp-defender)
- [AllowIOAVProtection](policy-csp-defender)
- [AllowOnAccessProtection](policy-csp-defender)
- [AllowRealtimeMonitoring](policy-csp-defender)
- [AllowScanningNetworkFiles](policy-csp-defender)
- [AllowUserUIAccess](policy-csp-defender)
- [AttackSurfaceReductionOnlyExclusions](policy-csp-defender)
- [AttackSurfaceReductionRules](policy-csp-defender)
- [AvgCPULoadFactor](policy-csp-defender)
- [CloudBlockLevel](policy-csp-defender)
- [CloudExtendedTimeout](policy-csp-defender)
- [ControlledFolderAccessAllowedApplications](policy-csp-defender)
- [CheckForSignaturesBeforeRunningScan](policy-csp-defender)
- [SecurityIntelligenceLocation](policy-csp-defender)
- [ControlledFolderAccessProtectedFolders](policy-csp-defender)
- [DaysToRetainCleanedMalware](policy-csp-defender)
- [DisableCatchupFullScan](policy-csp-defender)
- [DisableCatchupQuickScan](policy-csp-defender)
- [EnableControlledFolderAccess](policy-csp-defender)
- [EnableLowCPUPriority](policy-csp-defender)
- [EnableNetworkProtection](policy-csp-defender)
- [ExcludedPaths](policy-csp-defender)
- [ExcludedExtensions](policy-csp-defender)
- [ExcludedProcesses](policy-csp-defender)
- [PUAProtection](policy-csp-defender)
- [RealTimeScanDirection](policy-csp-defender)
- [ScanParameter](policy-csp-defender)
- [ScheduleQuickScanTime](policy-csp-defender)
- [ScheduleScanDay](policy-csp-defender)
- [ScheduleScanTime](policy-csp-defender)
- [SignatureUpdateFallbackOrder](policy-csp-defender)
- [SignatureUpdateFileSharesSources](policy-csp-defender)
- [SignatureUpdateInterval](policy-csp-defender)
- [SubmitSamplesConsent](policy-csp-defender)
- [ThreatSeverityDefaultAction](policy-csp-defender)

## DeliveryOptimization

- [DODownloadMode](policy-csp-deliveryoptimization)
- [DOGroupId](policy-csp-deliveryoptimization)
- [DOMaxCacheSize](policy-csp-deliveryoptimization)
- [DOAbsoluteMaxCacheSize](policy-csp-deliveryoptimization)
- [DOMaxCacheAge](policy-csp-deliveryoptimization)
- [DOMonthlyUploadDataCap](policy-csp-deliveryoptimization)
- [DOMinBackgroundQos](policy-csp-deliveryoptimization)
- [DOModifyCacheDrive](policy-csp-deliveryoptimization)
- [DOMaxBackgroundDownloadBandwidth](policy-csp-deliveryoptimization)
- [DOMaxForegroundDownloadBandwidth](policy-csp-deliveryoptimization)
- [DOPercentageMaxBackgroundBandwidth](policy-csp-deliveryoptimization)
- [DOPercentageMaxForegroundBandwidth](policy-csp-deliveryoptimization)
- [DOMinFileSizeToCache](policy-csp-deliveryoptimization)
- [DOAllowVPNPeerCaching](policy-csp-deliveryoptimization)
- [DOMinRAMAllowedToPeer](policy-csp-deliveryoptimization)
- [DOMinDiskSizeAllowedToPeer](policy-csp-deliveryoptimization)
- [DOMinBatteryPercentageAllowedToUpload](policy-csp-deliveryoptimization)
- [DOCacheHost](policy-csp-deliveryoptimization)
- [DOCacheHostSource](policy-csp-deliveryoptimization)
- [DODisallowCacheServerDownloadsOnVPN](policy-csp-deliveryoptimization)
- [DOGroupIdSource](policy-csp-deliveryoptimization)
- [DODelayBackgroundDownloadFromHttp](policy-csp-deliveryoptimization)
- [DODelayForegroundDownloadFromHttp](policy-csp-deliveryoptimization)
- [DODelayCacheServerFallbackBackground](policy-csp-deliveryoptimization)
- [DODelayCacheServerFallbackForeground](policy-csp-deliveryoptimization)
- [DORestrictPeerSelectionBy](policy-csp-deliveryoptimization)
- [DOVpnKeywords](policy-csp-deliveryoptimization)

## DeviceGuard

- [EnableVirtualizationBasedSecurity](policy-csp-deviceguard)
- [RequirePlatformSecurityFeatures](policy-csp-deviceguard)
- [LsaCfgFlags](policy-csp-deviceguard)
- [ConfigureSystemGuardLaunch](policy-csp-deviceguard)

## DeviceLock

- [MinimumPasswordAge](policy-csp-devicelock)
- [MaximumPasswordAge](policy-csp-devicelock)
- [ClearTextPassword](policy-csp-devicelock)
- [PasswordComplexity](policy-csp-devicelock)
- [PasswordHistorySize](policy-csp-devicelock)
- [AllowAdministratorLockout](policy-csp-devicelock)
- [MinimumPasswordLength](policy-csp-devicelock)
- [MinimumPasswordLengthAudit](policy-csp-devicelock)
- [RelaxMinimumPasswordLengthLimits](policy-csp-devicelock)

## Display

- [EnablePerProcessDpi](policy-csp-display)
- [TurnOnGdiDPIScalingForApps](policy-csp-display)
- [TurnOffGdiDPIScalingForApps](policy-csp-display)
- [EnablePerProcessDpiForApps](policy-csp-display)
- [DisablePerProcessDpiForApps](policy-csp-display)

## DmaGuard

- [DeviceEnumerationPolicy](policy-csp-dmaguard)

## Education

- [AllowGraphingCalculator](policy-csp-education)
- [PreventAddingNewPrinters](policy-csp-education)

## Experience

- [AllowScreenRecorder](policy-csp-experience)
- [AllowSpotlightCollection](policy-csp-experience)
- [AllowThirdPartySuggestionsInWindowsSpotlight](policy-csp-experience)
- [AllowWindowsSpotlight](policy-csp-experience)
- [AllowWindowsSpotlightOnActionCenter](policy-csp-experience)
- [AllowWindowsSpotlightOnSettings](policy-csp-experience)
- [AllowWindowsSpotlightWindowsWelcomeExperience](policy-csp-experience)
- [AllowTailoredExperiencesWithDiagnosticData](policy-csp-experience)
- [ConfigureWindowsSpotlightOnLockScreen](policy-csp-experience)
- [AllowCortana](policy-csp-experience)
- [AllowWindowsConsumerFeatures](policy-csp-experience)
- [AllowWindowsTips](policy-csp-experience)
- [DoNotShowFeedbackNotifications](policy-csp-experience)
- [AllowFindMyDevice](policy-csp-experience)
- [AllowClipboardHistory](policy-csp-experience)
- [DoNotSyncBrowserSettings](policy-csp-experience)
- [PreventUsersFromTurningOnBrowserSyncing](policy-csp-experience)
- [ShowLockOnUserTile](policy-csp-experience)
- [DisableCloudOptimizedContent](policy-csp-experience)
- [DisableConsumerAccountStateContent](policy-csp-experience)
- [ConfigureChatIcon](policy-csp-experience)

## ExploitGuard

- [ExploitProtectionSettings](policy-csp-exploitguard)

## FileExplorer

- [DisableGraphRecentItems](policy-csp-fileexplorer)

## Handwriting

- [PanelDefaultModeDocked](policy-csp-handwriting)

## HumanPresence

- [ForceInstantWake](policy-csp-humanpresence)
- [ForceInstantLock](policy-csp-humanpresence)
- [ForceLockTimeout](policy-csp-humanpresence)
- [ForceInstantDim](policy-csp-humanpresence)
- [ForceDisableWakeWhenBatterySaverOn](policy-csp-humanpresence)
- [ForceAllowWakeWhenExternalDisplayConnected](policy-csp-humanpresence)
- [ForceAllowLockWhenExternalDisplayConnected](policy-csp-humanpresence)
- [ForceAllowDimWhenExternalDisplayConnected](policy-csp-humanpresence)

## Kerberos

- [PKInitHashAlgorithmConfiguration](policy-csp-kerberos)
- [PKInitHashAlgorithmSHA1](policy-csp-kerberos)
- [PKInitHashAlgorithmSHA256](policy-csp-kerberos)
- [PKInitHashAlgorithmSHA384](policy-csp-kerberos)
- [PKInitHashAlgorithmSHA512](policy-csp-kerberos)
- [CloudKerberosTicketRetrievalEnabled](policy-csp-kerberos)

## LanmanWorkstation

- [EnableInsecureGuestLogons](policy-csp-lanmanworkstation)

## Licensing

- [AllowWindowsEntitlementReactivation](policy-csp-licensing)
- [DisallowKMSClientOnlineAVSValidation](policy-csp-licensing)

## LocalPoliciesSecurityOptions

- [Accounts_EnableAdministratorAccountStatus](policy-csp-localpoliciessecurityoptions)
- [Accounts_BlockMicrosoftAccounts](policy-csp-localpoliciessecurityoptions)
- [Accounts_EnableGuestAccountStatus](policy-csp-localpoliciessecurityoptions)
- [Accounts_LimitLocalAccountUseOfBlankPasswordsToConsoleLogonOnly](policy-csp-localpoliciessecurityoptions)
- [Accounts_RenameAdministratorAccount](policy-csp-localpoliciessecurityoptions)
- [Accounts_RenameGuestAccount](policy-csp-localpoliciessecurityoptions)
- [Devices_AllowUndockWithoutHavingToLogon](policy-csp-localpoliciessecurityoptions)
- [Devices_AllowedToFormatAndEjectRemovableMedia](policy-csp-localpoliciessecurityoptions)
- [Devices_PreventUsersFromInstallingPrinterDriversWhenConnectingToSharedPrinters](policy-csp-localpoliciessecurityoptions)
- [Devices_RestrictCDROMAccessToLocallyLoggedOnUserOnly](policy-csp-localpoliciessecurityoptions)
- [Devices_RestrictFloppyAccessToLocallyLoggedOnUserOnly](policy-csp-localpoliciessecurityoptions)
- [DomainMember_DigitallyEncryptOrSignSecureChannelDataAlways](policy-csp-localpoliciessecurityoptions)
- [DomainMember_DigitallyEncryptSecureChannelDataWhenPossible](policy-csp-localpoliciessecurityoptions)
- [DomainMember_DigitallySignSecureChannelDataWhenPossible](policy-csp-localpoliciessecurityoptions)
- [DomainMember_DisableMachineAccountPasswordChanges](policy-csp-localpoliciessecurityoptions)
- [DomainMember_MaximumMachineAccountPasswordAge](policy-csp-localpoliciessecurityoptions)
- [DomainMember_RequireStrongSessionKey](policy-csp-localpoliciessecurityoptions)
- [InteractiveLogon_DisplayUserInformationWhenTheSessionIsLocked](policy-csp-localpoliciessecurityoptions)
- [InteractiveLogon_DoNotRequireCTRLALTDEL](policy-csp-localpoliciessecurityoptions)
- [InteractiveLogon_DoNotDisplayLastSignedIn](policy-csp-localpoliciessecurityoptions)
- [InteractiveLogon_DoNotDisplayUsernameAtSignIn](policy-csp-localpoliciessecurityoptions)
- [InteractiveLogon_MachineAccountLockoutThreshold](policy-csp-localpoliciessecurityoptions)
- [InteractiveLogon_MachineInactivityLimit](policy-csp-localpoliciessecurityoptions)
- [InteractiveLogon_MessageTextForUsersAttemptingToLogOn](policy-csp-localpoliciessecurityoptions)
- [InteractiveLogon_MessageTitleForUsersAttemptingToLogOn](policy-csp-localpoliciessecurityoptions)
- [InteractiveLogon_SmartCardRemovalBehavior](policy-csp-localpoliciessecurityoptions)
- [MicrosoftNetworkClient_DigitallySignCommunicationsAlways](policy-csp-localpoliciessecurityoptions)
- [MicrosoftNetworkClient_DigitallySignCommunicationsIfServerAgrees](policy-csp-localpoliciessecurityoptions)
- [MicrosoftNetworkClient_SendUnencryptedPasswordToThirdPartySMBServers](policy-csp-localpoliciessecurityoptions)
- [MicrosoftNetworkServer_AmountOfIdleTimeRequiredBeforeSuspendingSession](policy-csp-localpoliciessecurityoptions)
- [MicrosoftNetworkServer_DigitallySignCommunicationsAlways](policy-csp-localpoliciessecurityoptions)
- [MicrosoftNetworkServer_DigitallySignCommunicationsIfClientAgrees](policy-csp-localpoliciessecurityoptions)
- [NetworkAccess_AllowAnonymousSIDOrNameTranslation](policy-csp-localpoliciessecurityoptions)
- [NetworkAccess_DoNotAllowAnonymousEnumerationOfSAMAccounts](policy-csp-localpoliciessecurityoptions)
- [NetworkAccess_DoNotAllowAnonymousEnumerationOfSamAccountsAndShares](policy-csp-localpoliciessecurityoptions)
- [NetworkAccess_LetEveryonePermissionsApplyToAnonymousUsers](policy-csp-localpoliciessecurityoptions)
- [NetworkAccess_RestrictAnonymousAccessToNamedPipesAndShares](policy-csp-localpoliciessecurityoptions)
- [NetworkAccess_RestrictClientsAllowedToMakeRemoteCallsToSAM](policy-csp-localpoliciessecurityoptions)
- [NetworkSecurity_AllowLocalSystemToUseComputerIdentityForNTLM](policy-csp-localpoliciessecurityoptions)
- [NetworkSecurity_AllowPKU2UAuthenticationRequests](policy-csp-localpoliciessecurityoptions)
- [NetworkSecurity_DoNotStoreLANManagerHashValueOnNextPasswordChange](policy-csp-localpoliciessecurityoptions)
- [NetworkSecurity_ForceLogoffWhenLogonHoursExpire](policy-csp-localpoliciessecurityoptions)
- [NetworkSecurity_LANManagerAuthenticationLevel](policy-csp-localpoliciessecurityoptions)
- [NetworkSecurity_MinimumSessionSecurityForNTLMSSPBasedClients](policy-csp-localpoliciessecurityoptions)
- [NetworkSecurity_MinimumSessionSecurityForNTLMSSPBasedServers](policy-csp-localpoliciessecurityoptions)
- [NetworkSecurity_RestrictNTLM_AddRemoteServerExceptionsForNTLMAuthentication](policy-csp-localpoliciessecurityoptions)
- [NetworkSecurity_RestrictNTLM_AuditIncomingNTLMTraffic](policy-csp-localpoliciessecurityoptions)
- [NetworkSecurity_RestrictNTLM_IncomingNTLMTraffic](policy-csp-localpoliciessecurityoptions)
- [NetworkSecurity_RestrictNTLM_OutgoingNTLMTrafficToRemoteServers](policy-csp-localpoliciessecurityoptions)
- [RecoveryConsole_AllowAutomaticAdministrativeLogon](policy-csp-localpoliciessecurityoptions)
- [Shutdown_AllowSystemToBeShutDownWithoutHavingToLogOn](policy-csp-localpoliciessecurityoptions)
- [Shutdown_ClearVirtualMemoryPageFile](policy-csp-localpoliciessecurityoptions)
- [SystemObjects_RequireCaseInsensitivityForNonWindowsSubsystems](policy-csp-localpoliciessecurityoptions)
- [UserAccountControl_UseAdminApprovalMode](policy-csp-localpoliciessecurityoptions)
- [UserAccountControl_AllowUIAccessApplicationsToPromptForElevation](policy-csp-localpoliciessecurityoptions)
- [UserAccountControl_BehaviorOfTheElevationPromptForAdministrators](policy-csp-localpoliciessecurityoptions)
- [UserAccountControl_BehaviorOfTheElevationPromptForEnhancedAdministrators](policy-csp-localpoliciessecurityoptions)
- [UserAccountControl_BehaviorOfTheElevationPromptForStandardUsers](policy-csp-localpoliciessecurityoptions)
- [UserAccountControl_OnlyElevateExecutableFilesThatAreSignedAndValidated](policy-csp-localpoliciessecurityoptions)
- [UserAccountControl_OnlyElevateUIAccessApplicationsThatAreInstalledInSecureLocations](policy-csp-localpoliciessecurityoptions)
- [UserAccountControl_RunAllAdministratorsInAdminApprovalMode](policy-csp-localpoliciessecurityoptions)
- [UserAccountControl_TypeOfAdminApprovalMode](policy-csp-localpoliciessecurityoptions)
- [UserAccountControl_SwitchToTheSecureDesktopWhenPromptingForElevation](policy-csp-localpoliciessecurityoptions)
- [UserAccountControl_VirtualizeFileAndRegistryWriteFailuresToPerUserLocations](policy-csp-localpoliciessecurityoptions)
- [UserAccountControl_DetectApplicationInstallationsAndPromptForElevation](policy-csp-localpoliciessecurityoptions)

## LocalSecurityAuthority

- [ConfigureLsaProtectedProcess](policy-csp-lsa)

## LockDown

- [AllowEdgeSwipe](policy-csp-lockdown)

## Maps

- [EnableOfflineMapsAutoUpdate](policy-csp-maps)

## Messaging

- [AllowMessageSync](policy-csp-messaging)

## Multitasking

- [BrowserAltTabBlowout](policy-csp-multitasking)

## NetworkIsolation

- [EnterpriseCloudResources](policy-csp-networkisolation)
- [EnterpriseInternalProxyServers](policy-csp-networkisolation)
- [EnterpriseIPRange](policy-csp-networkisolation)
- [EnterpriseIPRangesAreAuthoritative](policy-csp-networkisolation)
- [EnterpriseProxyServers](policy-csp-networkisolation)
- [EnterpriseProxyServersAreAuthoritative](policy-csp-networkisolation)
- [NeutralResources](policy-csp-networkisolation)

## NewsAndInterests

- [AllowNewsAndInterests](policy-csp-newsandinterests)

## Notifications

- [DisallowNotificationMirroring](policy-csp-notifications)
- [DisallowTileNotification](policy-csp-notifications)
- [EnableExpandedToastNotifications](policy-csp-notifications)
- [DisableAccountNotifications](policy-csp-notifications)
- [DisallowCloudNotification](policy-csp-notifications)
- [WnsEndpoint](policy-csp-notifications)

## Power

- [EnergySaverBatteryThresholdPluggedIn](policy-csp-power)
- [EnergySaverBatteryThresholdOnBattery](policy-csp-power)
- [SelectPowerButtonActionPluggedIn](policy-csp-power)
- [SelectPowerButtonActionOnBattery](policy-csp-power)
- [SelectSleepButtonActionPluggedIn](policy-csp-power)
- [SelectSleepButtonActionOnBattery](policy-csp-power)
- [SelectLidCloseActionPluggedIn](policy-csp-power)
- [SelectLidCloseActionOnBattery](policy-csp-power)
- [TurnOffHybridSleepPluggedIn](policy-csp-power)
- [TurnOffHybridSleepOnBattery](policy-csp-power)
- [UnattendedSleepTimeoutPluggedIn](policy-csp-power)
- [UnattendedSleepTimeoutOnBattery](policy-csp-power)

## Privacy

- [DisablePrivacyExperience](policy-csp-privacy)
- [DisableAdvertisingId](policy-csp-privacy)
- [LetAppsGetDiagnosticInfo](policy-csp-privacy)
- [LetAppsGetDiagnosticInfo_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsGetDiagnosticInfo_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsGetDiagnosticInfo_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsRunInBackground](policy-csp-privacy)
- [LetAppsRunInBackground_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsRunInBackground_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsRunInBackground_UserInControlOfTheseApps](policy-csp-privacy)
- [AllowInputPersonalization](policy-csp-privacy)
- [LetAppsAccessAccountInfo](policy-csp-privacy)
- [LetAppsAccessAccountInfo_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessAccountInfo_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessAccountInfo_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessCalendar](policy-csp-privacy)
- [LetAppsAccessCalendar_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessCalendar_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessCalendar_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessCallHistory](policy-csp-privacy)
- [LetAppsAccessCallHistory_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessCallHistory_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessCallHistory_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessCamera](policy-csp-privacy)
- [LetAppsAccessCamera_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessCamera_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessCamera_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessContacts](policy-csp-privacy)
- [LetAppsAccessContacts_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessContacts_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessContacts_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessEmail](policy-csp-privacy)
- [LetAppsAccessEmail_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessEmail_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessEmail_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessGenerativeAI](policy-csp-privacy)
- [LetAppsAccessGenerativeAI_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessGenerativeAI_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessGenerativeAI_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessGraphicsCaptureProgrammatic](policy-csp-privacy)
- [LetAppsAccessGraphicsCaptureProgrammatic_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessGraphicsCaptureProgrammatic_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessGraphicsCaptureProgrammatic_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessGraphicsCaptureWithoutBorder](policy-csp-privacy)
- [LetAppsAccessGraphicsCaptureWithoutBorder_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessGraphicsCaptureWithoutBorder_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessGraphicsCaptureWithoutBorder_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessHumanPresence](policy-csp-privacy)
- [LetAppsAccessHumanPresence_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessHumanPresence_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessHumanPresence_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessLocation](policy-csp-privacy)
- [LetAppsAccessLocation_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessLocation_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessLocation_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessMessaging](policy-csp-privacy)
- [LetAppsAccessMessaging_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessMessaging_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessMessaging_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessMicrophone](policy-csp-privacy)
- [LetAppsAccessMicrophone_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessMicrophone_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessMicrophone_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessMotion](policy-csp-privacy)
- [LetAppsAccessMotion_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessMotion_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessMotion_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessNotifications](policy-csp-privacy)
- [LetAppsAccessNotifications_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessNotifications_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessNotifications_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessPhone](policy-csp-privacy)
- [LetAppsAccessPhone_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessPhone_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessPhone_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessRadios](policy-csp-privacy)
- [LetAppsAccessRadios_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessRadios_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessRadios_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessTasks](policy-csp-privacy)
- [LetAppsAccessTasks_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessTasks_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessTasks_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsAccessTrustedDevices](policy-csp-privacy)
- [LetAppsAccessTrustedDevices_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsAccessTrustedDevices_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsAccessTrustedDevices_UserInControlOfTheseApps](policy-csp-privacy)
- [LetAppsSyncWithDevices](policy-csp-privacy)
- [LetAppsSyncWithDevices_ForceAllowTheseApps](policy-csp-privacy)
- [LetAppsSyncWithDevices_ForceDenyTheseApps](policy-csp-privacy)
- [LetAppsSyncWithDevices_UserInControlOfTheseApps](policy-csp-privacy)
- [EnableActivityFeed](policy-csp-privacy)
- [PublishUserActivities](policy-csp-privacy)
- [UploadUserActivities](policy-csp-privacy)
- [AllowCrossDeviceClipboard](policy-csp-privacy)
- [LetAppsActivateWithVoice](policy-csp-privacy)
- [LetAppsActivateWithVoiceAboveLock](policy-csp-privacy)

## RemoteDesktop

- [AutoSubscription](policy-csp-remotedesktop)

## Search

- [AllowIndexingEncryptedStoresOrItems](policy-csp-search)
- [AllowSearchToUseLocation](policy-csp-search)
- [AllowUsingDiacritics](policy-csp-search)
- [AlwaysUseAutoLangDetection](policy-csp-search)
- [DisableBackoff](policy-csp-search)
- [DisableRemovableDriveIndexing](policy-csp-search)
- [DisableSearch](policy-csp-search)
- [PreventIndexingLowDiskSpaceMB](policy-csp-search)
- [PreventRemoteQueries](policy-csp-search)
- [AllowCloudSearch](policy-csp-search)
- [DoNotUseWebResults](policy-csp-search)
- [AllowCortanaInAAD](policy-csp-search)
- [AllowFindMyFiles](policy-csp-search)
- [AllowSearchHighlights](policy-csp-search)
- [ConfigureSearchOnTaskbarMode](policy-csp-search)

## Security

- [ClearTPMIfNotReady](policy-csp-security)

## Settings

- [ConfigureTaskbarCalendar](policy-csp-settings)
- [PageVisibilityList](policy-csp-settings)
- [AllowOnlineTips](policy-csp-settings)

## SmartScreen

- [EnableSmartScreenInShell](policy-csp-smartscreen)
- [PreventOverrideForFilesInShell](policy-csp-smartscreen)
- [EnableAppInstallControl](policy-csp-smartscreen)

## Speech

- [AllowSpeechModelUpdate](policy-csp-speech)

## Start

- [ForceStartSize](policy-csp-start)
- [DisableContextMenus](policy-csp-start)
- [ShowOrHideMostUsedApps](policy-csp-start)
- [HideFrequentlyUsedApps](policy-csp-start)
- [HideRecentlyAddedApps](policy-csp-start)
- [HidePeopleBar](policy-csp-start)
- [StartLayout](policy-csp-start)
- [ConfigureStartPins](policy-csp-start)
- [HideRecommendedSection](policy-csp-start)
- [HideRecommendedPersonalizedSites](policy-csp-start)
- [HideTaskViewButton](policy-csp-start)
- [DisableControlCenter](policy-csp-start)
- [SimplifyQuickSettings](policy-csp-start)
- [DisableEditingQuickSettings](policy-csp-start)

## Storage

- [AllowDiskHealthModelUpdates](policy-csp-storage)
- [RemovableDiskDenyWriteAccess](policy-csp-storage)
- [AllowStorageSenseGlobal](policy-csp-storage)
- [ConfigStorageSenseGlobalCadence](policy-csp-storage)
- [AllowStorageSenseTemporaryFilesCleanup](policy-csp-storage)
- [ConfigStorageSenseRecycleBinCleanupThreshold](policy-csp-storage)
- [ConfigStorageSenseDownloadsCleanupThreshold](policy-csp-storage)
- [ConfigStorageSenseCloudContentDehydrationThreshold](policy-csp-storage)

## Sudo

- [EnableSudo](policy-csp-sudo)

## System

- [AllowTelemetry](policy-csp-system)
- [AllowBuildPreview](policy-csp-system)
- [AllowFontProviders](policy-csp-system)
- [AllowLocation](policy-csp-system)
- [TelemetryProxy](policy-csp-system)
- [DisableOneDriveFileSync](policy-csp-system)
- [AllowWUfBCloudProcessing](policy-csp-system)
- [AllowUpdateComplianceProcessing](policy-csp-system)
- [AllowDesktopAnalyticsProcessing](policy-csp-system)
- [DisableEnterpriseAuthProxy](policy-csp-system)
- [LimitEnhancedDiagnosticDataWindowsAnalytics](policy-csp-system)
- [AllowDeviceNameInDiagnosticData](policy-csp-system)
- [ConfigureTelemetryOptInSettingsUx](policy-csp-system)
- [ConfigureTelemetryOptInChangeNotification](policy-csp-system)
- [DisableDeviceDelete](policy-csp-system)
- [DisableDiagnosticDataViewer](policy-csp-system)
- [ConfigureMicrosoft365UploadEndpoint](policy-csp-system)
- [TurnOffFileHistory](policy-csp-system)
- [DisableDirectXDatabaseUpdate](policy-csp-system)
- [AllowCommercialDataPipeline](policy-csp-system)
- [LimitDiagnosticLogCollection](policy-csp-system)
- [LimitDumpCollection](policy-csp-system)
- [EnableOneSettingsAuditing](policy-csp-system)
- [DisableOneSettingsDownloads](policy-csp-system)
- [HideUnsupportedHardwareNotifications](policy-csp-system)

## SystemServices

- [ConfigureComputerBrowserServiceStartupMode](policy-csp-systemservices)
- [ConfigureHomeGroupListenerServiceStartupMode](policy-csp-systemservices)
- [ConfigureHomeGroupProviderServiceStartupMode](policy-csp-systemservices)
- [ConfigureIISAdminServiceStartupMode](policy-csp-systemservices)
- [ConfigureInfraredMonitorServiceStartupMode](policy-csp-systemservices)
- [ConfigureInternetConnectionSharingServiceStartupMode](policy-csp-systemservices)
- [ConfigureLxssManagerServiceStartupMode](policy-csp-systemservices)
- [ConfigureMicrosoftFTPServiceStartupMode](policy-csp-systemservices)
- [ConfigureRemoteProcedureCallLocatorServiceStartupMode](policy-csp-systemservices)
- [ConfigureRoutingAndRemoteAccessServiceStartupMode](policy-csp-systemservices)
- [ConfigureSimpleTCPIPServicesStartupMode](policy-csp-systemservices)
- [ConfigureSpecialAdministrationConsoleHelperServiceStartupMode](policy-csp-systemservices)
- [ConfigureSSDPDiscoveryServiceStartupMode](policy-csp-systemservices)
- [ConfigureUPnPDeviceHostServiceStartupMode](policy-csp-systemservices)
- [ConfigureWebManagementServiceStartupMode](policy-csp-systemservices)
- [ConfigureWindowsMediaPlayerNetworkSharingServiceStartupMode](policy-csp-systemservices)
- [ConfigureWindowsMobileHotspotServiceStartupMode](policy-csp-systemservices)
- [ConfigureWorldWideWebPublishingServiceStartupMode](policy-csp-systemservices)
- [ConfigureXboxAccessoryManagementServiceStartupMode](policy-csp-systemservices)
- [ConfigureXboxLiveAuthManagerServiceStartupMode](policy-csp-systemservices)
- [ConfigureXboxLiveGameSaveServiceStartupMode](policy-csp-systemservices)
- [ConfigureXboxLiveNetworkingServiceStartupMode](policy-csp-systemservices)

## TextInput

- [AllowLanguageFeaturesUninstall](policy-csp-textinput)
- [AllowLinguisticDataCollection](policy-csp-textinput)
- [ConfigureSimplifiedChineseIMEVersion](policy-csp-textinput)
- [ConfigureTraditionalChineseIMEVersion](policy-csp-textinput)
- [ConfigureJapaneseIMEVersion](policy-csp-textinput)
- [ConfigureKoreanIMEVersion](policy-csp-textinput)

## TimeLanguageSettings

- [RestrictLanguagePacksAndFeaturesInstall](policy-csp-timelanguagesettings)
- [BlockCleanupOfUnusedPreinstalledLangPacks](policy-csp-timelanguagesettings)
- [MachineUILanguageOverwrite](policy-csp-timelanguagesettings)

## Troubleshooting

- [AllowRecommendations](policy-csp-troubleshooting)

## Update

- [ActiveHoursEnd](policy-csp-update)
- [ActiveHoursStart](policy-csp-update)
- [ActiveHoursMaxRange](policy-csp-update)
- [AutoRestartRequiredNotificationDismissal](policy-csp-update)
- [AutoRestartNotificationSchedule](policy-csp-update)
- [SetAutoRestartNotificationDisable](policy-csp-update)
- [ScheduleRestartWarning](policy-csp-update)
- [ScheduleImminentRestartWarning](policy-csp-update)
- [AllowAutoUpdate](policy-csp-update)
- [AutoRestartDeadlinePeriodInDays](policy-csp-update)
- [AutoRestartDeadlinePeriodInDaysForFeatureUpdates](policy-csp-update)
- [EngagedRestartTransitionSchedule](policy-csp-update)
- [EngagedRestartSnoozeSchedule](policy-csp-update)
- [EngagedRestartDeadline](policy-csp-update)
- [EngagedRestartTransitionScheduleForFeatureUpdates](policy-csp-update)
- [EngagedRestartSnoozeScheduleForFeatureUpdates](policy-csp-update)
- [EngagedRestartDeadlineForFeatureUpdates](policy-csp-update)
- [DetectionFrequency](policy-csp-update)
- [ManagePreviewBuilds](policy-csp-update)
- [BranchReadinessLevel](policy-csp-update)
- [ProductVersion](policy-csp-update)
- [TargetReleaseVersion](policy-csp-update)
- [AllowUpdateService](policy-csp-update)
- [DeferFeatureUpdatesPeriodInDays](policy-csp-update)
- [DeferQualityUpdatesPeriodInDays](policy-csp-update)
- [DeferUpdatePeriod](policy-csp-update)
- [DeferUpgradePeriod](policy-csp-update)
- [ExcludeWUDriversInQualityUpdate](policy-csp-update)
- [PauseDeferrals](policy-csp-update)
- [PauseFeatureUpdates](policy-csp-update)
- [PauseQualityUpdates](policy-csp-update)
- [PauseFeatureUpdatesStartTime](policy-csp-update)
- [PauseQualityUpdatesStartTime](policy-csp-update)
- [RequireDeferUpgrade](policy-csp-update)
- [AllowMUUpdateService](policy-csp-update)
- [ScheduledInstallDay](policy-csp-update)
- [ScheduledInstallTime](policy-csp-update)
- [ScheduledInstallEveryWeek](policy-csp-update)
- [ScheduledInstallFirstWeek](policy-csp-update)
- [ScheduledInstallSecondWeek](policy-csp-update)
- [ScheduledInstallThirdWeek](policy-csp-update)
- [ScheduledInstallFourthWeek](policy-csp-update)
- [UpdateServiceUrl](policy-csp-update)
- [UpdateServiceUrlAlternate](policy-csp-update)
- [FillEmptyContentUrls](policy-csp-update)
- [SetProxyBehaviorForUpdateDetection](policy-csp-update)
- [DoNotEnforceEnterpriseTLSCertPinningForUpdateDetection](policy-csp-update)
- [SetPolicyDrivenUpdateSourceForFeatureUpdates](policy-csp-update)
- [SetPolicyDrivenUpdateSourceForQualityUpdates](policy-csp-update)
- [SetPolicyDrivenUpdateSourceForDriverUpdates](policy-csp-update)
- [SetPolicyDrivenUpdateSourceForOtherUpdates](policy-csp-update)
- [SetEDURestart](policy-csp-update)
- [AllowAutoWindowsUpdateDownloadOverMeteredNetwork](policy-csp-update)
- [AllowTemporaryEnterpriseFeatureControl](policy-csp-update)
- [SetDisableUXWUAccess](policy-csp-update)
- [SetDisablePauseUXAccess](policy-csp-update)
- [UpdateNotificationLevel](policy-csp-update)
- [NoUpdateNotificationsDuringActiveHours](policy-csp-update)
- [DisableDualScan](policy-csp-update)
- [AutomaticMaintenanceWakeUp](policy-csp-update)
- [ConfigureDeadlineForQualityUpdates](policy-csp-update)
- [ConfigureDeadlineForFeatureUpdates](policy-csp-update)
- [ConfigureDeadlineGracePeriod](policy-csp-update)
- [ConfigureDeadlineGracePeriodForFeatureUpdates](policy-csp-update)
- [ConfigureDeadlineNoAutoReboot](policy-csp-update)
- [ConfigureDeadlineNoAutoRebootForFeatureUpdates](policy-csp-update)
- [ConfigureDeadlineNoAutoRebootForQualityUpdates](policy-csp-update)
- [AllowOptionalContent](policy-csp-update)
- [AlwaysAutoRebootAtScheduledTimeMinutes](policy-csp-update)

## UserRights

- [AccessCredentialManagerAsTrustedCaller](policy-csp-userrights)
- [AccessFromNetwork](policy-csp-userrights)
- [ActAsPartOfTheOperatingSystem](policy-csp-userrights)
- [AllowLocalLogOn](policy-csp-userrights)
- [BackupFilesAndDirectories](policy-csp-userrights)
- [ChangeSystemTime](policy-csp-userrights)
- [CreatePageFile](policy-csp-userrights)
- [CreateToken](policy-csp-userrights)
- [CreateGlobalObjects](policy-csp-userrights)
- [CreatePermanentSharedObjects](policy-csp-userrights)
- [CreateSymbolicLinks](policy-csp-userrights)
- [DebugPrograms](policy-csp-userrights)
- [DenyAccessFromNetwork](policy-csp-userrights)
- [DenyLocalLogOn](policy-csp-userrights)
- [DenyRemoteDesktopServicesLogOn](policy-csp-userrights)
- [EnableDelegation](policy-csp-userrights)
- [RemoteShutdown](policy-csp-userrights)
- [GenerateSecurityAudits](policy-csp-userrights)
- [ImpersonateClient](policy-csp-userrights)
- [IncreaseSchedulingPriority](policy-csp-userrights)
- [LoadUnloadDeviceDrivers](policy-csp-userrights)
- [LockMemory](policy-csp-userrights)
- [ManageAuditingAndSecurityLog](policy-csp-userrights)
- [ModifyObjectLabel](policy-csp-userrights)
- [ModifyFirmwareEnvironment](policy-csp-userrights)
- [ManageVolume](policy-csp-userrights)
- [ProfileSingleProcess](policy-csp-userrights)
- [RestoreFilesAndDirectories](policy-csp-userrights)
- [TakeOwnership](policy-csp-userrights)
- [BypassTraverseChecking](policy-csp-userrights)
- [ReplaceProcessLevelToken](policy-csp-userrights)
- [ChangeTimeZone](policy-csp-userrights)
- [ShutDownTheSystem](policy-csp-userrights)
- [LogOnAsBatchJob](policy-csp-userrights)
- [ProfileSystemPerformance](policy-csp-userrights)
- [DenyLogOnAsBatchJob](policy-csp-userrights)
- [LogOnAsService](policy-csp-userrights)
- [IncreaseProcessWorkingSet](policy-csp-userrights)
- [DenyLogOnAsService](policy-csp-userrights)
- [AdjustMemoryQuotasForProcess](policy-csp-userrights)
- [AllowLogOnThroughRemoteDesktop](policy-csp-userrights)

## VirtualizationBasedTechnology

- [HypervisorEnforcedCodeIntegrity](policy-csp-virtualizationbasedtechnology)
- [RequireUEFIMemoryAttributesTable](policy-csp-virtualizationbasedtechnology)

## WebThreatDefense

- [ServiceEnabled](policy-csp-webthreatdefense)
- [NotifyMalicious](policy-csp-webthreatdefense)
- [NotifyPasswordReuse](policy-csp-webthreatdefense)
- [NotifyUnsafeApp](policy-csp-webthreatdefense)
- [AutomaticDataCollection](policy-csp-webthreatdefense)

## Wifi

- [AllowAutoConnectToWiFiSenseHotspots](policy-csp-wifi)
- [AllowInternetSharing](policy-csp-wifi)

## WindowsAI

- [TurnOffWindowsCopilot](policy-csp-windowsai)
- [DisableAIDataAnalysis](policy-csp-windowsai)

## WindowsDefenderSecurityCenter

- [CompanyName](policy-csp-windowsdefendersecuritycenter)
- [DisableAppBrowserUI](policy-csp-windowsdefendersecuritycenter)
- [DisableEnhancedNotifications](policy-csp-windowsdefendersecuritycenter)
- [DisableFamilyUI](policy-csp-windowsdefendersecuritycenter)
- [DisableAccountProtectionUI](policy-csp-windowsdefendersecuritycenter)
- [DisableClearTpmButton](policy-csp-windowsdefendersecuritycenter)
- [DisableDeviceSecurityUI](policy-csp-windowsdefendersecuritycenter)
- [DisableHealthUI](policy-csp-windowsdefendersecuritycenter)
- [DisableNetworkUI](policy-csp-windowsdefendersecuritycenter)
- [DisableNotifications](policy-csp-windowsdefendersecuritycenter)
- [DisableTpmFirmwareUpdateWarning](policy-csp-windowsdefendersecuritycenter)
- [DisableVirusUI](policy-csp-windowsdefendersecuritycenter)
- [DisallowExploitProtectionOverride](policy-csp-windowsdefendersecuritycenter)
- [Email](policy-csp-windowsdefendersecuritycenter)
- [EnableCustomizedToasts](policy-csp-windowsdefendersecuritycenter)
- [EnableInAppCustomization](policy-csp-windowsdefendersecuritycenter)
- [HideRansomwareDataRecovery](policy-csp-windowsdefendersecuritycenter)
- [HideSecureBoot](policy-csp-windowsdefendersecuritycenter)
- [HideTPMTroubleshooting](policy-csp-windowsdefendersecuritycenter)
- [HideWindowsSecurityNotificationAreaControl](policy-csp-windowsdefendersecuritycenter)
- [Phone](policy-csp-windowsdefendersecuritycenter)
- [URL](policy-csp-windowsdefendersecuritycenter)

## WindowsInkWorkspace

- [AllowWindowsInkWorkspace](policy-csp-windowsinkworkspace)
- [AllowSuggestedAppsInWindowsInkWorkspace](policy-csp-windowsinkworkspace)

## WindowsLogon

- [HideFastUserSwitching](policy-csp-windowslogon)
- [EnableFirstLogonAnimation](policy-csp-windowslogon)

## WindowsSandbox

- [AllowVGPU](policy-csp-windowssandbox)
- [AllowNetworking](policy-csp-windowssandbox)
- [AllowAudioInput](policy-csp-windowssandbox)
- [AllowVideoInput](policy-csp-windowssandbox)
- [AllowPrinterRedirection](policy-csp-windowssandbox)
- [AllowClipboardRedirection](policy-csp-windowssandbox)
- [AllowMappedFolders](policy-csp-windowssandbox)
- [AllowWriteToMappedFolders](policy-csp-windowssandbox)

## WirelessDisplay

- [AllowProjectionToPC](policy-csp-wirelessdisplay)
- [RequirePinForPairing](policy-csp-wirelessdisplay)

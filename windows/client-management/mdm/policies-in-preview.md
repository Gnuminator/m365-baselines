---
source: https://learn.microsoft.com/windows/client-management/mdm/policies-in-preview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "7tyBlqMLPb38+XdjoDozLHpY2E8="
last_modified: Mon, 07 Dec 2026 19:00:07 GMT
learn_updated_at: 2026-12-07T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policies-in-preview
sha256: 09e01da158c0de8661ecbae3d51e87db77cf80ae26c94e552097df357b9ab6f2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configuration service provider preview policies

![Logo of Windows Insider.](images/insider.png)

Important

This CSP contains some settings that are under development and only applicable for [Windows Insider Preview builds](/en-us/windows-insider/). These settings are subject to change and may have dependencies on other features or services in preview.

This article lists the policies that are applicable for Windows Insider Preview builds.

## ADMX\_DnsClient

- [DNS_Netbios](policy-csp-admx-dnsclient#dns_netbios)

## ADMX\_LanmanWorkstation

- [Pol_IgnoreRevocationOfflineErrors](policy-csp-admx-lanmanworkstation#pol_ignorerevocationofflineerrors)

## AgentGovernance CSP

- [SandboxPolicy](agentgovernance-csp#userpolicyagentidsandboxpolicy)
- [ResourcePolicy](agentgovernance-csp#userprofileconfigprofileidresourcepolicy)
- [ClientId](agentgovernance-csp#useragentusersagentidclientid)
- [PFN](agentgovernance-csp#useragentusersagentidpfn)
- [{AgentUserProfileId}](agentgovernance-csp#useragentusersagentidagentprofileidsagentuserprofileid)

## ApplicationManagement

- [AllowedNonAdminPackageFamilyNameRules](policy-csp-applicationmanagement#allowednonadminpackagefamilynamerules)
- [ConfigureMSIXAuthenticationAuthorizedDomains](policy-csp-applicationmanagement#configuremsixauthenticationauthorizeddomains)

## ClientCertificateInstall CSP

- [AttestPrivateKey](clientcertificateinstall-csp#userscepuniqueidinstallattestprivatekey)

## CloudDesktop CSP

- [EnablePhysicalDeviceAccessOnCtrlAltDel](clouddesktop-csp#userenablephysicaldeviceaccessonctrlaltdel)
- [EnablePhysicalDeviceAccessOnErrorScreens](clouddesktop-csp#userenablephysicaldeviceaccessonerrorscreens)
- [EnableBootToCloudSharedPCMode](clouddesktop-csp#deviceenableboottocloudsharedpcmode)

## Connectivity

- [UseCellularWhenWiFiPoor](policy-csp-connectivity#usecellularwhenwifipoor)
- [DisableCellularSettingsPage](policy-csp-connectivity#disablecellularsettingspage)
- [DisableCellularOperatorSettingsPage](policy-csp-connectivity#disablecellularoperatorsettingspage)
- [AllowNetworkSpeedTest](policy-csp-connectivity#allownetworkspeedtest)

## DeclaredConfiguration CSP

- [Document](declaredconfiguration-csp#hostcompletedocumentsdociddocument)
- [Abandoned](declaredconfiguration-csp#hostcompletedocumentsdocidpropertiesabandoned)
- [ConflictResolution](declaredconfiguration-csp#managementserviceconfigurationconflictresolution)

## DeviceGuard

- [RequireMicrosoftSignedBootChain](policy-csp-deviceguard#requiremicrosoftsignedbootchain)
- [MachineIdentityIsolation](policy-csp-deviceguard#machineidentityisolation)

## DevicePreparation CSP

- [PageEnabled](devicepreparation-csp#pageenabled)
- [PageStatus](devicepreparation-csp#pagestatus)
- [PageErrorPhase](devicepreparation-csp#pageerrorphase)
- [PageErrorCode](devicepreparation-csp#pageerrorcode)
- [PageErrorDetails](devicepreparation-csp#pageerrordetails)
- [PageSettings](devicepreparation-csp#pagesettings)
- [ExecutionContext](devicepreparation-csp#bootstrapperagentexecutioncontext)
- [Progress](devicepreparation-csp#mdmproviderprogress)
- [MdmAgentInstalled](devicepreparation-csp#mdmprovidermdmagentinstalled)
- [RebootRequired](devicepreparation-csp#mdmproviderrebootrequired)
- [IsPostOobeProvisioningAllowed](devicepreparation-csp#ispostoobeprovisioningallowed)
- [TenantAssociationInfo](devicepreparation-csp#deviceassociationtenantassociationtenantassociationinfo)
- [RefreshTenantAssociationInfo](devicepreparation-csp#deviceassociationtenantassociationtenantassociationinforequestrefreshtenantassociationinfo)
- [Status](devicepreparation-csp#deviceassociationtenantassociationtenantassociationinforequeststatus)
- [ErrorCode](devicepreparation-csp#deviceassociationtenantassociationtenantassociationinforequesterrorcode)
- [ErrorPhase](devicepreparation-csp#deviceassociationtenantassociationtenantassociationinforequesterrorphase)
- [DeviceLinkInfo](devicepreparation-csp#deviceassociationdevicelinkdevicelinkinfo)
- [GenerateDeviceLinkInfo](devicepreparation-csp#deviceassociationdevicelinkdevicelinkinforequestgeneratedevicelinkinfo)

## DeviceStatus CSP

- [AllowedAIKAlgorithms](devicestatus-csp#certattestationallowedaikalgorithms)

## Display

- [ConfigureMultipleDisplayMode](policy-csp-display#configuremultipledisplaymode)
- [SetClonePreferredResolutionSource](policy-csp-display#setclonepreferredresolutionsource)

## DMClient CSP

- [PinRules](dmclient-csp#deviceproviderprovideridcertpinningpinrules)
- [AuditResult](dmclient-csp#deviceproviderprovideridcertpinningauditresult)
- [Enforce](dmclient-csp#deviceproviderprovideridcertpinningenforce)
- [DiscoveryEndpoint](dmclient-csp#deviceproviderprovideridlinkedenrollmentdiscoveryendpoint)

## eUICCs CSP

- [MaximumAttempts](euiccs-csp#euiccdownloadserversservernamemaximumattempts)
- [ICCID](euiccs-csp#euiccdownloadserversservernameiccid)
- [ErrorDetail](euiccs-csp#euiccdownloadserversservernameerrordetail)

## Experience

- [DisableCopilotPinScreen](policy-csp-experience#disablecopilotpinscreen)

## Games

- [DisableGamingFullScreenExperience](policy-csp-games#disablegamingfullscreenexperience)

## HumanPresence

- [ForceOnlookerDetection](policy-csp-humanpresence#forceonlookerdetection)
- [ForceOnlookerDetectionAction](policy-csp-humanpresence#forceonlookerdetectionaction)

## InternetExplorer

- [AllowLegacyURLFields](policy-csp-internetexplorer#allowlegacyurlfields)

## KeyboardFilter CSP

- [Status](keyboardfilter-csp#status)
- [BlockedKeys](keyboardfilter-csp#blockedkeys)
- [BlockedScancodes](keyboardfilter-csp#blockedscancodes)
- [DisableKeyboardFilterForAdministrators](keyboardfilter-csp#disablekeyboardfilterforadministrators)
- [DisableAccessibilitySettings](keyboardfilter-csp#disableaccessibilitysettings)
- [BreakoutKeyScancode](keyboardfilter-csp#breakoutkeyscancode)

## Kiosk CSP

- [KioskType](kiosk-csp#kiosknamekiosktype)
- [AllowAnyApp](kiosk-csp#kiosknameallowanyapp)
- [AppType](kiosk-csp#kiosknameallowedappsappnameapptype)
- [AUMID](kiosk-csp#kiosknameallowedappsappnameaumid)
- [Path](kiosk-csp#kiosknameallowedappsappnamepath)
- [AutoLaunch](kiosk-csp#kiosknameallowedappsappnameautolaunch)
- [AutoLaunchArguments](kiosk-csp#kiosknameallowedappsappnameautolauncharguments)
- [EdgeKioskType](kiosk-csp#kiosknameallowedappsappnameedgekiosktype)
- [EdgeKioskIdleTimeoutMinutes](kiosk-csp#kiosknameallowedappsappnameedgekioskidletimeoutminutes)
- [URL](kiosk-csp#kiosknameallowedappsappnameurl)
- [StartPinOrder](kiosk-csp#kiosknameallowedappsappnamestartpinorder)
- [TaskbarPinOrder](kiosk-csp#kiosknameallowedappsappnametaskbarpinorder)
- [IsPrimaryApp](kiosk-csp#kiosknameallowedappsappnameisprimaryapp)
- [PrimaryAppArguments](kiosk-csp#kiosknameallowedappsappnameprimaryapparguments)
- [DefaultExitAction](kiosk-csp#kiosknameallowedappsappnamedefaultexitaction)
- [ExitCode](kiosk-csp#kiosknameallowedappsappnameexitcodeactionsexitcodeactionexitcode)
- [ExitAction](kiosk-csp#kiosknameallowedappsappnameexitcodeactionsexitcodeactionexitaction)
- [AllAppsFullScreen](kiosk-csp#kiosknameallappsfullscreen)
- [ShowTaskbar](kiosk-csp#kiosknameshowtaskbar)
- [BreakoutSequence](kiosk-csp#kiosknamebreakoutsequence)
- [FileExplorerLocation](kiosk-csp#kiosknameallowedfileexplorerlocationsallowedlocationfileexplorerlocation)
- [IsDefaultProfile](kiosk-csp#kiosknameisdefaultprofile)
- [AccountType](kiosk-csp#kiosknameassignedaccountsaccountnameaccounttype)
- [AccountId](kiosk-csp#kiosknameassignedaccountsaccountnameaccountid)
- [AutoLogonAccountDisplayName](kiosk-csp#kiosknameassignedaccountsaccountnameautologonaccountdisplayname)
- [CustomizationName](kiosk-csp#kiosknamecustomizationscustomizationcustomizationname)
- [CustomizationValue](kiosk-csp#kiosknamecustomizationscustomizationcustomizationvalue)

## LanguagePackManagement CSP

- [Providers](language-pack-management-csp#installedlanguageslanguage-idproviders)
- [LanguageFeatures](language-pack-management-csp#installedlanguageslanguage-idlanguagefeatures)
- [Status](language-pack-management-csp#installlanguage-idstatus)
- [ErrorCode](language-pack-management-csp#installlanguage-iderrorcode)
- [CopyToDeviceInternationalSettings](language-pack-management-csp#installlanguage-idcopytodeviceinternationalsettings)
- [EnableLanguageFeatureInstallations](language-pack-management-csp#installlanguage-idenablelanguagefeatureinstallations)
- [StartInstallation](language-pack-management-csp#installlanguage-idstartinstallation)
- [SystemPreferredUILanguages](language-pack-management-csp#languagesettingssystempreferreduilanguages)

## MixedReality

- [AutoUnlock](policy-csp-mixedreality#autounlock)
- [ConfigureSharedAccount](policy-csp-mixedreality#configuresharedaccount)
- [ConfigureDeviceStandbyAction](policy-csp-mixedreality#configuredevicestandbyaction)
- [ConfigureDeviceStandbyActionTimeout](policy-csp-mixedreality#configuredevicestandbyactiontimeout)

## NewsAndInterests

- [DisableWidgetsOnLockScreen](policy-csp-newsandinterests#disablewidgetsonlockscreen)
- [DisableWidgetsBoard](policy-csp-newsandinterests#disablewidgetsboard)

## Power

- [EnableEnergySaver](policy-csp-power#enableenergysaver)

## Privacy

- [NotifyWhenAppsRequestAccess](policy-csp-privacy#notifywhenappsrequestaccess)
- [LetAppsAccessPasskeys](policy-csp-privacy#letappsaccesspasskeys)
- [LetAppsAccessPasskeys_ForceAllowTheseApps](policy-csp-privacy#letappsaccesspasskeys_forceallowtheseapps)
- [LetAppsAccessPasskeys_ForceDenyTheseApps](policy-csp-privacy#letappsaccesspasskeys_forcedenytheseapps)
- [LetAppsAccessPasskeys_UserInControlOfTheseApps](policy-csp-privacy#letappsaccesspasskeys_userincontroloftheseapps)
- [LetAppsAccessPasskeysEnumeration](policy-csp-privacy#letappsaccesspasskeysenumeration)
- [LetAppsAccessPasskeysEnumeration_ForceAllowTheseApps](policy-csp-privacy#letappsaccesspasskeysenumeration_forceallowtheseapps)
- [LetAppsAccessPasskeysEnumeration_ForceDenyTheseApps](policy-csp-privacy#letappsaccesspasskeysenumeration_forcedenytheseapps)
- [LetAppsAccessPasskeysEnumeration_UserInControlOfTheseApps](policy-csp-privacy#letappsaccesspasskeysenumeration_userincontroloftheseapps)

## RemoteDesktopServices

- [EnableMultipleAudioDevicesRedirection](policy-csp-remotedesktopservices#enablemultipleaudiodevicesredirection)

## Run

- [EnableModernRun](policy-csp-run#enablemodernrun)

## Start

- [HideCategoryView](policy-csp-start#hidecategoryview)
- [HideUserInformation](policy-csp-start#hideuserinformation)
- [TurnOffAbbreviatedDateTimeFormat](policy-csp-start#turnoffabbreviateddatetimeformat)
- [ConfigureTaskbarSmallButtonBehavior](policy-csp-start#configuretaskbarsmallbuttonbehavior)
- [DisableTaskbarPosition](policy-csp-start#disabletaskbarposition)
- [DisableTaskbarSize](policy-csp-start#disabletaskbarsize)

## TextInput

- [TouchKeyboardControllerModeAvailability](policy-csp-textinput#touchkeyboardcontrollermodeavailability)

## Update

- [SetMaxPauseDays](policy-csp-update#setmaxpausedays)
- [AppMaintenanceWindowEnabled](policy-csp-update#appmaintenancewindowenabled)
- [AppMaintenanceWindowUpdateActions](policy-csp-update#appmaintenancewindowupdateactions)
- [AppMaintenanceWindowStartDate](policy-csp-update#appmaintenancewindowstartdate)
- [AppMaintenanceWindowStartTime](policy-csp-update#appmaintenancewindowstarttime)
- [AppMaintenanceWindowDurationHours](policy-csp-update#appmaintenancewindowdurationhours)
- [AppMaintenanceWindowRepeatScheduleOption](policy-csp-update#appmaintenancewindowrepeatscheduleoption)
- [MaintenanceWindowDailyInterval](policy-csp-update#maintenancewindowdailyinterval)
- [AppMaintenanceWindowDailyInterval](policy-csp-update#appmaintenancewindowdailyinterval)
- [MaintenanceWindowWeeklyInterval](policy-csp-update#maintenancewindowweeklyinterval)
- [AppMaintenanceWindowWeeklyInterval](policy-csp-update#appmaintenancewindowweeklyinterval)
- [AppMaintenanceWindowWeeklySunday](policy-csp-update#appmaintenancewindowweeklysunday)
- [AppMaintenanceWindowWeeklyMonday](policy-csp-update#appmaintenancewindowweeklymonday)
- [AppMaintenanceWindowWeeklyTuesday](policy-csp-update#appmaintenancewindowweeklytuesday)
- [AppMaintenanceWindowWeeklyWednesday](policy-csp-update#appmaintenancewindowweeklywednesday)
- [AppMaintenanceWindowWeeklyThursday](policy-csp-update#appmaintenancewindowweeklythursday)
- [AppMaintenanceWindowWeeklyFriday](policy-csp-update#appmaintenancewindowweeklyfriday)
- [AppMaintenanceWindowWeeklySaturday](policy-csp-update#appmaintenancewindowweeklysaturday)
- [AppMaintenanceWindowMonthlySchedule](policy-csp-update#appmaintenancewindowmonthlyschedule)
- [MaintenanceWindowMonthlyInterval](policy-csp-update#maintenancewindowmonthlyinterval)
- [AppMaintenanceWindowMonthlyInterval](policy-csp-update#appmaintenancewindowmonthlyinterval)
- [AppMaintenanceWindowMonthlyMonthBasedDayOfMonth](policy-csp-update#appmaintenancewindowmonthlymonthbaseddayofmonth)
- [AppMaintenanceWindowMonthlyWeekBasedOccurrenceInMonth](policy-csp-update#appmaintenancewindowmonthlyweekbasedoccurrenceinmonth)
- [AppMaintenanceWindowMonthlyWeekBasedDayOfTheWeek](policy-csp-update#appmaintenancewindowmonthlyweekbaseddayoftheweek)

## Wifi

- [AllowWFAQosManagementMSCS](policy-csp-wifi#allowwfaqosmanagementmscs)
- [AllowWFAQosManagementDSCPToUPMapping](policy-csp-wifi#allowwfaqosmanagementdscptoupmapping)

## WindowsAI

- [DisableClickToDo](policy-csp-windowsai#disableclicktodo)
- [DisableRecallDataProviders](policy-csp-windowsai#disablerecalldataproviders)
- [AllowRecallExport](policy-csp-windowsai#allowrecallexport)
- [DisableSettingsAgent](policy-csp-windowsai#disablesettingsagent)
- [ConfigureAgentConnectors](policy-csp-windowsai#configureagentconnectors)
- [AgentConnectorAccessPolicy](policy-csp-windowsai#agentconnectoraccesspolicy)
- [OnDeviceRegistryLoggingLevel](policy-csp-windowsai#ondeviceregistrylogginglevel)
- [AgentConsentDuration](policy-csp-windowsai#agentconsentduration)

## WindowsLicensing CSP

- [SubscriptionType](windowslicensing-csp#subscriptionssubscriptiontype)
- [SubscriptionStatus](windowslicensing-csp#subscriptionssubscriptionstatus)
- [SubscriptionLastError](windowslicensing-csp#subscriptionssubscriptionlasterror)
- [SubscriptionLastErrorDescription](windowslicensing-csp#subscriptionssubscriptionlasterrordescription)
- [DisableSubscription](windowslicensing-csp#subscriptionsdisablesubscription)
- [RemoveSubscription](windowslicensing-csp#subscriptionsremovesubscription)

## WirelessNetworkPreference CSP

- [IsEnabled](wirelessnetworkpreference-csp#isenabled)
- [PreferCellularOverWiFi](wirelessnetworkpreference-csp#prefercellularoverwifi)
- [eSIMprofilesCount](wirelessnetworkpreference-csp#statusesimprofilescount)
- [eSIMprofilesMatched](wirelessnetworkpreference-csp#statusesimprofilesmatched)
- [eSIMpolicyStatus](wirelessnetworkpreference-csp#statusesimpolicystatus)
- [NetworkDiscoveryOption](wirelessnetworkpreference-csp#parameterscellularparametersnetworkdiscoveryoption)
- [MaxRescanIntervalInSeconds](wirelessnetworkpreference-csp#parameterscellularparametersmaxrescanintervalinseconds)
- [PreferredProfileWakeConnectionTimerInSeconds](wirelessnetworkpreference-csp#parameterscellularparameterspreferredprofilewakeconnectiontimerinseconds)
- [ProfileRegistrationTimerInSeconds](wirelessnetworkpreference-csp#parameterscellularparametersprofileregistrationtimerinseconds)
- [ScreenOffDurationToTriggerNetworkDiscoveryInMinutes](wirelessnetworkpreference-csp#parameterscellularparametersscreenoffdurationtotriggernetworkdiscoveryinminutes)
- [Priority](wirelessnetworkpreference-csp#connectionprofilesconnectionprofileidpriority)
- [StayConnected](wirelessnetworkpreference-csp#connectionprofilesconnectionprofileidstayconnected)
- [WirelessType](wirelessnetworkpreference-csp#connectionprofilesconnectionprofileidwirelesstype)
- [PLMNID](wirelessnetworkpreference-csp#connectionprofilesconnectionprofileidcellularplmnid)

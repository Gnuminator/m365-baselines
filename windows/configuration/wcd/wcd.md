---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GrHq4wwYp+BSwMEvwTBKI6cflXY="
last_modified: Fri, 04 Dec 2026 05:34:19 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd
sha256: 7185061dc16eaed57b9709b64aa362233447b35dcf3b1a5d91bfb9d8f09b14e6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Configuration Designer provisioning settings

This section describes the settings that you can configure in [provisioning packages](../provisioning-packages/provisioning-packages) for Windows 10 using Windows Configuration Designer.

## Edition that each group of settings applies to

| Setting group | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| [AccountManagement](wcd-accountmanagement) |  |  | ✅ |  |
| [Accounts](wcd-accounts) | ✅ | ✅ | ✅ | ✅ |
| [ADMXIngestion](wcd-admxingestion) | ✅ |  |  |  |
| [AssignedAccess](wcd-assignedaccess) | ✅ |  | ✅ |  |
| [Browser](wcd-browser) | ✅ | ✅ |  |  |
| [CellCore](wcd-cellcore) | ✅ |  |  |  |
| [Cellular](wcd-cellular) | ✅ |  |  |  |
| [Certificates](wcd-certificates) | ✅ | ✅ | ✅ | ✅ |
| [CleanPC](wcd-cleanpc) | ✅ |  |  |  |
| [Connections](wcd-connections) | ✅ | ✅ |  |  |
| [ConnectivityProfiles](wcd-connectivityprofiles) | ✅ | ✅ | ✅ |  |
| [CountryAndRegion](wcd-countryandregion) | ✅ | ✅ |  |  |
| [DesktopBackgroundAndColors](wcd-desktopbackgroundandcolors) | ✅ |  |  |  |
| [DeveloperSetup](wcd-developersetup) |  |  | ✅ |  |
| [DeviceFormFactor](wcd-deviceformfactor) | ✅ | ✅ |  |  |
| [DeviceManagement](wcd-devicemanagement) | ✅ | ✅ | ✅ |  |
| [DeviceUpdateCenter](wcd-deviceupdatecenter) | ✅ |  |  |  |
| [DMClient](wcd-dmclient) | ✅ | ✅ |  | ✅ |
| [EditionUpgrade](wcd-editionupgrade) | ✅ |  | ✅ |  |
| [EmbeddedLockdownProfiles](https://support.microsoft.com/windows/windows-10-mobile-end-of-support-faq-8c2dd1cf-a571-00f0-0881-bb83926d05c5) |  |  |  |  |
| [FirewallConfiguration](wcd-firewallconfiguration) |  |  |  | ✅ |
| [FirstExperience](wcd-firstexperience) |  |  | ✅ |  |
| [Folders](wcd-folders) | ✅ | ✅ |  |  |
| [KioskBrowser](wcd-kioskbrowser) |  |  |  | ✅ |
| [Licensing](wcd-licensing) | ✅ |  |  |  |
| [Location](wcd-location) |  |  |  | ✅ |
| [Maps](wcd-maps) | ✅ | ✅ |  |  |
| [NetworkProxy](wcd-networkproxy) |  | ✅ |  |  |
| [NetworkQOSPolicy](wcd-networkqospolicy) |  | ✅ |  |  |
| [OOBE](wcd-oobe) | ✅ |  |  |  |
| [Personalization](wcd-personalization) | ✅ |  |  |  |
| [Policies](wcd-policies) | ✅ | ✅ | ✅ | ✅ |
| [Privacy](wcd-folders) | ✅ | ✅ |  | ✅ |
| [ProvisioningCommands](wcd-provisioningcommands) | ✅ |  |  |  |
| [SharedPC](wcd-sharedpc) | ✅ |  |  |  |
| [SMISettings](wcd-smisettings) | ✅ |  |  |  |
| [Start](wcd-start) | ✅ |  |  |  |
| [StartupApp](wcd-startupapp) |  |  |  | ✅ |
| [StartupBackgroundTasks](wcd-startupbackgroundtasks) |  |  |  | ✅ |
| [StorageD3InModernStandby](wcd-storaged3inmodernstandby) | ✅ | ✅ |  | ✅ |
| [SurfaceHubManagement](wcd-surfacehubmanagement) |  | ✅ |  |  |
| [TabletMode](wcd-tabletmode) | ✅ | ✅ |  |  |
| [TakeATest](wcd-takeatest) | ✅ |  |  |  |
| [Time](wcd-time) | ✅ |  |  |  |
| [UnifiedWriteFilter](wcd-unifiedwritefilter) | ✅ |  |  | ✅ |
| [UniversalAppInstall](wcd-universalappinstall) | ✅ | ✅ |  | ✅ |
| [UniversalAppUninstall](wcd-universalappuninstall) | ✅ | ✅ |  | ✅ |
| [UsbErrorsOEMOverride](wcd-usberrorsoemoverride) | ✅ | ✅ |  |  |
| [WeakCharger](wcd-weakcharger) | ✅ | ✅ |  |  |
| [WindowsHelloForBusiness](wcd-windowshelloforbusiness) | ✅ |  |  |  |
| [WindowsTeamSettings](wcd-windowsteamsettings) |  | ✅ |  |  |
| [Workplace](wcd-workplace) | ✅ | ✅ |  | ✅ |

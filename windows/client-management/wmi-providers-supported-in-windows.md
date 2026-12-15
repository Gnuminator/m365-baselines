---
source: https://learn.microsoft.com/windows/client-management/wmi-providers-supported-in-windows
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "oanlqD9erMn74weVVQejTqBaucE="
last_modified: Sat, 05 Dec 2026 08:59:11 GMT
learn_updated_at: 2025-08-04T17:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/wmi-providers-supported-in-windows
sha256: 0dca9b5292827ab699855c1d871eb4436d3c8412e442f84e07f9f100db69e632
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# WMI providers supported in Windows

Windows Management Infrastructure (WMI) providers (and the classes they support) are used to manage settings and applications on devices that subscribe to the Mobile Device Management (MDM) service. The following subsections show the list WMI MDM classes that are supported in Windows.

Note

Applications installed using WMI classes aren't removed when the MDM account is removed from device.

The child node names of the result from a WMI query are separated by a forward slash (/) and not URI escaped. Here's an example query.

Get the list of network adapters from the device.

```xml
<Get>
   <Target>
      <LocURI>./cimV2/Win32_NetworkAdapter</LocURI>
   </Target>
</Get>
```

Result

```xml
<Item>
   <Source>
      <LocURI>./cimV2/Win32_NetworkAdapter</LocURI>
   </Source>
   <Meta>
      <Format xmlns="syncml:metinf">node</Format>
   </Meta>
      <Data>Win32_NetworkAdapter.DeviceID="0"/Win32_NetworkAdapter.DeviceID="1"/Win32_NetworkAdapter.DeviceID="2"</Data>
</Item>
```

## MDM Bridge WMI classes

For links to these classes, see [**MDM Bridge WMI Provider**](/en-us/windows/win32/dmwmibridgeprov/mdm-bridge-wmi-provider-portal).

## MDM WMI classes

| Class | Test completed in Windows 10 |
| --- | --- |
| [**MDM\_AppInstallJob**](/en-us/previous-versions/windows/desktop/mdmappprov/mdm-appinstalljob) | Currently testing. |
| [**MDM\_Application**](/en-us/previous-versions/windows/desktop/mdmappprov/mdm-application) | Currently testing. |
| [**MDM\_ApplicationFramework**](/en-us/previous-versions/windows/desktop/mdmappprov/mdm-applicationframework) | Currently testing. |
| [**MDM\_ApplicationSetting**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-applicationsetting) | Currently testing. |
| [**MDM\_BrowserSecurityZones**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-browsersecurityzones) | Yes |
| [**MDM\_BrowserSettings**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-browsersettings) | Yes |
| [**MDM\_Certificate**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-certificate) | Yes |
| [**MDM\_CertificateEnrollment**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-certificateenrollment) | Yes |
| [**MDM\_Client**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-client) | Currently testing. |
| [**MDM\_ConfigSetting**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-configsetting) | Yes |
| [**MDM\_DeviceRegistrationInfo**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-deviceregistrationinfo) |  |
| [**MDM\_EASPolicy**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-easpolicy) | Yes |
| [**MDM\_MgMtAuthority**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-mgmtauthority) | Yes |
| **MDM\_MsiApplication** |  |
| **MDM\_MsiInstallJob** |  |
| [**MDM\_RemoteApplication**](/en-us/previous-versions/windows/desktop/mdmappprov/mdm-remoteapplication) | Test not started. |
| [**MDM\_RemoteAppUseCookie**](/en-us/previous-versions/windows/desktop/mdmappprov/mdm-remoteappusercookie) | Test not started. |
| [**MDM\_Restrictions**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-restrictions) | Yes |
| [**MDM\_RestrictionsUser**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-restrictionsuser) | Test not started. |
| [**MDM\_SecurityStatus**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-securitystatus) | Yes |
| [**MDM\_SideLoader**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-sideloader) |  |
| [**MDM\_SecurityStatusUser**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-securitystatususer) | Currently testing. |
| [**MDM\_Updates**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-updates) | Yes |
| [**MDM\_VpnApplicationTrigger**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-vpnapplicationtrigger) | Yes |
| **MDM\_VpnConnection** |  |
| [**MDM\_WebApplication**](/en-us/previous-versions/windows/desktop/mdmappprov/mdm-webapplication) | Currently testing. |
| [**MDM\_WirelessProfile**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-wirelessprofile) | Yes |
| [**MDM\_WirelesssProfileXML**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-wirelessprofilexml) | Yes |
| [**MDM\_WNSChannel**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-wnschannel) | Yes |
| [**MDM\_WNSConfiguration**](/en-us/previous-versions/windows/desktop/mdmsettingsprov/mdm-wnsconfiguration) | Yes |
| [**MSFT\_NetFirewallProfile**](/en-us/windows/win32/fwp/wmi/wfascimprov/msft-netfirewallprofile) | Yes |
| [**MSFT\_VpnConnection**](/en-us/previous-versions/windows/desktop/vpnclientpsprov/msft-vpnconnection) | Yes |
| [**SoftwareLicensingProduct**](/en-us/previous-versions/windows/desktop/sppwmi/softwarelicensingproduct) |  |
| [**SoftwareLicensingService**](/en-us/previous-versions/windows/desktop/sppwmi/softwarelicensingservice) |  |

### Parental control WMI classes

| Class | Test completed in Windows 10 |
| --- | --- |
| [**wpcappoverride**](/en-us/windows/win32/parcon/parental-controls-wmi-provider-schema) | Yes |
| [**wpcgameoverride**](/en-us/windows/win32/parcon/parental-controls-wmi-provider-schema) | Yes |
| [**wpcgamessettings**](/en-us/windows/win32/parcon/parental-controls-wmi-provider-schema) | Yes |
| [**wpcrating**](/en-us/windows/win32/parcon/parental-controls-wmi-provider-schema) | Yes |
| [**wpcRatingsDescriptor**](/en-us/windows/win32/parcon/parental-controls-wmi-provider-schema) |  |
| [**wpcratingssystem**](/en-us/windows/win32/parcon/parental-controls-wmi-provider-schema) | Yes |
| [**wpcsystemsettings**](/en-us/windows/win32/parcon/parental-controls-wmi-provider-schema) | Yes |
| [**wpcurloverride**](/en-us/windows/win32/parcon/parental-controls-wmi-provider-schema) | Yes |
| [**wpcusersettings**](/en-us/windows/win32/parcon/parental-controls-wmi-provider-schema) | Yes |
| [**wpcwebsettings**](/en-us/windows/win32/parcon/parental-controls-wmi-provider-schema) | Yes |

### Win32 WMI classes

| Class | Test completed in Windows 10 |
| --- | --- |
| [**Win32\_1394Controller**](/en-us/windows/win32/cimwin32prov/win32-1394controller) |  |
| [**Win32\_BaseBoard**](/en-us/windows/win32/cimwin32prov/win32-baseboard) |  |
| [**Win32\_Battery**](/en-us/windows/win32/cimwin32prov/win32-battery) | Yes |
| [**Win32\_BIOS**](/en-us/windows/win32/cimwin32prov/win32-bios) | Yes |
| [**Win32\_CDROMDrive**](/en-us/windows/win32/cimwin32prov/win32-cdromdrive) |  |
| [**Win32\_ComputerSystem**](/en-us/windows/win32/cimwin32prov/win32-computersystem) | Yes |
| [**Win32\_ComputerSystemProduct**](/en-us/windows/win32/cimwin32prov/win32-computersystemproduct) | Yes |
| [**Win32\_CurrentTime**](/en-us/previous-versions/windows/desktop/wmitimepprov/win32-currenttime) | Yes |
| [**Win32\_Desktop**](/en-us/windows/win32/cimwin32prov/win32-desktop) |  |
| [**Win32\_DesktopMonitor**](/en-us/windows/win32/cimwin32prov/win32-desktopmonitor) | Yes |
| [**Win32\_DiskDrive**](/en-us/windows/win32/cimwin32prov/win32-diskdrive) | Yes |
| [**Win32\_DiskPartition**](/en-us/windows/win32/cimwin32prov/win32-diskpartition) |  |
| [**Win32\_DisplayConfiguration**](/en-us/previous-versions//aa394137%28v=vs.85%29) | Yes |
| [**Win32\_DMAChannel**](/en-us/windows/win32/cimwin32prov/win32-dmachannel) |  |
| [**Win32\_DriverVXD**](/en-us/previous-versions//aa394141%28v=vs.85%29) |  |
| [**Win32\_EncryptableVolume**](/en-us/windows/win32/secprov/win32-encryptablevolume) |  |
| [**Win32\_Environment**](/en-us/windows/win32/cimwin32prov/win32-environment) |  |
| [**Win32\_IDEController**](/en-us/windows/win32/cimwin32prov/win32-idecontroller) |  |
| [**Win32\_InfraredDevice**](/en-us/windows/win32/cimwin32prov/win32-infrareddevice) |  |
| [**Win32\_IRQResource**](/en-us/windows/win32/cimwin32prov/win32-irqresource) |  |
| [**Win32\_Keyboard**](/en-us/windows/win32/cimwin32prov/win32-keyboard) |  |
| [**Win32\_LoadOrderGroup**](/en-us/windows/win32/cimwin32prov/win32-loadordergroup) |  |
| [**Win32\_LocalTime**](/en-us/previous-versions/windows/desktop/wmitimepprov/win32-localtime) | Yes |
| [**Win32\_LoggedOnUser**](/en-us/windows/win32/cimwin32prov/win32-loggedonuser) |  |
| [**Win32\_LogicalDisk**](/en-us/windows/win32/cimwin32prov/win32-logicaldisk) | Yes |
| [**Win32\_MotherboardDevice**](/en-us/windows/win32/cimwin32prov/win32-motherboarddevice) |  |
| [**Win32\_NetworkAdapter**](/en-us/windows/win32/cimwin32prov/win32-networkadapter) | Yes |
| [**Win32\_NetworkAdapterConfiguration**](/en-us/windows/win32/cimwin32prov/win32-networkadapterconfiguration) |  |
| [**Win32\_NetworkClient**](/en-us/windows/win32/cimwin32prov/win32-networkclient) |  |
| [**Win32\_NetworkLoginProfile**](/en-us/windows/win32/cimwin32prov/win32-networkloginprofile) |  |
| [**Win32\_NetworkProtocol**](/en-us/windows/win32/cimwin32prov/win32-networkprotocol) |  |
| [**Win32\_NTEventlogFile**](/en-us/previous-versions/windows/desktop/legacy/aa394225%28v=vs.85%29) |  |
| [**Win32\_OperatingSystem**](/en-us/windows/win32/cimwin32prov/win32-operatingsystem) | Yes |
| [**Win32\_OSRecoveryConfiguration**](/en-us/windows/win32/cimwin32prov/win32-osrecoveryconfiguration) |  |
| [**Win32\_PageFileSetting**](/en-us/windows/win32/cimwin32prov/win32-pagefilesetting) |  |
| [**Win32\_ParallelPort**](/en-us/windows/win32/cimwin32prov/win32-parallelport) |  |
| [**Win32\_PCMCIAController**](/en-us/windows/win32/cimwin32prov/win32-pcmciacontroller) |  |
| [**Win32\_PhysicalMedia**](/en-us/previous-versions/windows/desktop/cimwin32a/win32-physicalmedia) |  |
| [**Win32\_PhysicalMemory**](/en-us/windows/win32/cimwin32prov/win32-physicalmemory) | Yes |
| [**Win32\_PnPDevice**](/en-us/windows/win32/cimwin32prov/win32-pnpdevice) |  |
| [**Win32\_PnPEntity**](/en-us/windows/win32/cimwin32prov/win32-pnpentity) |  |
| [**Win32\_PointingDevice**](/en-us/windows/win32/cimwin32prov/win32-pointingdevice) |  |
| [**Win32\_PortableBattery**](/en-us/windows/win32/cimwin32prov/win32-portablebattery) |  |
| [**Win32\_PortResource**](/en-us/windows/win32/cimwin32prov/win32-portresource) |  |
| [**Win32\_POTSModem**](/en-us/windows/win32/cimwin32prov/win32-potsmodem) |  |
| [**Win32\_Printer**](/en-us/windows/win32/cimwin32prov/win32-printer) |  |
| [**Win32\_PrinterConfiguration**](/en-us/windows/win32/cimwin32prov/win32-printerconfiguration) |  |
| [**Win32\_Processor**](/en-us/windows/win32/cimwin32prov/win32-processor) | Yes |
| [**Win32\_QuickFixEngineering**](/en-us/windows/win32/cimwin32prov/win32-quickfixengineering) | Yes |
| [**Win32\_Registry**](/en-us/windows/win32/cimwin32prov/win32-registry) |  |
| [**Win32\_SCSIController**](/en-us/windows/win32/cimwin32prov/win32-scsicontroller) |  |
| [**Win32\_SerialPort**](/en-us/windows/win32/cimwin32prov/win32-serialport) |  |
| [**Win32\_SerialPortConfiguration**](/en-us/windows/win32/cimwin32prov/win32-serialportconfiguration) |  |
| [**Win32\_ServerFeature**](/en-us/windows/win32/wmisdk/win32-serverfeature) |  |
| [**Win32\_Service**](/en-us/windows/win32/cimwin32prov/win32-service) | Yes |
| [**Win32\_Share**](/en-us/windows/win32/cimwin32prov/win32-share) | Yes |
| [**Win32\_SoundDevice**](/en-us/windows/win32/cimwin32prov/win32-sounddevice) |  |
| [**Win32\_SystemAccount**](/en-us/windows/win32/cimwin32prov/win32-systemaccount) |  |
| [**Win32\_SystemBIOS**](/en-us/windows/win32/cimwin32prov/win32-systembios) | Yes |
| [**Win32\_SystemDriver**](/en-us/windows/win32/cimwin32prov/win32-systemdriver) |  |
| [**Win32\_SystemEnclosure**](/en-us/windows/win32/cimwin32prov/win32-systemenclosure) | Yes |
| [**Win32\_TapeDrive**](/en-us/windows/win32/cimwin32prov/win32-tapedrive) |  |
| [**Win32\_TimeZone**](/en-us/windows/win32/cimwin32prov/win32-timezone) | Yes |
| [**Win32\_UninterruptiblePowerSupply**](/en-us/previous-versions//aa394503%28v=vs.85%29) |  |
| [**Win32\_USBController**](/en-us/windows/win32/cimwin32prov/win32-usbcontroller) |  |
| [**Win32\_UTCTime**](/en-us/previous-versions/windows/desktop/wmitimepprov/win32-utctime) | Yes |
| [**Win32\_VideoController**](/en-us/windows/win32/cimwin32prov/win32-videocontroller) |  |
| **Win32\_WindowsUpdateAgentVersion** |  |

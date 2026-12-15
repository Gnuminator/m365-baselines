---
source: https://learn.microsoft.com/windows-365/link/configuration-service-provider-support
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hmGrdWsrL6gT4Tsjm3uMAejBhKY="
last_modified: Fri, 04 Dec 2026 05:30:30 GMT
learn_updated_at: 2026-10-16T02:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/configuration-service-provider-support
sha256: d518306b27365eb79a8d2840da27095adb3e23c92dbea8c73177573fc7967d32
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Supported configuration service provider policies for Windows 365 Link

Windows 365 Link runs a small purpose-built Windows based operating system called Windows CPC. Therefore, device configuration for Windows 365 Link follows the same process as Windows in general with two main differences.

- Windows 365 Link can only be Entra joined, so Active Directory Group Policy isn’t supported for the device.
- Windows 365 Link supports a subset of Windows configuration service provider (CSP) policies.

There are no new CSPs or policies specifically created for Windows 365 Link.

While a CSP in general may be supported, specific policies within it may cover functionality that isn’t enabled on the device. So, certain policies within these supported CSPs may have no effect when applied to a Windows 365 Link device.

## Policy CSP areas supported on for Windows 365 Link

- [Audit](/en-us/windows/client-management/mdm/policy-csp-audit)
- [Authentication](/en-us/windows/client-management/mdm/policy-csp-authentication)
- [BitLocker](/en-us/windows/client-management/mdm/policy-csp-bitlocker)
- [Bluetooth](/en-us/windows/client-management/mdm/policy-csp-bluetooth)
- [Camera](/en-us/windows/client-management/mdm/policy-csp-camera)
- [CloudDesktop](/en-us/windows/client-management/mdm/policy-csp-clouddesktop)
- [Connectivity](/en-us/windows/client-management/mdm/policy-csp-connectivity)
- [Defender](/en-us/windows/client-management/mdm/policy-csp-defender)
- [DeliveryOptimization](/en-us/windows/client-management/mdm/policy-csp-deliveryoptimization)
- [DeviceGuard](/en-us/windows/client-management/mdm/policy-csp-deviceguard)
- [DeviceHealthMonitoring](/en-us/windows/client-management/mdm/policy-csp-devicehealthmonitoring)
- [DeviceLock](/en-us/windows/client-management/mdm/policy-csp-devicelock)
- [DmaGuard](/en-us/windows/client-management/mdm/policy-csp-dmaguard)
- [Licensing](/en-us/windows/client-management/mdm/policy-csp-licensing)
- [LocalPoliciesSecurityOptions](/en-us/windows/client-management/mdm/policy-csp-localpoliciessecurityoptions)
- [MemoryDump](/en-us/windows/client-management/mdm/policy-csp-memorydump)
- [Power](/en-us/windows/client-management/mdm/policy-csp-power)
- [Privacy](/en-us/windows/client-management/mdm/policy-csp-privacy)
- [RemoteDesktopServices](/en-us/windows/client-management/mdm/policy-csp-remotedesktopservices)
- [Security](/en-us/windows/client-management/mdm/policy-csp-security)
- [SmartScreen](/en-us/windows/client-management/mdm/policy-csp-smartscreen)
- [System](/en-us/windows/client-management/mdm/policy-csp-system)
- [TimeLanguageSettings](/en-us/windows/client-management/mdm/policy-csp-timelanguagesettings)
- [Update](/en-us/windows/client-management/mdm/policy-csp-update)
- [VirtualizationBasedTechnology](/en-us/windows/client-management/mdm/policy-csp-virtualizationbasedtechnology)
- [Wifi](/en-us/windows/client-management/mdm/policy-csp-wifi)

## Other CSPs supported on Windows 365 Link

- [BitLocker](/en-us/windows/client-management/mdm/bitlocker-csp)
- [CertificateStore](/en-us/windows/client-management/mdm/certificatestore-csp)
- [CleanPC](/en-us/windows/client-management/mdm/cleanpc-csp)
- [ClientCertificateInstall](/en-us/windows/client-management/mdm/clientcertificateinstall-csp)
- [CloudDesktop](/en-us/windows/client-management/mdm/clouddesktop-csp)
- [DeclaredConfiguration](/en-us/windows/client-management/mdm/declaredconfiguration-csp)
- [Defender](/en-us/windows/client-management/mdm/defender-csp)
- [DevDetail](/en-us/windows/client-management/mdm/devdetail-csp)
- [DeviceManageability](/en-us/windows/client-management/mdm/devicemanageability-csp)
- [DevicePreparation](/en-us/windows/client-management/mdm/devicepreparation-csp)
- [DeviceStatus](/en-us/windows/client-management/mdm/devicestatus-csp)
- [DevInfo](/en-us/windows/client-management/mdm/devinfo-csp)
- [DiagnosticLog](/en-us/windows/client-management/mdm/diagnosticlog-csp)
- [DMAcc](/en-us/windows/client-management/mdm/dmacc-csp)
- [DMClient](/en-us/windows/client-management/mdm/dmclient-csp)
- [DMSessionActions](/en-us/windows/client-management/mdm/dmsessionactions-csp)
- [EnrollmentStatusTracking](/en-us/windows/client-management/mdm/enrollmentstatustracking-csp)
- [Firewall](/en-us/windows/client-management/mdm/firewall-csp)
- [HealthAttestation](/en-us/windows/client-management/mdm/healthattestation-csp)
- [LangaugePackManagement](/en-us/windows/client-management/mdm/language-pack-management-csp)
- [NetworkProxy](/en-us/windows/client-management/mdm/networkproxy-csp)
- [NetworkQosPolicy](/en-us/windows/client-management/mdm/networkqospolicy-csp)
- [NodeCache](/en-us/windows/client-management/mdm/nodecache-csp)
- [Personalization](/en-us/windows/client-management/mdm/personalization-csp)
- [Provisioning](/en-us/windows/client-management/mdm/provisioning-csp)
- [Reboot](/en-us/windows/client-management/mdm/reboot-csp)
- [RemoteFind](/en-us/windows/client-management/mdm/remotefind-csp)
- [RemoteWipe](/en-us/windows/client-management/mdm/remotewipe-csp)
- [RootCATrustedCertificates](/en-us/windows/client-management/mdm/rootcacertificates-csp)
- [TenantLockdown](/en-us/windows/client-management/mdm/tenantlockdown-csp)
- [TPMPolicy](/en-us/windows/client-management/mdm/tpmpolicy-csp)
- [WiFi](/en-us/windows/client-management/mdm/wifi-csp)
- [WindowsAdvancedThreatProtection](/en-us/windows/client-management/mdm/windowsadvancedthreatprotection-csp)
- [WindowsLicensing](/en-us/windows/client-management/mdm/windowslicensing-csp)
- [WiredNetwork](/en-us/windows/client-management/mdm/wirednetwork-csp)

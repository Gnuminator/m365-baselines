---
source: https://learn.microsoft.com/windows/configuration/provisioning-packages/provisioning-uninstall-package
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ICOu3EtyqSuZHAxfqdWmkVIG58M="
last_modified: Sat, 05 Dec 2026 08:59:33 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/provisioning-packages/provisioning-uninstall-package
sha256: f7973aa65a0158de016d34a9c5b9b71945bb08388e54cc46e887854c03ef49b1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Settings changed when you uninstall a provisioning package

When you uninstall a provisioning package, only certain settings are revertible. This article lists the settings that are reverted when you uninstall a provisioning package. As an administrator, you can uninstall by using the **Add or remove a package for work or school** option available under **Settings** &gt; **Accounts** &gt; **Access work or school**.

When a provisioning package is uninstalled, some of its settings are reverted, which means the value for the setting is changed to the next available or default value. Not all settings, however, are revertible.

Important

Only settings in the following lists are revertible.

## Registry-based settings

The registry-based settings that are revertible when a provisioning package is uninstalled all fall under these categories, which you can find in the Windows Configuration Designer.

- [Wi-Fi Sense](../wcd/wcd-connectivityprofiles#wifisense)
- [CountryAndRegion](../wcd/wcd-countryandregion)
- [DeviceManagement / PGList / LogicalProxyName](../wcd/wcd-devicemanagement#pglist)
- [UniversalAppInstall](../wcd/wcd-universalappinstall) / LaunchAppAtLogin
- [Power](/en-us/previous-versions//dn953704%28v=vs.85%29)
- [TabletMode](../wcd/wcd-tabletmode)
- [Maps](../wcd/wcd-maps)
- [Browser](../wcd/wcd-browser)
- [DeviceFormFactor](../wcd/wcd-deviceformfactor)
- [USBErrorsOEMOverride](/en-us/previous-versions/windows/hardware/previsioning-framework/mt769908%28v=vs.85%29)
- [WeakCharger](../wcd/wcd-weakcharger)

## CSP-based settings

Here's the list of revertible settings based on configuration service providers (CSPs).

- [ActiveSync CSP](/en-us/windows/client-management/mdm/activesync-csp)
- [AppLocker CSP](/en-us/windows/client-management/mdm/applocker-csp)
- [BrowserFavorite CSP](/en-us/windows/client-management/mdm/browserfavorite-csp)
- [CertificateStore CSP](/en-us/windows/client-management/mdm/certificatestore-csp)
- [ClientCertificateInstall CSP](/en-us/windows/client-management/mdm/clientcertificateinstall-csp)
- [RootCATrustedCertificates CSP](/en-us/windows/client-management/mdm/rootcacertificates-csp)
- [CM_CellularEntries CSP](/en-us/windows/client-management/mdm/cm-cellularentries-csp)
- [CM_ProxyEntries CSP](/en-us/windows/client-management/mdm/cm-proxyentries-csp)
- [CMPolicy CSP](/en-us/windows/client-management/mdm/cmpolicy-csp)
- [CMPolicyEnterprise CSP](/en-us/windows/client-management/mdm/cmpolicyenterprise-csp)
- [EMAIL2 CSP](/en-us/windows/client-management/mdm/email2-csp)
- [EnterpriseAPN CSP](/en-us/windows/client-management/mdm/enterpriseapn-csp)
- [EnterpriseDesktopAppManagement CSP](/en-us/windows/client-management/mdm/enterprisedesktopappmanagement-csp)
- [EnterpriseModernAppManagement CSP](/en-us/windows/client-management/mdm/enterprisemodernappmanagement-csp)
- [NAP CSP](/en-us/windows/client-management/mdm/nap-csp)
- [PassportForWork CSP](/en-us/windows/client-management/mdm/passportforwork-csp)
- [Provisioning CSP](/en-us/windows/client-management/mdm/provisioning-csp)
- [SecureAssessment CSP](/en-us/windows/client-management/mdm/secureassessment-csp)
- [VPN CSP](/en-us/windows/client-management/mdm/vpn-csp)
- [VPNv2 CSP](/en-us/windows/client-management/mdm/vpnv2-csp)
- [WiFi CSP](/en-us/windows/client-management/mdm/wifi-csp)

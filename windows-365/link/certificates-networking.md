---
source: https://learn.microsoft.com/windows-365/link/certificates-networking
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "s5PaSbtM2kIiRKmsBUnmFPq3wIo="
last_modified: Sat, 05 Dec 2026 08:16:30 GMT
learn_updated_at: 2026-10-19T17:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/certificates-networking
sha256: 8be400987e194e1dffdbdf4185f1c4f9b69dd1c58f5e0421dc138554858606bb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Certificates and networking for Windows 365 Link devices

Organizations can use Intune to assign certificates and configure Network settings on Windows 365 Link devices. These policies can be the same Intune policies that have already been used with Windows 11 devices that are Microsoft Entra joined.

If your current implementation relies on AD joined devices and group policy, first test the deployment of your Wi-Fi or Ethernet settings to a Microsoft Entra joined and Intune-managed Windows 11 device. If such testing reveals issues, it's simpler to troubleshoot on Windows 11 than a Windows 365 Link device.

## Certificates

Windows 365 Link supports the same certificate policies for authentication as Windows 11. Intune can be used for:

- Trusted certificate installation.
- Public Key Cryptography Standards (PKCS) certificates. -Simple Certificate Enrollment Protocol (SCEP) certificates.

Most certificate policies that work with Microsoft Entra joined Windows 11 devices also work on Windows 365 Link.

Windows 365 Link is a shared device. Therefore, you should deploy device certificates instead of user certificates for Wi-Fi Authentication.

For more information, see [Types of certificate that are supported by Microsoft Intune](/en-us/intune/intune-service/protect/certificates-configure).

## Networking

Windows 365 Link supports the same policies for Wi-Fi and wired networks as Windows 11. This support includes the Basic profile and Enterprise profiles that use certificates for authentication. Most Wi-Fi policies that work with Microsoft Entra joined Windows 11 devices also work on Windows 365 Link.

For more information, see [Wi-Fi settings for Windows 10/11 devices in Microsoft Intune](/en-us/intune/intune-service/configuration/wi-fi-settings-windows) and [Configure wired network settings for Windows devices in Microsoft Intune](/en-us/intune/intune-service/configuration/wired-network-settings-windows).

Note

Windows 365 Link doesn't support the use of username/password for network authentication, like MS-CHAP v2. This method uses the same response function as the deprecated NTLMv1 network authentication. Windows 365 Link doesn't support EAP-MSCHAPv2 or PEAP-MSCHAPv2 for authentication. Instead of using these protocols, we recommend that you use certificate based authentication like EAP-TLS or PEAP-TLS.

## Proxy

Windows 365 Link supports the same policies for Network Proxy as Windows 11, but users can't be prompted for authentication with the proxy. Most proxy policies that work with Microsoft Entra joined Windows 11 devices also work on Windows 365 Link.

In some cases, a [device restriction policy for proxy settings](/en-us/intune/intune-service/configuration/device-restrictions-windows-10#network-proxy) might show as **Not Applicable** when assigned to Link devices. If this result happens, a Custom policy can instead be used to set the network proxy configuration service provider (CSP) OMA-URI values.

For more information, see [NetworkProxy CSP](/en-us/windows/client-management/mdm/networkproxy-csp).

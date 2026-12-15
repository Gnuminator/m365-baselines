---
source: https://learn.microsoft.com/windows/security/operating-system-security/network-security/vpn/vpn-authentication
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xwUbpRmkG+VGdBQ/8aQrPm/XsZQ="
last_modified: Sat, 05 Dec 2026 03:55:17 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/vpn/vpn-authentication
sha256: d0b7a4c83c77e4df617b496ed5a9d60c722176090ed542ac3f025597fc7dfb12
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# VPN authentication options

In addition to older and less-secure password-based authentication methods (which should be avoided), the built-in VPN solution uses Extensible Authentication Protocol (EAP) to provide secure authentication using both user name and password, and certificate-based methods. You can only configure EAP-based authentication if you select a built-in VPN type (IKEv2, L2TP, PPTP or Automatic).

Windows supports a number of EAP authentication methods.

- EAP-Microsoft Challenge Handshake Authentication Protocol version 2 (EAP-MSCHAPv2):

    - User name and password authentication
    - Winlogon credentials - can specify authentication with computer sign-in credentials
- EAP-Transport Layer Security (EAP-TLS):

    - Supports the following types of certificate authentication:

        - Certificate with keys in the software Key Storage Provider (KSP)
        - Certificate with keys in Trusted Platform Module (TPM) KSP
        - Smart card certificates
        - Windows Hello for Business certificate
    - Certificate filtering:

        - Certificate filtering can be enabled to search for a particular certificate to use to authenticate with
        - Filtering can be Issuer-based or extended key usage (EKU)-based
    - Server validation - with TLS, server validation can be toggled on or off:

        - Server name - specify the server to validate
        - Server certificate - trusted root certificate to validate the server
        - Notification - specify if the user should get a notification asking whether to trust the server or not
- [Protected Extensible Authentication Protocol (PEAP)](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc754179%28v=ws.11%29):

    - Server validation - with PEAP, server validation can be toggled on or off:

        - Server name - specify the server to validate
        - Server certificate - trusted root certificate to validate the server
        - Notification - specify if the user should get a notification asking whether to trust the server or not
    - Inner method - the outer method creates a secure tunnel inside while the inner method is used to complete the authentication:

        - EAP-MSCHAPv2
        - EAP-TLS
    - Fast Reconnect: reduces the delay between an authentication request by a client and the response by the Network Policy Server (NPS) or other Remote Authentication Dial-in User Service (RADIUS) server. This reduces resource requirements for both client and server, and minimizes the number of times that users are prompted for credentials.
    - [Cryptobinding](/en-us/openspecs/windows_protocols/ms-peap/757a16c7-0826-4ba9-bb71-8c3f1339e937): By deriving and exchanging values from the PEAP phase 1 key material (**Tunnel Key**) and from the PEAP phase 2 inner EAP method key material (**Inner Session Key**), it's possible to prove that the two authentications terminate at the same two entities (PEAP peer and PEAP server). This process, termed "cryptobinding", is used to protect the PEAP negotiation against "Man in the Middle" attacks.
- Tunneled Transport Layer Security (TTLS)

    - Inner method
        - Non-EAP
            - Password Authentication Protocol (PAP)
            - CHAP
            - MSCHAP
            - MSCHAPv2
        - EAP
            - MSCHAPv2
            - TLS
    - Server validation: in TTLS, the server must be validated. The following can be configured:
        - Server name
        - Trusted root certificate for server certificate
        - Whether there should be a server validation notification

For a UWP VPN plug-in, the app vendor controls the authentication method to be used. The following credential types can be used:

- Smart card
- Certificate
- Windows Hello for Business
- User name and password
- One-time password
- Custom credential type

## Configure authentication

See [EAP configuration](/en-us/windows/client-management/mdm/eap-configuration) and [Extensible Authentication Protocol (EAP) for network access](/en-us/windows-server/networking/technologies/extensible-authentication-protocol/network-access) for EAP XML configuration.

Note

To configure Windows Hello for Business authentication, follow the steps in [EAP configuration](/en-us/windows/client-management/mdm/eap-configuration) to create a smart card certificate. [Learn more about Windows Hello for Business.](../../../identity-protection/hello-for-business/).

The following image shows the field for EAP XML in a Microsoft Intune VPN profile. The EAP XML field only appears when you select a built-in connection type (automatic, IKEv2, L2TP, PPTP).

![Screenshot showing EAP XML configuration in Intune profile.](images/vpn-eap-xml.png)

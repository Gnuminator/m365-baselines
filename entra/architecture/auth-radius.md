---
source: https://learn.microsoft.com/entra/architecture/auth-radius
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Gbx37xKb/de26tviWkzZ3bPtAiU="
last_modified: Sat, 05 Dec 2026 09:49:46 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/auth-radius
sha256: be7bb08abf197add5ae5a9495af591a16a82033c973f1850b7cc7c56e1d6f610
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# RADIUS authentication with Microsoft Entra ID - Microsoft Entra

Remote Authentication Dial-In User Service (RADIUS) is a network protocol that secures a network by enabling centralized authentication and authorization of dial-in users. Many applications still rely on the RADIUS protocol to authenticate users.

Microsoft Windows Server has a role called the Network Policy Server (NPS), which can act as a RADIUS server and support RADIUS authentication.

Microsoft Entra ID enables multifactor authentication with RADIUS-based systems. If a customer wants to apply Microsoft Entra multifactor authentication to any of the previously mentioned RADIUS workloads, they can install the Microsoft Entra multifactor authentication NPS extension on their Windows NPS server.

The Windows NPS server authenticates a user's credentials against Active Directory, and then sends the multifactor authentication request to Azure. The user then receives a challenge on their mobile authenticator. Once successful, the client application is allowed to connect to the service.

## Use when:

You need to add multifactor authentication to applications like

- a Virtual Private Network (VPN)
- WiFi access
- Remote Desktop Gateway (RDG)
- Virtual Desktop Infrastructure (VDI)
- Any others that depend on the RADIUS protocol to authenticate users into the service.

Note

Rather than relying on RADIUS and the Microsoft Entra multifactor authentication NPS extension to apply Microsoft Entra multifactor authentication to VPN workloads, we recommend that you upgrade your VPN's to Security Assertion Markup Language (SAML) and directly federate your VPN with Microsoft Entra ID. This gives your VPN the full breadth of Microsoft Entra ID Protection, including Conditional Access, multifactor authentication, device compliance, and Microsoft Entra ID Protection.

![architectural diagram](media/authentication-patterns/radius-auth.png)

## Components of the system

- **Client application (VPN client):** Sends authentication request to the RADIUS client.
- **RADIUS client:** Converts requests from client application and sends them to RADIUS server that has the NPS extension installed.
- **RADIUS server:** Connects with Active Directory to perform the primary authentication for the RADIUS request. Upon success, passes the request to Microsoft Entra multifactor authentication NPS extension.
- **NPS extension:** Triggers a request to Microsoft Entra multifactor authentication for a secondary authentication. If successful, NPS extension completes the authentication request by providing the RADIUS server with security tokens that include multifactor authentication claim, issued by Azure's Security Token Service.
- **Microsoft Entra multifactor authentication:** Communicates with Microsoft Entra ID to retrieve the user's details and performs a secondary authentication using a verification method configured by the user.

## Implement RADIUS with Microsoft Entra ID

- [Provide Microsoft Entra multifactor authentication capabilities using NPS](../identity/authentication/howto-mfa-nps-extension)
- [Configure the Microsoft Entra multifactor authentication NPS extension](../identity/authentication/howto-mfa-nps-extension-advanced)
- [VPN with Microsoft Entra multifactor authentication using the NPS extension](../identity/authentication/howto-mfa-nps-extension-vpn)

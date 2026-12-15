---
source: https://learn.microsoft.com/entra/architecture/auth-remote-desktop-gateway
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1HrxFT29iBvi5zugXdONduAxMbw="
last_modified: Sat, 05 Dec 2026 09:49:46 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/auth-remote-desktop-gateway
sha256: 6e86ee3f1e70cff2468a1d9d0e2c2a23b7aab9128edc86a35274ba071c7d1ec3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remote Desktop Gateway Services with Microsoft Entra ID - Microsoft Entra

A standard Remote Desktop Services (RDS) deployment includes various [Remote Desktop role services](/en-us/windows-server/remote/remote-desktop-services/desktop-hosting-logical-architecture) running on Windows Server. The RDS deployment with Microsoft Entra application proxy has a permanent outbound connection from the server that is running the connector service. Other deployments leave open inbound connections through a load balancer.

This authentication pattern allows you to offer more types of applications by publishing on-premises applications through Remote Desktop Services. It reduces the attack surface of their deployment by using Microsoft Entra application proxy.

## When to use Remote Desktop Gateway Services

Use Remote Desktop Gateway Services when you need to provide remote access and protect your Remote Desktop Services deployment with pre-authentication.

![architectural diagram](media/authentication-patterns/rdp-auth.png)

## System components

- **User:** Accesses RDS served by Application Proxy.
- **Web browser:** The component that the user interacts with to access the external URL of the application.
- **Microsoft Entra ID:** Authenticates the user.
- **Application Proxy service:** Acts as reverse proxy to forward request from the user to RDS. Application Proxy can also enforce any Conditional Access policies.
- **Remote Desktop Services:** Acts as a platform for individual virtualized applications, providing secure mobile and remote desktop access. It provides end users with the ability to run their applications and desktops from the cloud.

## Implement Remote Desktop Gateway services with Microsoft Entra ID

Explore the following resources to learn more about implementing Remote Desktop Gateway services with Microsoft Entra ID.

- [Publish Remote Desktop with Microsoft Entra application proxy](../identity/app-proxy/application-proxy-integrate-with-remote-desktop-services) describes how Remote Desktop Service and Microsoft Entra application proxy work together to improve productivity of workers who are away from the corporate network.
- The [Tutorial - Add an on-premises app - Application Proxy in Microsoft Entra ID](../identity/app-proxy/application-proxy-add-on-premises-application) helps you to prepare your environment for use with Application Proxy.

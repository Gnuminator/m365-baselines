---
source: https://learn.microsoft.com/entra/architecture/auth-kcd
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "t0Dk6/whQguRz0gVw0g+QdTrWgU="
last_modified: Sat, 05 Dec 2026 09:49:45 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/auth-kcd
sha256: 3f12a848ee9924696e9b7cc25f9e7c340757696faac6de0bd40288a768f4c484
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Kerberos constrained delegation with Microsoft Entra ID - Microsoft Entra

Based on service principal Names, Kerberos Constrained Delegation (KCD) provides constrained delegation between resources. It requires domain administrators to create the delegations and is limited to a single domain. You can use resource-based KCD to provide Kerberos authentication for a web application that has users in multiple domains within an Active Directory forest.

Microsoft Entra application proxy can provide single sign-on (SSO) and remote access to KCD-based applications that require a Kerberos ticket for access and Kerberos Constrained Delegation (KCD).

To enable SSO to your on-premises KCD applications that use integrated Windows authentication (IWA), give private network connectors permission to impersonate users in Active Directory. The private network connector uses this permission to send and receive tokens on the users' behalf.

## When to use KCD

Use KCD when there's a need to provide remote access, protect with pre-authentication, and provide SSO to on-premises IWA applications.

![Diagram of architecture](media/authentication-patterns/kcd-auth.png)

## Components of system

- **User:** Accesses legacy application that Application Proxy serves.
- **Web browser:** The component that the user interacts with to access the external URL of the application.
- **Microsoft Entra ID:** Authenticates the user.
- **Application Proxy service:** Acts as reverse proxy to send requests from the user to the on-premises application. It sits in Microsoft Entra ID. Application Proxy can enforce Conditional Access policies.
- **Private network connector:** Installed on Windows on-premises servers to provide connectivity to the application. Returns the response to Microsoft Entra ID. Performs KCD negotiation with Active Directory, impersonating the user to get a Kerberos token to the application.
- **Active Directory:** Sends the Kerberos token for the application to the private network connector.
- **Legacy applications:** Applications that receive user requests from Application Proxy. The legacy applications return the response to the private network connector.

## Implement Windows authentication (KCD) with Microsoft Entra ID

Explore the following resources to learn more about implementing Windows authentication (KCD) with Microsoft Entra ID.

- [Kerberos-based single sign-on (SSO) in Microsoft Entra ID with Application Proxy](../identity/app-proxy/how-to-configure-sso-with-kcd) describes prerequisites and configuration steps.
- The [Tutorial - Add an on-premises app - Application Proxy in Microsoft Entra ID](../identity/app-proxy/application-proxy-add-on-premises-application) helps you to prepare your environment for use with Application Proxy.

---
source: https://learn.microsoft.com/entra/architecture/resilience-in-infrastructure
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "PVrG00LXD4gqJRgKiK1QlEGltMk="
last_modified: Sat, 05 Dec 2026 09:49:56 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/resilience-in-infrastructure
sha256: aad01463fe8838f3c33b6c33c903cef6eba11a71c63ce435ae5fb1a34b04e62f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Build resilience in your IAM infrastructure with Microsoft Entra ID - Microsoft Entra

Microsoft Entra ID is a global cloud identity and access management system that provides critical services such as authentication and authorization to your organization's resources. This article provides you with guidance to understand, contain, and mitigate the risk of disruption of authentication or authorization services for resources that rely on Microsoft Entra ID.

The document set is designed for

- Identity Architects
- Identity Service Owners
- Identity Operations teams

Also see the documentation for [application developers](resilience-app-development-overview) and for [Azure AD B2C systems](resilience-b2c).

## What is resilience?

In the context of your identity infrastructure, resilience is the ability to endure disruption to services like authentication and authorization, or failure of other components, with minimal or no effect on your business, users, and operations. The effect of disruption can be severe and resilience requires diligent planning.

## Why worry about disruption?

Every call to the authentication system is subject to disruption if any component of the call fails. When authentication is disrupted, because of the underlying component failures, your users won't access their applications. Therefore, reducing the number of authentication calls and number of dependencies in those calls is important to your resilience. Application developers can assert some control over how often tokens are requested. For example, work with your developers to ensure they're using managed identities for Azure resources for their applications wherever possible.

In a token-based authentication system like Microsoft Entra ID, a user's application (client) must acquire a security token from the identity system before it can access an application or other resource. During the validity period, a client can present the same token multiple times to access the application.

When the token presented to the application expires, the application rejects the token, and the client must acquire a new token from Microsoft Entra ID. Acquiring a new token potentially requires user interaction, such as credential prompts or meeting other requirements of the authentication system. Reducing the frequency of authentication calls with longer-lived tokens decreases unnecessary interactions. However, you must balance token life with the risk created by fewer policy evaluations. For more information on managing token lifetimes, see this article on [optimizing reauthentication prompts](../identity/authentication/concepts-azure-multi-factor-authentication-prompts-session-lifetime).

## Ways to increase resilience

The following diagram shows six concrete ways you can increase resilience. Each method is explained in detail in the articles linked in the following Next steps portion of this article.

![Diagram showing overview of admin resilience](media/resilience-in-infrastructure/admin-resilience-overview.png)

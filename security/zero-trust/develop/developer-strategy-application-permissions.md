---
source: https://learn.microsoft.com/security/zero-trust/develop/developer-strategy-application-permissions
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "HN7a4r6esS2AjbUvHUamBeis6CQ="
last_modified: Fri, 04 Dec 2026 08:56:15 GMT
learn_updated_at: 2026-02-19T23:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/develop/developer-strategy-application-permissions
sha256: 6fa4065a59b7a12b8436cc68dbd9644658c75f658316022e24e641401d133bb6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Develop application permissions strategy

As you learn to [develop using Zero Trust principles](overview), reference this article after your review [Acquire authorization to access resources](acquire-application-authorization-to-access-resources) and [Develop delegated permissions strategy](developer-strategy-delegated-permission). Define your application permissions approach to credential management when you use the Microsoft identity platform to [authenticate and authorize](/en-us/entra/identity-platform/authentication-vs-authorization) your applications and manage [permissions and consent](/en-us/entra/identity-platform/permissions-consent-overview).

When [no user is involved](identity-non-user-applications), you don't have an [effective permission model](developer-strategy-delegated-permission) because your application always receives its preassigned permissions.

- **App proves it's the app requesting permission.** Your application [proves its own identity](identity-non-user-applications) with one of the following methods:

    - A certificate, which is the best option.
    - A secret in a sophisticated secret management system.
    - When you develop your services on Azure, use [Managed Identities for Azure resources](/en-us/entra/identity/managed-identities-azure-resources/overview), review the following Manage application credentials section.
- **App always requires advance admin consent.** Your application requests this permission with the `.default` scope. It requests the permissions the admin assigns to the application.
- **Trans user functionality.** By default, `User.ReadWrite.All` allows your application to update every user's profile. As an application permission, it allows your application to read and update the profile of every user in the tenant.
- **Permissions granted the app are always the permissions used.** Unlike a [delegated permission](developer-strategy-delegated-permission), application permissions aren't bounded by what any particular user can do.

## Limit application permissions

There are three ways to limit an application to less than global access.

- Microsoft Teams apps have [resource-specific consent](/en-us/microsoftteams/platform/graph-api/rsc/resource-specific-consent) (RSC) that allows an application to access a specific team rather than access all teams in the enterprise. RSC is a Microsoft Teams and Microsoft Graph API integration that allows your app to use API endpoints and manage specific resources. Its permissions model enables Teams and Chat owners to grant consent for your application to access and modify their Teams and Chat data.
- To limit app access to specific mailboxes with a PowerShell script, Microsoft Exchange administrators can create [Exchange application policies](/en-us/graph/auth-limit-mailbox-access). They can limit a particular application to specific mailboxes with `Calendar.Read` or `Mail.Read` access. That allows you to, for example, build an automation that can only read one mailbox or only send mail from one mailbox and not from everyone in the enterprise.
- To allow granular permissions for accessing SharePoint with an application, SharePoint has [Sites.Selected as a specific scope](https://devblogs.microsoft.com/microsoft365dev/controlling-app-access-on-specific-sharepoint-site-collections/). Choose `Sites.Selected` for your application instead of one of the other permissions results, by default, in applications without access to SharePoint site collections. The administrator uses the site permissions endpoint to grant Read, Write, or Read and Write permissions to your application.

## Manage applications credentials

Credential hygiene can ensure that your application quickly recovers from a potential breach. The following best practices guide you in developing applications that carry out detection and remediation while avoiding downtime and affecting legitimate users. These recommendations support the [Zero Trust principle of assume breach](../zero-trust-overview) in preparing you to respond to a security incident.

- **Remove all secrets from code and configuration**. When you use the Azure platform, place secrets in [Key vault](/en-us/azure/key-vault/general/basic-concepts) and access them via [Managed Identities for Azure resources](/en-us/entra/identity/managed-identities-azure-resources/overview). Make your code resilient to handle secret rotations if a compromise occurs. IT admins can remove and rotate secrets and certificates without taking down your application or affecting legitimate users.
- **Use certificates instead of client secrets unless a secure process is in place to manage secrets**. Attackers know that client secrets tend to be less securely handled and leaked secret usage is difficult to track. Certificates can be better managed and revoked if compromised. When you use secrets, build or use a secure no-touch deployment and rollover process for them. Use secrets with a set expiry time period (for example, one year, two years) and avoid *never expires*.
- **Regularly roll over certificates and secrets** to [build resiliency](/en-us/entra/architecture/resilience-app-development-overview) in your application and avoids outage due to an emergency rollover.

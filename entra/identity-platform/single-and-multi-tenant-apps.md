---
source: https://learn.microsoft.com/entra/identity-platform/single-and-multi-tenant-apps
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "TfvgCuHxQTozjTy4xCwwTM6CWvM="
last_modified: Sat, 05 Dec 2026 09:36:54 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity-platform/single-and-multi-tenant-apps
sha256: d3719267ca7e8b367d44aef9697dde4a65fa07013761829ab57084ff5c2f24a4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Single and multitenant apps in Microsoft Entra ID - Microsoft identity platform

Microsoft Entra ID organizes objects like users and apps into groups called *tenants*. Tenants allow an administrator to set policies on the users within the organization and the apps that the organization owns to meet their security and operational policies.

## Who can sign in to your app?

When it comes to developing apps, developers can choose to configure their app to be either single-tenant or multitenant during app registration.

- Single-tenant apps are only available in the tenant they were registered in, also known as their home tenant.
- Multitenant apps are available to users in both their home tenant and other tenants.

When you register an application, you can configure it to be single-tenant or multitenant by setting the audience as follows.

| Audience | Single/multi-tenant | Who can sign in |
| --- | --- | --- |
| Accounts in this directory only | Single tenant | All user and guest accounts in your directory can use your application or API. Use this option if your target audience is internal to your organization.  Use if building an app registration for a third party that instructs you to build your own app registration for their app. |
| Accounts in any Microsoft Entra directory | Multitenant | All users and guests with a work or school account from Microsoft can use your application or API. This includes schools and businesses that use Microsoft 365. Use this option if your target audience is business or educational customers. |
| Accounts in any Microsoft Entra directory and personal Microsoft accounts (such as Skype, Xbox, Outlook.com) | Multitenant | All users with a work or school, or personal Microsoft account can use your application or API. It includes schools and businesses that use Microsoft 365 as well as personal accounts that are used to sign in to services like Xbox and Skype. Use this option to target the widest set of Microsoft accounts. |

## Best practices for multitenant apps

Building great multitenant apps can be challenging because of the number of different policies that IT administrators can set in their tenants. If you choose to build a multitenant app, follow these best practices:

- Test your app in a tenant that has configured [Conditional Access policies](v2-conditional-access-dev-guide).
- Follow the principle of least user access to ensure that your app only requests permissions it actually needs.
- Provide appropriate names and descriptions for any permissions you expose as part of your app. This helps users and admins know what they're agreeing to when they attempt to use your app's APIs. For more information, see the best practices section in the [permissions guide](permissions-consent-overview).

Note

Multitenant applications can be deployed to the same national cloud instances, but not across [Azure National Clouds](authentication-national-cloud). Examples:

- A multitenant application created in a commercial tenant can be added to other commercial tenants.
- A multitenant application created in an Azure Government tenant can be added to other Azure Government tenants.

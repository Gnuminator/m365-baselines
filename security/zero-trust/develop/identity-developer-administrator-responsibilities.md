---
source: https://learn.microsoft.com/security/zero-trust/develop/identity-developer-administrator-responsibilities
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "8IXUccgwz0TzduYxdmQ7+Jq3M64="
last_modified: Fri, 04 Dec 2026 08:56:15 GMT
learn_updated_at: 2026-03-26T22:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/develop/identity-developer-administrator-responsibilities
sha256: 67df2c611e87870eb65e8369881e4d8815ab2e068a86812911ce7cd059e733c8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Developer and administrator responsibilities

When you create applications in the Microsoft identity platform, work with IT Professionals who have administrator privileges in Microsoft Entra ID to enable your applications to take full advantage of the Microsoft identity platform. Know what your IT Pros need from you and what you need from them to streamline your Zero Trust development workflow.

## Developers and IT Pros must work together

IT organizations increasingly block apps with vulnerabilities. As IT departments embrace a [Zero Trust approach](overview), developers who don't provide applications that follow Zero Trust principles risk not having their apps adopted. Following Zero Trust principles can help ensure that your application is eligible for adoption in a Zero Trust environment.

App developers usually implement, evaluate, and validate aspects of Zero Trust before working with an organization's IT Pros to achieve full compliance and adherence. Developers are responsible for building and integrating apps so that IT Pros can use their tools to further secure the applications. Partner with IT Pros so that you can:

- Minimize the probability of or prevent security compromise.
- Quickly respond to compromise and reduce damage.

The following table summarizes the decisions and tasks required for developer and IT Pro roles to build and deploy secure applications in the Microsoft identity platform. Read on for key details and links to articles to help you plan your secure application development.

**Developer**

- [Register app](/en-us/entra/identity-platform/quickstart-register-app) in Microsoft identity platform.
- Define [supported account types](identity-supported-account-types).
- Determine if app works on behalf of [itself](identity-non-user-applications) or user.
- Define [resources](acquire-application-authorization-to-access-resources) required and how/when to request permission.

**IT Pro Administrator**

- Configure who can register apps in tenant.
- Assign application users, groups, and roles.
- Grant permissions to applications.
- Define policies, including conditional access policy.

## Zero Trust considerations

When entities (individuals, applications, devices) need to access resources in your application, work with IT Pros and consider Zero Trust and security policy enforcement options. Together, decide which access policies to implement and enforce. Microsoft's policy enforcement engine needs to be in touch with threat intelligence, signal processing, and existing policies. Every time an entity needs to access a resource, it goes through the policy enforcement engine.

IT Pros can apply conditional access policies to Security Assertions Markup Language (SAML) apps at authentication. For OAuth 2.0 applications, they can apply policies when an application attempts to access a resource. IT Pros determine which conditional access policies apply to your application (SAML) or the resources that your application accesses (OAuth 2.0).

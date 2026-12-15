---
source: https://learn.microsoft.com/entra/architecture/resilience-with-continuous-access-evaluation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "rcqQpP2BGyiFfJb4qWo6B7zjFEA="
last_modified: Sat, 05 Dec 2026 09:49:56 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/resilience-with-continuous-access-evaluation
sha256: 1cfd2cb620efcf4fb20d4c6852ef88ae18b7fc3252ec461931c6b74ea6c5eecf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Build resilience by using Continuous Access Evaluation in Microsoft Entra ID - Microsoft Entra

[Continuous Access Evaluation (CAE)](../identity/conditional-access/concept-continuous-access-evaluation) allows Microsoft Entra applications to subscribe to critical events that can then be evaluated and enforced. CAE includes evaluation of the following events:

- User account deleted or disabled
- Password for user changed
- MFA enabled for user
- Administrator explicitly revokes a token
- Elevated user risk detected

As a result, applications can reject unexpired tokens based on the events signaled by Microsoft Entra ID as depicted in the following diagram.

![conceptualiagram of CAE](media/resilience-with-cae/admin-resilience-continuous-access-evaluation.png)

## How does CAE help?

The CAE mechanism allows Microsoft Entra ID to issue longer-lived tokens while enabling applications to revoke access and force reauthentication only when needed. The net result of this pattern is fewer calls to acquire tokens, which means that the end-to-end flow is more resilient.

To use CAE, both the service and the client must be CAE-capable. Microsoft 365 services such as Exchange Online, Teams, and SharePoint Online support CAE. On the client side, browser-based experiences that use these Office 365 services (such as Outlook Web App) and specific versions of Office 365 native clients are CAE-capable. More Microsoft cloud services will become CAE-capable.

Microsoft is working with the industry to build [standards](https://openid.net/wg/sse/) that will allow third party applications to use CAE capability. You can also develop applications that are CAE-capable. For more information about CAE-capable application development, see [How to build resilience in your application](resilience-app-development-overview).

## How do I implement CAE?

- [Update your code to use CAE-enabled APIs](../identity-platform/app-resilience-continuous-access-evaluation).
- [Enable CAE](../identity/conditional-access/concept-continuous-access-evaluation) in the Microsoft Entra Security Configuration.
- Ensure that your organization is using [compatible versions](../identity/conditional-access/concept-continuous-access-evaluation) of Microsoft Office native applications.
- [Optimize your reauthentication prompts](../identity/authentication/concepts-azure-multi-factor-authentication-prompts-session-lifetime).

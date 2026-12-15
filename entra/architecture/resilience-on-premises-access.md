---
source: https://learn.microsoft.com/entra/architecture/resilience-on-premises-access
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "s8+o1S477y+bD749CDYGtJBYH1I="
last_modified: Sat, 05 Dec 2026 09:49:56 GMT
learn_updated_at: 2026-03-27T05:06:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/resilience-on-premises-access
sha256: 4f48124a89066f741bd85dcf0f9e1f5e48a86419c676706dce28ecafa6247c3a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Build resilience in application access with Application Proxy - Microsoft Entra

Application Proxy is a feature of Microsoft Entra ID that enables users to access on premises web applications from a remote client. Application Proxy includes the Application Proxy service in the cloud and the private network connectors that run on an on-premises server.

Users access on premises resources through a URL published via Application Proxy. They're redirected to the Microsoft Entra sign-in page. The Application Proxy service in Microsoft Entra ID then sends a token to the private network connector in the corporate network that passes the token to the on-premises Active Directory. The authenticated user can then access the on-premises resource. In the diagram below, [connectors](../global-secure-access/concept-connectors) are shown in a [connector group](../global-secure-access/concept-connector-groups).

Important

When you publish your applications via Application Proxy, you must implement [capacity planning and appropriate redundancy for the private network connectors](../global-secure-access/concept-connectors#specifications-and-sizing-requirements).

![Architecture diagram of Application y](media/resilience-on-prem-access/admin-resilience-app-proxy.png))

## How do I implement Application Proxy?

To implement remote access with Microsoft Entra application proxy, see the following resources.

- [Planning an Application Proxy deployment](../identity/app-proxy/conceptual-deployment-plan)
- [High availability and load balancing best practices](../identity/app-proxy/application-proxy-high-availability-load-balancing)
- [Configure proxy servers](../identity/app-proxy/application-proxy-configure-connectors-with-proxy-servers)
- [Design a resilient access control strategy](../identity/authentication/concept-resilient-controls)

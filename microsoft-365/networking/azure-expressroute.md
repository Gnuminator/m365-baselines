---
source: https://learn.microsoft.com/microsoft-365/networking/azure-expressroute
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "zIKQzA7bYPmu0zL1oUcrum35JUQ="
last_modified: Tue, 15 Dec 2026 18:54:41 GMT
learn_updated_at: 2026-12-15T17:18:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/networking/azure-expressroute?view=o365-worldwide
sha256: 651d6064f678c2329c7c515f365533defa74dc87eea08065436275ff0b4166a3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure ExpressRoute for Microsoft 365

*This article applies to Microsoft 365 Enterprise.*

Learn how Azure ExpressRoute is used with Microsoft 365 and how to plan the network implementation project that will be required if you meet specific requirements for deploying Azure ExpressRoute for use with Microsoft 365.

Note

We **do not recommend** ExpressRoute for Microsoft 365 because it doesn't provide the best connectivity model for the service in most circumstances. As such, Microsoft authorization is required to use this connectivity model. We review every customer request and authorize ExpressRoute for Microsoft 365 only in the rare scenarios where it's necessary. Read the [ExpressRoute for Microsoft 365 guide](https://www.microsoft.com/download/details.aspx?id=102899) for more information and following a comprehensive review of the document with your productivity, network, and security teams, work with your Microsoft account team to submit an exception if needed. Unauthorized subscriptions trying to create route filters for Microsoft 365 will receive an error message:

The customer subscription ID &lt;Azure subscription ID&gt; isn't authorized for creating route filters for Office 365.

## Planning Azure ExpressRoute for Microsoft 365

In addition to internet connectivity, you might choose to route a subset of your Microsoft 365 network traffic over Azure ExpressRoute.

Regardless of whether you have an existing MPLS WAN, ExpressRoute can be added to your network architecture in one of three ways; through a supported cloud exchange colocation provider, an Ethernet point-to-point connection provider, or through an MPLS connection provider. See what [providers are available in your region](/en-us/azure/expressroute/expressroute-locations). The direct ExpressRoute connection enables connectivity to the applications outlined in What Microsoft 365 services are included?. Network traffic for all other applications and services will continue to traverse the internet.

Consider the following high-level network diagram, which shows a typical Microsoft 365 customer connecting to Microsoft's datacenters over the internet for access to all Microsoft applications such as Microsoft 365, Windows Update, and TechNet. Customers use a similar network path regardless of whether they're connecting from an on-premises network or from an independent internet connection.

![Microsoft 365 network connectivity.](media/azure-expressroute/9d8bc622-4a38-4a3b-a0f3-68657712d460.png)

Now look at the updated diagram, which depicts a Microsoft 365 customer who uses both the internet and ExpressRoute to connect to Microsoft 365. Notice that some connections such as Public DNS and Content Delivery Network nodes still require the public internet connection. Also notice the customer's users who aren't located in their ExpressRoute connected building are connecting over the Internet.

![Microsoft 365 connectivity with ExpressRoute.](media/azure-expressroute/251788c4-0937-4584-9b2c-df08e11611fc.png)

## What Microsoft 365 services are included?

The following table lists the Microsoft 365 services that are supported over ExpressRoute. Review the [Microsoft 365 endpoints article](urls-and-ip-address-ranges) to understand which network requests for these applications require internet connectivity.

| Applications included |
| --- |
| Exchange Online^1^ Built-in security features for all cloud mailboxes^1^ Delve^1^ |
| Skype for Business Online^1^ Microsoft Teams ^1^ |
| SharePoint^1^ OneDrive^1^ Project Online^1^ |
| Portal and shared^1^ Microsoft Entra ID ^1^ Microsoft Entra Connect^1^ Office^1^ |

^1^ Each of these applications has internet connectivity requirements not supported over ExpressRoute. See the [Microsoft 365 endpoints article](urls-and-ip-address-ranges) for more information.

The services that aren't included with ExpressRoute for Microsoft 365 are Microsoft 365 Apps for enterprise client downloads, On-premises Identity Provider Sign-In, and Microsoft 365 (operated by 21 Vianet) service in China.

Note

Microsoft Defender for Endpoint doesn't provide integration with Azure ExpressRoute. While this doesn't stop customers from defining ExpressRoute rules that enable connectivity from a private network to Microsoft Defender for Endpoint cloud services, it's up to the customer to maintain rules as the service or cloud infrastructure evolves.

Outlook for Android, iOS, and Mac don't support integration with Azure ExpressRoute and have a required IP range to function properly. As such, any rules that impact autodiscover services need to be maintained by the customer.

## Implementing ExpressRoute for Microsoft 365

Implementing ExpressRoute requires the involvement of network and application owners and requires careful planning to determine the new [network routing architecture](/en-us/azure/architecture/guide/networking/networking-start-here), bandwidth requirements, where security is implemented, high availability, and so on. To implement ExpressRoute, you'll need to:

1. Fully understand the need ExpressRoute satisfies in your Microsoft 365 connectivity planning. Understand what applications use the internet or ExpressRoute and fully plan your network capacity, security, and high availability needs in the context of using both the internet and ExpressRoute for Microsoft 365 traffic.
2. Determine the egress and peering locations for both internet and ExpressRoute traffic^1^.
3. Determine the capacity required on the internet and ExpressRoute connections.
4. Have a plan in place for implementing security and other standard perimeter controls^1^.
5. Have a valid Microsoft Azure account to subscribe to ExpressRoute.
6. Select a connectivity model and an [approved provider](/en-us/azure/expressroute/expressroute-locations). Keep in mind, customers can select multiple connectivity models or partners and the partner doesn't need to be the same as your existing network provider.
7. Validate deployment prior to directing traffic to ExpressRoute.
8. Optionally [implement QoS](https://support.office.com/article/ExpressRoute-and-QoS-in-Skype-for-Business-Online-20c654da-30ee-4e4f-a764-8b7d8844431d) and evaluate regional expansion.

^1^ Important performance considerations. Decisions here can dramatically impact latency, which is a critical for applications such as Skype for Business.

For more references, see [What is Azure ExpressRoute?](/en-us/azure/expressroute/expressroute-introduction)

To purchase ExpressRoute for Microsoft 365, you'll need to work with one or more [approved providers](/en-us/azure/expressroute/expressroute-locations) to provision the desired number and size circuits with an ExpressRoute Premium subscription. There are no more licenses to purchase from Microsoft 365.

Ready to sign up for [ExpressRoute for Microsoft 365](https://azure.microsoft.com/products/expressroute/)?

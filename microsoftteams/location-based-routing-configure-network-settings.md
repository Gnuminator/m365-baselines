---
source: https://learn.microsoft.com/microsoftteams/location-based-routing-configure-network-settings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "HP9d/NibUR2pj7Lvu2bLOTP+ZUc="
last_modified: Fri, 04 Dec 2026 08:58:59 GMT
learn_updated_at: 2026-09-25T02:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/location-based-routing-configure-network-settings
sha256: 272d576b37b7d6a347e52542911732436358a75bf25784112f1a62e560d0c632
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure network settings - Location-Based Routing - Microsoft Teams

This article describes how to configure network settings for Location-Based Routing. This article applies to Direct Routing and Operator Connect for India.

- **If you have Direct Routing,** see [Plan Location-Based Routing for Direct Routing](location-based-routing-plan) to review other steps you need to take before you configure network settings.
- **If you have Operator Connect for India**, see [Plan and configure Location-Based Routing for Operator Connect for India](location-based-routing-india-plan) before configuring your network settings.

## Define network regions

A network region contains a collection of network sites and interconnects various parts of a network across multiple geographic areas. For steps on how to configure network regions, go to [Manage your network topology for cloud features in Teams](manage-your-network-topology).

## Define network sites

A network site represents a location where your organization has a physical venue, such as an office, a set of buildings, or a campus. You must associate each network site in your topology with a network region. For steps on how to configure network sites, see [Manage your network topology for cloud features in Teams](manage-your-network-topology).

- **For Direct Routing**, a best practice for Location-Based Routing is to create a separate site for each location that has unique Public Switched Telephone Network (PSTN) connectivity. You can create a site that's enabled for Location-Based Routing or a site that's not enabled for Location-Based Routing. For example, you might want to create a site that's not enabled for Location-Based Routing to allow users who are enabled for Location-Based Routing to make PSTN calls when they roam to that site.
- **For Operator Connect for India**, you will define you network sites, but you do not need to enable sites for Location-Based Routing.

## Define network subnets

Each subnet must be associated with a specific network site. You can associate multiple subnets with the same network site, but you can't associate multiple sites with the same subnet. For steps on how to configure network subnets, see [Manage your network topology for cloud features in Teams](manage-your-network-topology).

For Location-Based Routing, IP subnets at the location where Teams endpoints can connect to the network must be defined and associated to a defined site to restrict toll bypass.

This association of subnets enables Location-Based Routing to locate the endpoints geographically to determine whether a given PSTN call should be allowed. Both IPv6 and IPv4 subnets are supported. When determining whether a Teams endpoint is located at a site, Location-Based Routing first checks for a matching IPv6 address. If an IPv6 address isn't present, Location-Based Routing checks for an IPv4 address.

## Define trusted IP addresses (external subnets)

Trusted IP addresses are the internet external IP addresses of the enterprise network and are used to determine whether the user's endpoint is inside the corporate network. For steps on how to configure trusted IP addresses, see [Manage your network topology for cloud features in Teams](manage-your-network-topology).

If the user's external IP address matches an IP address that's in the trusted IP address list, Location-Based Routing checks to determine the internal subnet where the user's endpoint is located.

If the user's external IP address doesn't match any IP address that's defined in the trusted IP address list, the endpoint is classified as being at an unknown location and the following rules apply:

- **For Direct Routing users**, any PSTN calls to or from a user who is enabled for Location-Based Routing are blocked.
- **For Operator Connect for India users**, any PSTN calls to or from a user at an unknown location are blocked.

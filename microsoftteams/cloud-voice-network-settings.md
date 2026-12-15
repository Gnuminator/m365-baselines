---
source: https://learn.microsoft.com/microsoftteams/cloud-voice-network-settings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3Aje3mijN9N+pVbudi5Ff7GpwXI="
last_modified: Fri, 04 Dec 2026 08:58:16 GMT
learn_updated_at: 2026-03-26T05:59:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/cloud-voice-network-settings
sha256: d547274fb4699b8b1743230b11470c9ab71342c5f9bcf2d79501117fd20a707a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Network settings for cloud voice features - Microsoft Teams

Learn about network regions, network sites, network subnets, and trusted IP addresses.

These terms and concepts are used throughout our cloud voice documentation for [Location-Based Routing for Direct Routing](location-based-routing-plan) and [dynamic emergency calling](configure-dynamic-emergency-calling). If you're deploying these cloud voice features in your organization, you must configure network settings for use with these features in Microsoft Teams.

This article gives you an overview of the network settings that are common to Location-Based Routing and dynamic emergency calling. Depending on the cloud voice feature and capability that you're deploying, you configure some or all of these settings. For steps on how to configure these settings, see [Manage your network topology for cloud features in Teams](manage-your-network-topology).

Note that it can take some time (up to four hours) for some changes to network settings (such as a new address, network identifier, and so on) to propagate and be available to Teams clients.

Note

Any feature-specific requirements for network settings are documented in the configuration topics for that feature.

## Network region

A network region contains a collection of network sites. It interconnects various parts of a network across multiple geographic areas. For example, if your organization has many sites located in India, you can choose to designate "India" as a network region. Each network site must be associated with a network region.

The same network regions are shared by Location-Based Routing for Direct Routing and enhanced emergency services. If you already created network regions for one feature, you don't have to create new network regions for the other feature.

## Network site

A network site represents a location where your organization has a physical venue, such as an office, a set of buildings, or a campus. Network sites are defined as a collection of IP subnets. Each network site must be associated with a network region.

## Network subnet

Each subnet must be associated with a specific network site. A client's location is determined based on the network subnet and the associated network site. You can associate multiple subnets with the same network site but you can't associate multiple sites with the same subnet.

Subnet information is used to determine the network site on which an endpoint is located when a new session is initiated. When the location of each party in a session is known, the cloud voice feature can apply that information to determine how to handle call setup or routing.

For each network site, you should work with your network administrator to determine which IP subnets are assigned to which network site. For example, assume the New York site in the North America region is assigned the following IP subnets: 172.29.80.0/23, 157.57.216.0/25, 172.29.91.0/23, 172.29.81.0/24. Assume Bob, who usually works in Detroit, travels to the New York office for training. When he turns on his computer and connects to the network, his computer gets an IP address in one of the four ranges that are allocated for New York; for example, 172.29.80.103.

## Trusted IP address

Trusted IP addresses are the internet external IP addresses of the enterprise network. They determine whether the user's endpoint is inside the corporate network before checking for a specific site match.

If the user's external IP address matches an IP address that's in the trusted IP address list, the cloud voice feature checks to determine the internal subnet where the user's endpoint is located. A match can be made against either IPv4 or IPv6 IP addresses and is dependent upon the format of the IP packet sent to the network settings. (If the enterprise network has both IPv4 and IPv6 internet accessible external IP addresses, you must add both as trusted IP addresses.)

If the user's external IP address doesn't match an IP address that's in the trusted IP address list, the endpoint is classified as being at an unknown location.

Important

Network configuration setting lookups are not supported with cloud proxy service deployments that modify the source IP addresses from Teams clients.

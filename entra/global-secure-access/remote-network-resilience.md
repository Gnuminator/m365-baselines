---
source: https://learn.microsoft.com/entra/global-secure-access/remote-network-resilience
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "OQz4T/EiY8EOpsi9h5etckdhyTU="
last_modified: Sat, 05 Dec 2026 09:50:54 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/remote-network-resilience
sha256: 80589f755eda49e678b0d48d3af4759c40621fded74a91ebcd7ee56987691c74
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enhance Remote Network Resilience with Global Secure Access - Global Secure Access

This article provides actionable recommendations to enhance the resilience of remote networks. To ensure optimal deployment and performance of Global Secure Access remote network connectivity, follow these best practices:

## Configure redundant tunnels and failovers

Configure multiple Internet Protocol Security (IPsec) tunnels from the customer premises equipment (CPE) to different Global Secure Access edges or POPs.

### Zone redundancy

The **Zone redundancy** option creates two IPsec tunnels in different availability zones, but within the same Azure region.

![Screenshot of the Connectivity step, with the Add a link pane showing the Zone redundancy menu option.](media/remote-network-resilience/zone-redundancy.png)

### Geographic redundancy

You can also achieve redundancy by creating a new remote network in a different geographic region. You can use the same CPE configuration to set up IPsec tunnels in the secondary remote network.

![Screenshot of the list of remote networks in multiple geographic regions.](media/remote-network-resilience/geographic-redundancy.png)

Use the CPE's management console to assign weights to these IPsec tunnels and decide how to route traffic through them.

| Tunnel weighting | Traffic routing |
| --- | --- |
| Equal split | active-active |
| Primary/secondary | active-standby |

### Dynamic route learning

Use Border Gateway Protocol (BGP) for dynamic route learning. If BGP isn't supported on the device, set up static routes with appropriate metrics.

## Set up CPE according to your desired security posture

Configure CPE based on whether your business prioritizes security or productivity.

### Prioritize security

If you prioritize security, prevent user traffic from going to the destination without first going through Global Secure Access. To do so, statically route traffic over the IPsec tunnel with Global Secure Access without setting up the default route.

### Prioritize productivity

If you prioritize productivity, set up a default route for traffic. This way, if a Global Secure Access VPN gateway or backend service goes down, user traffic continues directly through the default route.

Important

**Recommendation**: Set up a default route and configure an IP SLA Layer 7 health probe to monitor the endpoint.

To set up a default route:

1. Configure an IP SLA Layer 7 health probe to monitor the endpoint `http://m365.remote-network.edgediagnostic.globalsecureaccess.microsoft.com:6543/ping`. For guidance, see [How to create a remote network with Global Secure Access](how-to-create-remote-networks).
2. Alternatively, set the probe to monitor IP address `198.18.1.101`. Statically send these IP addresses over the Global Secure Access IPsec tunnel from your CPE. We're adding this IP address to the Microsoft 365 BGP route advertisement.

Note

These endpoints are accessible only through Global Secure Access remote network connectivity.

## Configure monitoring and observability

Monitor traffic logs and remote network health events by exporting them to your Log Analytics workspace. Set up Azure Monitor alert rules to track the health of your workspace. For more information, see [What are remote network health logs?](how-to-remote-network-health-logs).

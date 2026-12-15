---
source: https://learn.microsoft.com/entra/global-secure-access/concept-microsoft-traffic-profile
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "UKCP2b6/BIkTYCxIIaNJ0F95pR4="
last_modified: Sat, 05 Dec 2026 09:50:35 GMT
learn_updated_at: 2026-07-27T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/concept-microsoft-traffic-profile
sha256: 3182d2f3f6633f5f275cfef315880019b37f0fc9cb2226b0ea67f607d916ab34
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Learn about the Microsoft Traffic Profile - Global Secure Access

Microsoft traffic profile ensures the best performance characteristics for supported services and simplifies the configuration of rules governing traffic acquisition. Preconfigured fully qualified domain names (FQDNs) and IP ranges that are necessary for Microsoft services to function enable you define traffic acquisition behavior based on the Microsoft services that your organization is using.

## Traffic forwarding in the Microsoft traffic profile

A traffic forwarding rules includes the Destination Type (IP or FQDN), Destination (specific FQDNs or IP ranges), Protocol (TCP or UDP), Ports, Traffic Category, and Action. Microsoft traffic profile derives the traffic forwarding rules from the [Microsoft 365 IP and FQDN list](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges) and combines related services based on the traffic category. The traffic category details are described in the [Microsoft 365 Network Connectivity Principles](/en-us/microsoft-365/enterprise/microsoft-365-network-connectivity-principles#optimizing-connectivity-to-microsoft-365-services)

You can configure traffic acquisition behavior for each rule according to specific needs of your organization. Configuring the action to Forward will instruct the Global Secure Access client and Remote Networks to acquire traffic. Configuring the rule action to Bypass will instruct the Global Secure Access Client and Remote Networks to skip traffic acquisition for FQDNs and IP ranges in that rule.

Important

When a rule is set to Bypass, the Internet Access traffic profile will not acquire this traffic. Even with the Internet Access profile enabled, the bypassed traffic will skip Global Secure Access acquisition and use that client's network routing path to egress to the Internet. Traffic available for acquisition in the Microsoft traffic profile can be only acquired in the Microsoft traffic profile.

Traffic rules are grouped based on the application type. You can enable or disable traffic acquisition for an entire group. When the group is enabled, you can control the behavior of individual rules separately. When the group is disabled, all traffic covered by the rules in that group is bypassed.

## Default traffic acquisition behavior

When you enable the Microsoft traffic profile, the rule list available to you is populated based on the supported traffic rules at the time of the traffic profile enablement. When we introduce a new rule, it will become visible in your configuration in the Forward mode in the Microsoft traffic profile, and in Bypass mode in the Internet Access profile.

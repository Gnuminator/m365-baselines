---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-devicenetworkinfo-table
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "7pSYN/l7UKMwHfYL6wI7PX90jvM="
last_modified: Mon, 14 Dec 2026 09:29:03 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicenetworkinfo-table
sha256: 8e1a1564a4eb534efd39882f8a7d65d0f5768be4607148f9fb06295c732089e3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# DeviceNetworkInfo table in the advanced hunting schema - Microsoft Defender XDR

The `DeviceNetworkInfo` table in the [advanced hunting](advanced-hunting-overview) schema contains information about networking configuration of machines, including network adapters, IP and MAC addresses, and connected networks or domains. Use this reference to construct queries that return information from this table.

Important

Some information relates to prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

This advanced hunting table is populated by records from Microsoft Defender for Endpoint. If your organization hasn't deployed the service in Microsoft Defender, queries that use the table aren't going to work or return any results. For more information about how to deploy Defender for Endpoint in the Defender portal, read [Deploy supported services](deploy-supported-services).

For information on other tables in the advanced hunting schema, [see the advanced hunting reference](advanced-hunting-schema-tables).

| Column name | Data type | Description |
| --- | --- | --- |
| `Timestamp` | `datetime` | Date and time when the event was recorded |
| `DeviceId` | `string` | Unique identifier for the device in the service |
| `DeviceName` | `string` | Fully qualified domain name (FQDN) of the device |
| `NetworkAdapterName` | `string` | Name of the network adapter |
| `MacAddress` | `string` | MAC address of the network adapter |
| `NetworkAdapterType` | `string` | Network adapter type. For the possible values, refer to [this enumeration](/en-us/dotnet/api/system.net.networkinformation.networkinterfacetype). |
| `NetworkAdapterStatus` | `string` | Operational status of the network adapter. For the possible values, refer to [this enumeration](/en-us/dotnet/api/system.net.networkinformation.operationalstatus). |
| `TunnelType` | `string` | Tunneling protocol, if the interface is used for this purpose, for example 6to4, Teredo, ISATAP, PPTP, SSTP, and SSH |
| `ConnectedNetworks` | `string` | Networks that the adapter is connected to. Each JSON element in the array contains the network name, category (public, private or domain), a description, and a flag indicating if it's connected publicly to the internet. |
| `DnsAddresses` | `string` | DNS server addresses in JSON array format |
| `IPv4Dhcp` | `string` | IPv4 address of DHCP server |
| `IPv6Dhcp` | `string` | IPv6 address of DHCP server |
| `DefaultGateways` | `string` | Default gateway addresses in JSON array format |
| `IPAddresses` | `string` | JSON array containing all the IP addresses assigned to the adapter, along with their respective subnet prefix and IP address space, such as public, private, or link-local |
| `ReportId` | `long` | Event identifier based on a repeating counter. To identify unique events, this column must be used in conjunction with the DeviceName and Timestamp columns. |
| `NetworkAdapterVendor` | `string` | Name of the manufacturer or vendor of the network adapter |
| `OnboardingStatus` | `string` | Indicates whether the device is currently onboarded to Microsoft Defender for Endpoint or if the device is not supported |
| `NetworkAdapterDnsSuffix` | `string` | Domain suffix assigned to the device’s network adapter, indicating the network environment the network adapter is connected to |

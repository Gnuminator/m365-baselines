---
source: https://learn.microsoft.com/azure/sentinel/cisco-ftd-firewall
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "EscCXr/BaaR7opm/eH/Hn8AOU5U="
last_modified: Sat, 05 Dec 2026 09:19:54 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/cisco-ftd-firewall
sha256: 58b5461afd7a37150eabf9a0ad857572bcdefb944da0279dbf0c96a484c15940
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Collect data from Cisco Secure Firewall devices with ASA or FTD connectors

Microsoft Sentinel provides two connectors that collect logs from Cisco Secure Firewall devices, depending on whether the devices run the Firewall Threat Defense (FTD) or Adaptive Security Appliance (ASA) software. This article explains when to use each connector and provides links to installation instructions.

## Collect Syslog from a Cisco FTD or ASA device

To collect syslog from FTD or ASA devices, use the [Cisco ASA/FTD via AMA connector](data-connectors-reference#cisco-asaftd-via-ama). For information on syslog configuration guidance for Cisco FTD, see the Cisco documentation [External Logging Configuration](https://secure.cisco.com/secure-firewall/docs/external-logging-configuration).

## Collect CEF logs from a Cisco FTD device

To collect CEF logs from a Cisco FTD device:

Warning

The eNcore client is no longer being updated, and Cisco recommends the syslog format for new deployments. Use the following steps only if you specifically need the CEF path.

1. Install and configure the eNcore eStreamer client, which collects logs from FTD devices (via the Firewall Management Center) and converts them to Common Event Format (CEF). For more information, see the full [Cisco eStreamer eNcore installation guide](https://www.cisco.com/c/en/us/td/docs/security/firepower/670/api/eStreamer_enCore/eStreamereNcoreSentinelOperationsGuide_409.html).
2. Install [CEF via AMA connector](connect-cef-syslog-ama).

---
source: https://learn.microsoft.com/entra/global-secure-access/reference-threat-intelligence-threat-types
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Ohjc8J6mhUba7EBacztw/spU6rc="
last_modified: Sat, 05 Dec 2026 09:50:53 GMT
learn_updated_at: 2026-03-25T05:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/reference-threat-intelligence-threat-types
sha256: a08a31a13441eb33b2d78c48bf8b40934a41cc4d82ebccd79067919fbdcdd027
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Global Secure Access Threat intelligence threat types - Global Secure Access

## Overview

When you set up threat intelligence rules blocking access to high severity threat sites, Microsoft assigns each transaction a threat type. This article provides a list of categories along with explanations.

Note

You can check a destination's threat type using the Threat Type column in Global Secure Access [Traffic Logs](how-to-view-traffic-logs). If you would like to report a false positive, in addition to adding a new rule, you can make a request via email using [this template](mailto:GSAThreatIntel@microsoft.com?subject=%5BCustomer%20Dispute%5D%20%3CDestination%3E%20is%20a%20false%20positive&amp;body=Dispute%20Type%3A%20Threat%20intelligence%20false%20positive%0AURL%20OR%20FQDN%20OR%20IP%20%3A%20%3C%3E%0AThreat%20Type%20%3A%20%3C%3E%0AJustification%3A%20%3C%3E).

## Threat types

| Threat Type | Description |
| --- | --- |
| Botnet | Indicator is detailing a botnet node/member. |
| BruteForce | Indicator is detailing a Brute Force attack. It can be either victim or attacker. |
| C2 | Indicator is detailing a C2 (Command & Control) node of a botnet. |
| CryptoMining | Traffic involving this network address / URL is an indication of Crypto Mining / Resource abuse. |
| Darknet | Indicator is that of a Darknet node/network. |
| DDoS | Indicators relating to an active or upcoming DDoS (distributed denial of service) campaign. |
| MaliciousUrl | URL that is serving malware. |
| Malware | Indicator describing a malicious file or files. |
| Phishing | Indicators relating to a phishing campaign. |
| Proxy | Indicator is that of a proxy service. |
| PUA | PUA (Potentially Unwanted Application). |
| WatchList or Suspicious | This is the generic bucket into which indicators are placed when it cannot be determined exactly what the threat is or will require manual interpretation. |

---
source: https://learn.microsoft.com/defender-business/mdb-asr
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LIpvKQ6veVUyWfiilr0gOM+RRjI="
last_modified: Sat, 05 Dec 2026 09:20:46 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-business/mdb-asr
sha256: dbd1a520c5d28204bd4647700f5dcf85910bf02af43e5d167ec7ffcb7c9de980
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Attack Surface Reduction in Microsoft Defender for Business - Microsoft Defender for Business

*Attack surfaces* are all the places and ways the network and devices in your organization are vulnerable to cyberattack. For example:

- Unsecured devices.
- Unrestricted access to URLs on company devices.
- Unrestricted running of apps or scripts on company devices.

To help protect your network and devices, Microsoft Defender for Business includes several attack surface reduction capabilities. These capabilities include *attack surface reduction (ASR) rules* as described in the following table:

| Capability | Description |
| --- | --- |
| **[Attack surface reduction (ASR) rules](/en-us/defender-endpoint/attack-surface-reduction-rules-overview)** | Prevent specific actions commonly associated with malicious activity from running on Windows devices. |
| **[Controlled folder access (CFA)](/en-us/defender-endpoint/controlled-folder-access-overview)** | Allow only trusted apps to access protected folders on Windows devices. Think of this capability as ransomware mitigation. |
| **[Firewall protection](mdb-firewall)** | Determines which network traffic can flow to or from your organization's devices. |
| **[Network protection](/en-us/defender-endpoint/network-protection)** | Prevent users from accessing dangerous domains through applications on their Windows and Mac devices. Network protection is also a key component of [web content filtering](mdb-web-content-filtering). |
| **[Web protection](/en-us/defender-endpoint/web-protection-overview)** | Integrates with web browsers and works with network protection to protect against web threats and unwanted content. Web protection includes [web threat protection](/en-us/defender-endpoint/web-threat-protection), [web content filtering](/en-us/defender-endpoint/web-content-filtering), and [custom indicators](/en-us/defender-endpoint/indicators-overview). |

## Configure attack surface reduction features

Note

Microsoft 365 Business Premium includes Microsoft Intune Plan 1, which is the recommended method to configure and deploy security features on devices. Standalone Defender for Business doesn't include Intune, so you need to use another configuration method, for example, Group Policy or PowerShell locally on devices.

- **Attack surface reduction (ASR) rules**: For more information, see [Deployment and configuration methods for ASR rules](/en-us/defender-endpoint/attack-surface-reduction-rules-overview#deployment-and-configuration-methods-for-asr-rules) and [ASR rules deployment guide](/en-us/defender-endpoint/attack-surface-reduction-rules-deployment).
- **Controlled folder access (CFA)**: For more information, see [Deployment and configuration methods for CFA](/en-us/defender-endpoint/controlled-folder-access-overview#deployment-and-configuration-methods-for-cfa).
- **Firewall protection**: Enabled by default when devices are onboarded to Defender for Business and [firewall policies in Defender for Business](mdb-firewall) are applied.
- **Network protection**: Enabled by default when devices are onboarded to Defender for Business and [next-generation protection policies](mdb-next-generation-protection) are applied. Default policies are configured with the recommended security settings.
- **Web protection**: [Set up web content filtering in Microsoft Defender for Business](mdb-web-content-filtering).

## Monitor attack surface reduction features

You can monitor how attack surface reduction features are working in your organization by using the following reports in the Microsoft Defender portal:

- **ASR rules**: [Attack surface reduction (ASR) rules report](/en-us/defender-endpoint/attack-surface-reduction-rules-report)
- **Controlled folder access**: [Monitor controlled folder access activity](/en-us/defender-endpoint/controlled-folder-access-monitor)
- **Network and web protection**: [Web protection monitoring report](/en-us/defender-endpoint/web-protection-monitoring)
- **Firewall**: [Host firewall reporting](/en-us/defender-endpoint/host-firewall-reporting)

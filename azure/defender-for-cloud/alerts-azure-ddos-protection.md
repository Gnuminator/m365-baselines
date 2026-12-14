---
source: https://learn.microsoft.com/azure/defender-for-cloud/alerts-azure-ddos-protection
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "nzFCbheKv1aVFww5WcdVOdi20wc="
last_modified: Fri, 04 Dec 2026 08:19:52 GMT
learn_updated_at: 2026-06-16T18:23:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/defender-for-cloud/alerts-azure-ddos-protection
sha256: 0575b2fe7b68b6087ae548b2ec58bc93e0cd7f525c51d2c914eb4aa4c3a0843a
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Alerts for Azure DDoS Protection - Microsoft Defender for Cloud

This article lists the security alerts you might get for Azure DDoS Protection from Microsoft Defender for Cloud and any Microsoft Defender plans you enabled. The alerts shown in your environment depend on the resources and services you're protecting, and your customized configuration.

Note

Some of the recently added alerts powered by Microsoft Defender Threat Intelligence and Microsoft Defender for Endpoint might be undocumented.

[Learn how to respond to these alerts](manage-respond-alerts).

[Learn how to export alerts](continuous-export).

Note

Alerts from different sources might take different amounts of time to appear. For example, alerts that require analysis of network traffic might take longer to appear than alerts related to suspicious processes running on virtual machines.

## Azure DDoS Protection alerts

[Further details and notes](other-threat-protections#azure-ddos)

### **DDoS Attack detected for Public IP**

(NETWORK\_DDOS\_DETECTED)

**Description**: DDoS Attack detected for Public IP (IP address) and being mitigated.

**[MITRE tactics](alerts-reference#mitre-attck-tactics)**: Probing

**Severity**: High

### **DDoS Attack mitigated for Public IP**

(NETWORK\_DDOS\_MITIGATED)

**Description**: DDoS Attack mitigated for Public IP (IP address).

**[MITRE tactics](alerts-reference#mitre-attck-tactics)**: Probing

**Severity**: Low

Note

For alerts that are in preview: The [Azure Preview Supplemental Terms](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) include additional legal terms that apply to Azure features that are in beta, preview, or otherwise not yet released into general availability.

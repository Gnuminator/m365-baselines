---
source: https://learn.microsoft.com/security/zero-trust/siem-xdr-implement
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "A1fQynWp1rjkFL9x2aRY3qf6oQQ="
last_modified: Fri, 04 Dec 2026 08:56:33 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement
sha256: c824e8f60ec640b322a57881fd851f41ed27a0cdd0fefd41927e7b82a666726d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Zero Trust Security with Microsoft Sentinel and Defender XDR

Microsoft Defender XDR is an extended detection and response (XDR) solution that complements Microsoft Sentinel. An XDR pulls raw telemetry data from multiple services like cloud applications, email security, identity, and access management.

Using artificial intelligence (AI) and machine learning, the XDR performs automatic analysis, investigation, and real-time response. It also correlates security alerts into larger incidents, giving security teams greater visibility into attacks and prioritizing incidents to help analysts gauge threat risk levels.

With Microsoft Sentinel, you can connect to many security sources using built-in connectors and industry standards. With its AI, you can correlate multiple low-fidelity signals spanning multiple sources to create a complete view of the ransomware kill chain and prioritized alerts.

## Common attack order

This section covers a typical attack scenario involving a phishing attack and how to respond to the incident with Microsoft Sentinel and Microsoft Defender XDR.

[![Diagram of a common attack scenario and defenses provided by Microsoft security products.](media/common-attack-defense.svg)](media/common-attack-defense.svg#lightbox)

The diagram shows the Microsoft security products that detect each attack step and how attack signals and SIEM data flow to Microsoft Defender XDR and Microsoft Sentinel.

Here's a summary of the attack.

| Attack step | Detection service and signal source | Defenses in place |
| --- | --- | --- |
| 1. Attacker sends phishing email | Microsoft Defender for Office 365 | Protects mailboxes with advanced anti-phishing features that can protect against malicious impersonation-based phishing attacks. |
| 2. User opens attachment | Microsoft Defender for Office 365 | The Microsoft Defender for Office 365 Safe Attachments feature opens attachments in an isolated environment for more threat scanning (detonation). |
| 3. Attachment installs malware | Microsoft Defender for Endpoint | Protects endpoints from malware with its next generation protection features, such as cloud-delivered protection and behavior-based/heuristic/real-time antivirus protection. |
| 4. Malware steals user credentials | Microsoft Entra ID and Microsoft Entra ID Protection | Protects identities by monitoring user behavior and activities, detecting lateral movement, and alerting on anomalous activity. |
| 5. Attacker moves laterally across Microsoft 365 apps and data | Microsoft Defender for Cloud Apps | Can detect anomalous activity of users accessing cloud apps. |
| 6. Attacker downloads sensitive files from a SharePoint folder | Microsoft Defender for Cloud Apps | Can detect and respond to mass download events of files from SharePoint. |

If you onboarded your Microsoft Sentinel workspace to the Defender portal, SIEM data is available with Microsoft Sentinel directly in the Microsoft Defender portal.

## Incident response using Microsoft Sentinel and Microsoft Defender XDR

After observing a common attack, use Microsoft Sentinel and Microsoft Defender XDR for incident response.

Select the relevant tab for your workspace depending on whether you onboarded it to the Defender portal.

# [Defender portal](#tab/defender-portal)
After onboarding Microsoft Sentinel to the Defender portal, complete all incident response steps directly in the Microsoft Defender portal just as you do for other Microsoft Defender XDR incidents. Supported steps include everything from triage to investigation and resolution.

Use the Microsoft Sentinel area in the Microsoft Defender portal for features that aren't available with the Defender portal alone.

For more information, see [Respond to an incident using Microsoft Sentinel and Microsoft Defender XDR](respond-incident-defender).

# [Azure portal](#tab/azure-portal)
Use the following high-level process to respond to an incident with Microsoft Sentinel in the Azure portal together with Microsoft Defender XDR:

1. Triage the incident in the Microsoft Sentinel portal.
2. Move to the Microsoft Defender portal to start your investigation.
3. If needed, continue the investigation in the Microsoft Sentinel portal.
4. Resolve the incident in the Microsoft Sentinel portal.

The following diagram shows the process, starting with discovery and triage in Microsoft Sentinel.

[![Diagram of performing incident investigation using Microsoft Sentinel and Microsoft Defender XDR.](media/investigation-flow.svg)](media/investigation-flow.svg#lightbox)

For more information, see [Respond to an incident using Microsoft Sentinel and Microsoft Defender XDR](respond-incident-azure).

---

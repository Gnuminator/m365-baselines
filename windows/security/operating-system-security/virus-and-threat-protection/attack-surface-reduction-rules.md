---
source: https://learn.microsoft.com/windows/security/operating-system-security/virus-and-threat-protection/attack-surface-reduction-rules
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9Y4I6IAjJ0dD6knQYTFzkGiSHMw="
last_modified: Sat, 05 Dec 2026 16:59:16 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/virus-and-threat-protection/attack-surface-reduction-rules
sha256: 4ea4cb9375e656ab1aab903e89e7b0f749e24d609f1a74c7d962dd26f4d76a8c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Attack surface reduction rules

## Attack surface reduction rules at a glance

Attack surface reduction rules help prevent actions and applications or scripts that bad actors often use to compromise devices and networks. By controlling when and how executables and scripts can run, you reduce the attack surface and the overall vulnerability of your organization. Administrators can configure specific attack surface reduction rules to help block certain behaviors, such as:

- Launching executable files and scripts that attempt to download or run files
- Running obfuscated or otherwise suspicious scripts
- Performing behaviors that apps don't usually initiate during normal day-to-day work

For example, an attacker might try to run an unsigned script from a USB drive or have a macro in an Office document make calls directly to the Win32 API. Attack surface reduction rules can constrain these kinds of risky behaviors and improve the defensive posture of the device. For comprehensive protection, follow steps for enabling hardware-based isolation.

### Learn more

- [Attack surface reduction](/en-us/defender-endpoint/overview-attack-surface-reduction)
- [ASR rules overview and requirements](/en-us/defender-endpoint/attack-surface-reduction-rules-overview)
- [ASR rules deployment guide](/en-us/defender-endpoint/attack-surface-reduction-rules-deployment)
- [ASR rules reference](/en-us/defender-endpoint/attack-surface-reduction-rules-reference)

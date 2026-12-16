---
source: https://learn.microsoft.com/security/privileged-access-workstations/overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "F8sX55m94boew08uvGy3n8b1EaA="
last_modified: Fri, 04 Dec 2026 08:55:50 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/privileged-access-workstations/overview
sha256: abae1ef288f63868cb0229c9ae24858fe9d8aee8c4f1af9c570015f383b9e912
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Securing privileged access overview - Privileged access

Organizations should make securing privileged access the top security priority because of the significant potential business impact, and high likelihood, of attackers compromising this level of access.

Privileged access includes IT administrators with control of large portions of the enterprise estate and other users with access to business-critical assets.

Attackers frequently exploit weaknesses in privileged access security during [human-operated ransomware attacks](https://www.microsoft.com/security/blog/2020/03/05/human-operated-ransomware-attacks-a-preventable-disaster/) and targeted data theft. Privileged access accounts and workstations are so attractive to attackers because these targets allow them to rapidly gain broad access to the business assets in the enterprise, often resulting in rapid and significant business impact.

The following diagram summarizes the recommended privileged access strategy to create an isolated virtual zone that these sensitive accounts can operate in with low risk.

![An end to end approach is required for meaningful security](media/overview/end-to-end-approach.png)

Securing privileged access effectively seals off unauthorized pathways completely and leaves a select few authorized access pathways that are protected and closely monitored. This diagram is discussed in more detail in the article, [Privileged Access Strategy](privileged-access-strategy).

Building this strategy requires a holistic approach combining multiple technologies to protect and monitor those authorized escalation paths using Zero Trust principles including explicit validation, least privilege, and assume breach. This strategy requires multiple complementary initiatives that establish a holistic technology approach, clear processes, and rigorous operational execution to build and sustain assurances over time.

Connect this privileged-access guidance to the current Microsoft Security Adoption Framework (SAF): [establish an Access and Identities discipline](../zero-trust/security-adoption-discipline-identity-access), [build a privileged-access architecture strategy](../zero-trust/security-adoption-discipline-identity-access-privileged-strategy), and [review the current privileged-access architecture model](../zero-trust/security-adoption-discipline-identity-access-privileged-model).

## Get started and measure progress

| Image | Description | Image | Description |
| --- | --- | --- | --- |
| ![Rapid Modernization Plan](media/overview/ramp.png) | [Rapid Modernization Plan (RaMP)](security-rapid-modernization-plan) - Plan and implement the most impactful quick wins | ![Best practices checklist](media/overview/checklist.png) | [Best practices](/en-us/security/compass/critical-impact-accounts) [Videos and Slides](/en-us/security/compass/administration-videos-and-decks) |

## Industry references

Securing privileged access is also addressed by these industry standards and best practices.

| [UK National Cyber Security Center (NCSC)](https://www.ncsc.gov.uk/collection/secure-system-administration) | [Australian Cyber Security Center (ACSC)](https://www.cyber.gov.au/acsc/view-all-content/publications/secure-administration) | [MITRE ATT&CK](https://attack.mitre.org/mitigations/M1026/) |
| --- | --- | --- |

---
source: https://learn.microsoft.com/defender-xdr/integrate-microsoft-365-defender-secops-plan
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "BOadQHX5XZPWKqsr+n7DbJUfcMk="
last_modified: Sat, 05 Dec 2026 09:23:52 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/integrate-microsoft-365-defender-secops-plan
sha256: 389e552d930753db8c997cfc1f483282022f384cd4c062c0087f0b1ea5a06f56
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 1. Plan for Microsoft Defender XDR operations readiness - Microsoft Defender XDR

**Applies to:**

- Microsoft Defender XDR

Whatever the current maturity of your security operations, it's important for you to align with your Security Operations Center (SOC). While there's no single model that fits every organization, there are certain aspects that are more common than others.

The following sections describe the core functions of the SOC.

## Provide situational awareness of modern threats

A SOC team prepares for and hunts new and incoming threats so that they can work with the organization to establish countermeasures and responses. Your SOC team should have personnel that are highly trained in modern attack methods and techniques and understand threat actors. Shared threat intelligence and frameworks like the [Cyber Kill Chain](https://www.microsoft.com/security/blog/2016/11/28/disrupting-the-kill-chain/) or [MITRE ATT&CK framework](https://attack.mitre.org/) can empower your staff of threat analysts and threat hunters.

## Provide first, second, and potentially third level responses to cyber incidents and events

The SOC is the frontline of defense to security events and incidents. When an event, threat, attack, policy violation, or audit finding triggers an alert or call to action, the SOC team makes an assessment to triage and contain it or escalate it for investigation. Therefore, the SOC first line responders must have broad technical knowledge of security events and indicators.

## Centralize monitoring and logging of your organization's security sources

Usually, the SOC team's core function is to make sure all security devices are working correctly and being monitored. These devices include firewalls, intrusion prevention systems, data loss prevention systems, vulnerability management systems, and identity systems. The SOC teams work with broader network operations teams, such as identity, DevOps, cloud, application, data science, and other business teams. Together, they make sure that security information analysis is centralized and secured. The SOC team also maintains logs in usable and readable formats. This work can include parsing and normalizing different data formats.

## Establish Red, Blue, and Purple team operational readiness

Every SOC team should test its preparedness in responding to a cyber incident. Testing can be done via training exercises, such as table-tops and practice runs with various individuals in IT, security, and at the business level. Individual training exercise teams are created based on representative roles. Each team plays a specific role: a defender (Blue Team), an attacker (Red Team), or an observer (Purple Team). The Purple Team seeks to improve the methods of both the Blue and Red teams by reviewing strengths and weaknesses uncovered during the exercise.

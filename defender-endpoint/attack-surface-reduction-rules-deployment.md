---
source: https://learn.microsoft.com/defender-endpoint/attack-surface-reduction-rules-deployment
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "bsCRSxHpYjwKcT6MiS1ymeBxLrI="
last_modified: Mon, 14 Dec 2026 09:21:48 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-deployment
sha256: 888ef6df28c6a5f963bacb409970cad1147dad4beeba32e73e1548f65ddfc05d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# ASR rules deployment guide - Microsoft Defender for Endpoint

Attack surface reduction (ASR) rules target risky software behavior on Windows devices that attackers commonly exploit through malware (for example, launching scripts that download files, running obfuscated scripts, and injecting code into other processes). For an introduction to ASR rules and their requirements, see [Attack surface reduction (ASR) rules overview](attack-surface-reduction-rules-overview).

This guide helps you plan, test, implement, and manage your ASR rules deployment to effectively stop advanced threats like human-operated ransomware.

Important

This guide provides images and examples to help you decide how to configure ASR rules. These images and examples might not reflect the best configuration options for your environment.

[![Diagram of the ASR rules deployment phases: plan, test, enable, and maintain.](media/asr-rules-deployment-phases.png)](media/asr-rules-deployment-phases.png#lightbox)

## Important predeployment caveat

Typically, you can enable the [standard protection rules](attack-surface-reduction-rules-overview#asr-rules) in **Block** or **Warn** mode without testing. You should test other ASR rules in **Audit** mode before you switch them to **Block** or **Warn** mode.

## Before you begin

Before you start the deployment process, review the following documentation:

- [Overview of attack surface reduction](attack-surface-reduction-overview)
- [Attack surface reduction (ASR) rules reference](attack-surface-reduction-rules-reference)

## Deployment steps

Use the following articles to plan, test, implement, and manage your ASR rules deployment:

1. [Plan ASR rules deployment](attack-surface-reduction-rules-deployment-plan): Determine infrastructure requirements, select business units and champions, and define team roles.
2. [Test ASR rules](attack-surface-reduction-rules-deployment-test): Configure rules in **Audit** mode, review reports, and add exclusions.
3. [Enable ASR rules](attack-surface-reduction-rules-deployment-implement): Transition rules from **Audit** to **Block** mode, and expand to other deployment rings.
4. [Manage and monitor ASR rules](attack-surface-reduction-rules-deployment-operationalize): Monitor ongoing activity, manage false positives, and use advanced hunting.

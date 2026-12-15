---
source: https://learn.microsoft.com/defender-endpoint/client-behavioral-blocking
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "WumaTz/U914tZPWFoUo1+Q2cGK4="
last_modified: Sat, 05 Dec 2026 09:21:41 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/client-behavioral-blocking
sha256: 30759a0470d16c9c34132182466b0ff97eddf6921878b73921d1806a54b3c8dc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Client behavioral blocking - Microsoft Defender for Endpoint

**Platform**

- Windows

## Overview

Client behavioral blocking is a component of [behavioral blocking and containment capabilities](behavioral-blocking-containment) in Defender for Endpoint. As suspicious behaviors are detected on devices (also referred to as clients or endpoints), artifacts (such as files or applications) are blocked, checked, and remediated automatically.

[![Cloud and client protection](media/pre-execution-and-post-execution-detection-engines.png)](media/pre-execution-and-post-execution-detection-engines.png#lightbox)

Antivirus protection works best when paired with cloud protection.

## How client behavioral blocking works

[Microsoft Defender Antivirus](microsoft-defender-antivirus-windows) can detect suspicious behavior, malicious code, fileless and in-memory attacks, and more on a device. When suspicious behaviors are detected, Microsoft Defender Antivirus monitors and sends those suspicious behaviors and their process trees to the cloud protection service. Machine learning differentiates between malicious applications and good behaviors within milliseconds, and classifies each artifact. In almost real time, as soon as an artifact is found to be malicious, it's blocked on the device.

Whenever a suspicious behavior is detected, an [alert](alerts-queue) is generated and is visible while the attack was detected and stopped; alerts, such as an "initial access alert," are triggered and appear in the [Microsoft Defender portal](/en-us/defender-xdr/microsoft-365-defender).

Client behavioral blocking is effective because it not only helps prevent an attack from starting, it can help stop an attack that has begun executing. And, with [feedback-loop blocking](feedback-loop-blocking) (another capability of behavioral blocking and containment), attacks are prevented on other devices in your organization.

## Behavior-based detections

Behavior-based detections are named according to the [MITRE ATT&CK Matrix for Enterprise](https://attack.mitre.org/matrices/enterprise). The naming convention helps identify the attack stage where the malicious behavior was observed:

| Tactic | Detection threat name |
| --- | --- |
| Initial Access | `Behavior:Win32/InitialAccess.*!ml` |
| Execution | `Behavior:Win32/Execution.*!ml` |
| Persistence | `Behavior:Win32/Persistence.*!ml` |
| Privilege Escalation | `Behavior:Win32/PrivilegeEscalation.*!ml` |
| Defense Evasion | `Behavior:Win32/DefenseEvasion.*!ml` |
| Credential Access | `Behavior:Win32/CredentialAccess.*!ml` |
| Discovery | `Behavior:Win32/Discovery.*!ml` |
| Lateral Movement | `Behavior:Win32/LateralMovement.*!ml` |
| Collection | `Behavior:Win32/Collection.*!ml` |
| Command and Control | `Behavior:Win32/CommandAndControl.*!ml` |
| Exfiltration | `Behavior:Win32/Exfiltration.*!ml` |
| Impact | `Behavior:Win32/Impact.*!ml` |
| Uncategorized | `Behavior:Win32/Generic.*!ml` |

Tip

To learn more about specific threats, see **[recent global threat activity](https://www.microsoft.com/wdsi/threats)**.

## Configuring client behavioral blocking

If your organization is using Defender for Endpoint, client behavioral blocking is enabled by default. However, to benefit from all Defender for Endpoint capabilities, including [behavioral blocking and containment](behavioral-blocking-containment), make sure the following features and capabilities of Defender for Endpoint are enabled and configured:

- [Defender for Endpoint baselines](configure-machines-security-baseline)
- [Devices onboarded to Defender for Endpoint](onboard-configure)
- [EDR in block mode](edr-in-block-mode)
- [Attack surface reduction](attack-surface-reduction-rules-overview)
- [Next-generation protection](configure-microsoft-defender-antivirus-features) (antivirus, antimalware, and other threat protection capabilities)

Tip

If you're looking for Antivirus related information for other platforms, see:

- [Set preferences for Microsoft Defender for Endpoint on macOS](mac-preferences)
- [Microsoft Defender for Endpoint on Mac](microsoft-defender-endpoint-mac)
- [macOS Antivirus policy settings for Microsoft Defender Antivirus for Intune](/en-us/intune/intune-service/protect/antivirus-microsoft-defender-settings-macos)
- [Set preferences for Microsoft Defender for Endpoint on Linux](linux-preferences)
- [Microsoft Defender for Endpoint on Linux](microsoft-defender-endpoint-linux)
- [Configure Defender for Endpoint on Android features](android-configure)
- [Configure Microsoft Defender for Endpoint on iOS features](ios-configure-features)

---
source: https://learn.microsoft.com/defender-endpoint/feedback-loop-blocking
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "mbSC6CtoPyszyMJRQ/epkLJ9i3k="
last_modified: Mon, 14 Dec 2026 09:45:52 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/feedback-loop-blocking
sha256: a9144cd8ce6ab3358848a75181104ae3cd6457a38df79f4b779ee60c6164a88e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Feedback-loop blocking - Microsoft Defender for Endpoint

## Overview

Feedback-loop blocking, also referred to as rapid protection, is a component of [behavioral blocking and containment capabilities](behavioral-blocking-containment) in [Microsoft Defender for Endpoint](microsoft-defender-endpoint). With feedback-loop blocking, devices across your organization are better protected from attacks.

## Prerequisites

### Supported operating systems

- Windows

## How feedback-loop blocking works

When a suspicious behavior or file is detected, such as by [Microsoft Defender Antivirus in Windows](microsoft-defender-antivirus-windows), information about that artifact is sent to multiple classifiers. The rapid protection loop engine inspects and correlates the information with other signals to arrive at a decision as to whether to block a file. Checking and classifying artifacts happens quickly. It results in rapid blocking of confirmed malware, and drives protection across the entire ecosystem.

With rapid protection in place, an attack can be stopped on a device, other devices in the organization, and devices in other organizations, as an attack attempts to broaden its foothold.

## Configuring feedback-loop blocking

If your organization is using Defender for Endpoint, feedback-loop blocking is enabled by default. However, rapid protection occurs through a combination of Defender for Endpoint capabilities, machine learning protection features, and signal-sharing across Microsoft security services. Make sure the following features and capabilities of Defender for Endpoint are enabled and configured:

- [Microsoft Defender for Endpoint baselines](configure-machines-security-baseline)
- [Devices onboarded to Microsoft Defender for Endpoint](onboard-configure)
- [EDR in block mode](edr-in-block-mode)
- [Attack surface reduction](attack-surface-reduction-rules-overview)
- [Next-generation protection](configure-microsoft-defender-antivirus-features) (antivirus)

Tip

If you're looking for Antivirus related information for other platforms, see:

- [Set preferences for Microsoft Defender for Endpoint on macOS](mac-preferences)
- [Microsoft Defender for Endpoint on Mac](microsoft-defender-endpoint-mac)
- [macOS Antivirus policy settings for Microsoft Defender Antivirus for Intune](/en-us/intune/intune-service/protect/antivirus-microsoft-defender-settings-macos)
- [Set preferences for Microsoft Defender for Endpoint on Linux](linux-preferences)
- [Microsoft Defender for Endpoint on Linux](microsoft-defender-endpoint-linux)
- [Configure Defender for Endpoint on Android features](android-configure)
- [Configure Microsoft Defender for Endpoint on iOS features](ios-configure-features)

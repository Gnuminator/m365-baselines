---
source: https://learn.microsoft.com/windows-365/link/deployment-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aeF/mnGFuW/2h8yLkxl1gB1No/A="
last_modified: Sat, 05 Dec 2026 08:16:32 GMT
learn_updated_at: 2026-10-28T11:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/deployment-overview
sha256: acfea75ff9f8f299986bed23a12b66f5aad13231aef693f1157340cf4a62ac76
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of deploying Windows 365 Link devices

Before users can use their Windows 365 Link to connect to their Cloud PC provided by their organization, admins must set up the organization's Microsoft Entra ID and Intune environments to join and enroll the device.

To set up your organization's environment to deploy and manage Windows 365 Link devices, admins must complete the following steps:

1. [Meet all requirements](requirements).
2. [Configure Microsoft Entra Device settings to let users join Windows 365 Link devices to Microsoft Entra](join-microsoft-entra).
3. [Configure Microsoft Entra Mobility settings to automatically enroll Windows 365 Link devices in Intune](intune-automatic-enrollment).
4. [Create an Intune filter for Windows 365 Link devices](create-intune-filter) (optional).
5. [Configure enrollment restrictions to let Windows 365 Link devices enroll](enrollment-restrictions).
6. [Validate Conditional Access policies](conditional-access-policies).

After preparing your environment for Windows 365 Link devices, you can start [onboarding](onboarding) them.

Here are several configurations we recommend applying to your Windows 365 Link devices:

- [Configure Auto Detect Local Time Zone policy](/en-us/windows-365/link/auto-detect-time-zone) (strongly recommended).
- [Configure FIDO2 Security Key as a Sign in Method](/en-us/windows-365/link/sign-in-methods#fido2-security-key) (strongly recommended).
- [Modify Screen Timeout](/en-us/windows-365/link/change-screen-time-out) (optional).

For more information about managing devices in Microsoft Intune, see the [Microsoft Intune documentation](/en-us/mem/intune/fundamentals/what-is-intune).

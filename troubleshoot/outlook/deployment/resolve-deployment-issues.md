---
source: https://learn.microsoft.com/troubleshoot/outlook/deployment/resolve-deployment-issues
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "ChXIcUqcYlm+eGnj+3fPu7K3h9w="
last_modified: Sat, 05 Dec 2026 23:44:23 GMT
learn_updated_at: 2025-09-11T02:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/troubleshoot/outlook/deployment/resolve-deployment-issues
sha256: 10cc623a4486a72286c22f20603fcf384859a96074fb537dd838d1c5c5c8943c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Resolve Deployment Issues in the New Outlook for Windows - Outlook

As organizations transition to the new Outlook, which offers a more agile and consistent experience in Windows, admins and users might encounter issues ranging from toggle visibility in classic Outlook to installation hurdles. This article provides solutions to address these challenges, ensuring a smooth integration of the new Outlook into your work environment, whether it's through direct installation, by using various deployment options, or by managing policy settings.

## Toggle in classic Outlook doesn't work

When the toggle in classic Outlook is visible but unresponsive, the reason is likely installation issues that are related to security settings. To resolve this issue, see [Resolve installation issues in the new Outlook](../installation/resolve-installation-issues) for detailed information to address security-related installation problems.

## Toggle doesn't display in classic Outlook

One or more of the following reasons might cause the missing toggle in classic Outlook:

- Unsupported Windows version

    - Must be Windows 10, Build 1809 (17763) or higher.
- Unsupported channel

    - Current Channel, Monthly Enterprise Channel, and Semi-Annual Enterprise Channel (preview) are supported.
- Unsupported version

    - Nonsubscription versions of Outlook such as Outlook 2021, Outlook 2019, etc. aren't supported.
- Unsupported accounts in classic Outlook profile

    - POP or on-premises Exchange account: These account types could be in the classic Outlook profile.
    - Check account compatibility: If the new Outlook launches successfully on a system for another user, have the user who can't access the toggle sign-in on that system to see if the toggle appears.
    - Contact support: When reaching out to Microsoft Support, include the `.etl` files from **%Temp%\Outlook Logging** (accessible via **Start** &gt; **Run** &gt; **%Temp%\Outlook Logging**). These files help us determine why the toggle doesn't show.

### Sovereign networks

For Windows computers that are or were part of a sovereign network, the option of switching to the new Outlook isn't available. This restriction is due to the specific network configurations and security protocols inherent to sovereign networks.

### Registry settings for the toggle

The `HideNewOutlookToggle` registry key controls the visibility of the new Outlook toggle in classic Outlook. This key is located under [`HKEY_CURRENT_USER\Software\Microsoft\Office\16.0\Outlook\Options\General`]. If `HideNewOutlookToggle` is set to **1**, the toggle remains hidden in classic Outlook. Changing this value to **0** and restarting classic Outlook makes the toggle visible.

### Cloud policy

In case a policy is set to disable the toggle in the new Outlook:

1. Check the Global setting in the [Microsoft 365 Apps admin center](https://config.office.com/).
2. Search for the **Hide the "Try the new Outlook" toggle in Outlook** policy. If this policy is enabled, disable it to allow the toggle to appear.

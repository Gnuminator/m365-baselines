---
source: https://learn.microsoft.com/windows-365/enterprise/hp-anyware-set-up
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vhcsb4jRbU/xbzTTUxRHIoyj/hg="
last_modified: Sat, 05 Dec 2026 08:16:09 GMT
learn_updated_at: 2026-04-09T20:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/hp-anyware-set-up
sha256: 2a59b9f61b029c9aa1bcc8d651ed30a0e1f795953c9a52ecef0b6e72aeec44fb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up HP Anyware for Windows 365 Enterprise

HP Anyware for Windows 365 is a cloud-based service that lets you deliver Windows 365 Enterprise desktops on HP Anyware’s management and PCoIP protocol. HP Anyware's infrastructure and protocol excel in low bandwidth environments and intensive workloads.

HP Anyware for Windows 365 is available in selected regions. To sign up for a guided onboarding experience of HP Anyware for Windows 365 or sign up for updates, see https://reinvent.hp.com/Anyware-for-windows365.

## Set up overview

To set up HP Anyware for Windows 365 Enterprise, follow these steps. The first two steps are explained here at learn.microsoft.com. The remaining steps are explained on the HP Anyware web site.

1. [Fulfill requirements](hp-anyware-requirements).
2. Turn on the Windows 365 HP Anyware connector in Intune.
3. [Connect Microsoft Entra ID to HP Anyware](https://anyware.hp.com/web-help/hp_anyware_windows_365/current/configuration/connect-microsoft-entra-id-to-hp-anyware-for-windows-365-portal/).
4. [Assign HP Anyware licenses to users and provision Cloud PCs](https://anyware.hp.com/web-help/hp_anyware_windows_365/current/configuration/assign-anyware-licenses-to-entra-id-users/).

### Turn on the Windows 365 HP Anyware connector in Intune

To turn on the HP Anyware connector, follow these steps:

1. As a Intune Administrator, sign in to [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Tenant administration** &gt; **Windows 365 partner connectors**.
2. Select **Windows 365 partner connectors** &gt; **Add**.
3. Under **Add connector**, select **HP Anyware** in the drop-down list.
4. Next to **Allow people to use HP Anyware to connect to their Cloud PCs**, set the toggle to **On** &gt; **Add**.

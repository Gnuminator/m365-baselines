---
source: https://learn.microsoft.com/defender-for-identity/ops-guide/ops-guide-quarterly
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9w7ZoN/9qmKFBbEtEflApuYyJVo="
last_modified: Sat, 05 Dec 2026 09:22:45 GMT
learn_updated_at: 2026-08-19T17:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/ops-guide/ops-guide-quarterly
sha256: bcc8c2d2085e97f234430421dbd347bc045cd8fbed9160f7562d51ffbd4000a2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Quarterly or Ad-hoc Operational Guide - Microsoft Defender for Identity

This article reviews the Microsoft Defender for Identity activities we recommend for your team on a quarterly or ad-hoc basis, depending on your organization's needs and processes.

Perform ad hoc activities as issues arise in your organization, or as part of a quarterly operational review.

## Review Microsoft service health

Check the current status of Microsoft services to identify any known issues that might affect your environment.

**Where**: Check the following locations:

- In the Microsoft 365 admin center, select **Health &gt; Service health**
- [Microsoft 365 Service health status](https://status.office365.com/)
- X: https://twitter.com/MSFT365status

**Persona**: Security and compliance administrators

If you're experiencing issues with a cloud service, we recommend checking service health updates to determine whether it's a known issue, with a resolution in progress, before you call support or spend time troubleshooting.

For more information, see [Review Defender for Identity health issues](ops-guide-daily#review-defender-for-identity-health-issues).

## Review server setup process to include sensors

**Where**: Your organization's internal process documentation

**Persona**: Security administrators

We recommend that you periodically verify your organization's server setup process to make sure that it includes installing the Defender for Identity sensor. This ensures that all new domain controllers, AD CS, and AD FS servers are protected right away.

For more information, see [Deploy Microsoft Defender for Identity with Microsoft Defender](../deploy/deploy-defender-identity).

## Check domain configuration via PowerShell

**Where**: PowerShell on your Defender for Identity sensor machines

**Persona**: Security administrators

We recommend that you periodically run the **Test-MDIConfiguration** PowerShell command. It checks whether your domain controller audit policy settings are correct. Wrong settings can cause gaps in the Event Log and reduce Defender for Identity coverage.

For more information, see:

- [Configure audit policies for Windows event logs](../deploy/configure-windows-event-collection)
- [Test-MDIConfiguration](/en-us/powershell/module/defenderforidentity/test-mdiconfiguration) PowerShell documentation

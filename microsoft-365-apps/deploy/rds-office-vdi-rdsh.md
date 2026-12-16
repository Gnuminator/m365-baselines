---
source: https://learn.microsoft.com/microsoft-365-apps/deploy/rds-office-vdi-rdsh
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "YxfixWcvg82fxNlkRTEcCj961TA="
last_modified: Sat, 05 Dec 2026 21:18:43 GMT
learn_updated_at: 2025-12-09T09:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/deploy/rds-office-vdi-rdsh
sha256: d47f1a305f580fa36ffd87aeb6245c6d9dbb5adf9471c21843d6587606249794
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Office 2016 in RDSH and VDI deployments - Microsoft 365 Apps

Use the following information to plan how best to integrate Office 2016 into your Remote Desktop (RDSH) and VDI deployments.

## Outlook 2016

In pooled VDI and RDSH deployments, using search within Outlook has limitations. Search indexing depends on the machine ID, which is different for different VMs. It's possible that every time a user logs into a pooled VDI infrastructure, they're directed to a new VM. That would mean, if we enable local search, the indexer will run every time the machine ID changes (when the user is on a different VM). Depending on the size of the .OST file, the indexer could take a long time to complete and use up resources needed for other apps. Search wouldn't only be slow but might not produce results. Using an Online Mode account profile would work around this, but overall performance would suffer due to the lack of a local cache.

[Learn more about the difference between cached and online mode](/en-us/microsoft-365-apps/outlook/configuration/cached-exchange-mode)

Outlook 2016 has a solution to tackle this in cached mode by providing a new service search experience for mailboxes hosted on Exchange 2016 (or hosted in Office 365). This uses service search results against the local cache (OST). Outlook might fall back to using the local search indexer in some scenarios, but most searches would use this new service search feature. The recommendation for pooled VDI and RDSH deployments would be to use Outlook 2016 in cache mode with network connectivity to allow service search.

[Learn how to configure cached exchange mode in Outlook 2016](/en-us/microsoft-365-apps/outlook/configuration/cached-exchange-mode)

## OneDrive

The OneDrive Desktop App isn’t supported for client sessions that are hosted on Windows 2008 Terminal Services or Windows 2012 Remote Desktop Services (RDS) in non-persistent environments. Persistent Virtual Desktop Infrastructure (VDI) environments are supported. For more information, see [Use the sync app on virtual desktops](/en-us/sharepoint/sync-vdi-support).

## Skype for Business

Skype for Business isn't supported for RDSH deployments. For VDI deployments, check out the documentation on [planning for Skype for Business in VDI environments](/en-us/skypeforbusiness/plan-your-deployment/clients-and-devices/vdi-environments).

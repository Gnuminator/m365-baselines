---
source: https://learn.microsoft.com/entra/identity/hybrid/get-started
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QXSFz+D6KUIqwuCRZx8G46asoII="
last_modified: Tue, 08 Dec 2026 19:53:03 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/get-started
sha256: 48e4fa581dfec3725acd1dd15ff55d73c051e1ed12de085e93f66cf3be91894a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Get started integrating with Microsoft Entra ID - Microsoft Entra ID

Use this guide to integrate on-premises Active Directory with Microsoft Entra ID. It explains how to choose between Microsoft Entra Cloud Sync and Microsoft Entra Connect Sync and configure synchronization for users, groups, and devices.

First, use [Choose the right sync tool](common-scenarios) to select a synchronization tool. Then follow the section for that tool.

## Cloud Sync

Use these tasks to deploy Cloud Sync and integrate Active Directory with Microsoft Entra ID.

| Task | Description |
| --- | --- |
| [Choose the right sync tool](common-scenarios) | Use the wizard to determine whether Cloud Sync or Connect Sync is right for you. |
| [Review Cloud Sync prerequisites](cloud-sync/how-to-prerequisites) | Review the prerequisites before you begin. |
| [Download and install the provisioning agent](cloud-sync/how-to-install) | Download and install the Microsoft Entra provisioning agent. |
| [Configure Cloud Sync](cloud-sync/how-to-configure) | Configure synchronization for your organization. |
| [Configure device sync](cloud-sync/device-sync) | Synchronize Active Directory computer objects to Microsoft Entra ID for Microsoft Entra hybrid join. |
| [Verify that users synchronize](cloud-sync/tutorial-single-forest#verify-users-are-created-and-synchronization-is-occurring) | Confirm that synchronization is working. |

## Microsoft Entra Connect

Use these tasks if you're deploying Microsoft Entra Connect to integrate with Active Directory.

| Task | Description |
| --- | --- |
| [Choose the right sync tool](common-scenarios) | Use the wizard to determine whether Cloud Sync or Connect Sync is right for you. |
| [Review the Microsoft Entra Connect prerequisites](connect/how-to-connect-install-prerequisites) | Review the necessary prerequisites before getting started. |
| [Review and choose an installation type](connect/how-to-connect-install-select-installation) | Determine whether you'll use express or custom installation. |
| [Download Microsoft Entra Connect](https://www.microsoft.com/download/details.aspx?id=47594) | Download Microsoft Entra Connect. |
| [Install and configure Microsoft Entra Connect express settings](connect/how-to-connect-install-express) | If you're using express settings, install and configure Microsoft Entra Connect with express settings. |
| [Install and configure Microsoft Entra Connect custom settings](connect/how-to-connect-install-custom) | If you're using custom settings, install and configure Microsoft Entra Connect with express settings. |
| [Perform post installation tasks](connect/how-to-connect-post-installation) | Perform the post installation tasks. |
| [Verify users are synchronizing](cloud-sync/tutorial-single-forest#verify-users-are-created-and-synchronization-is-occurring) | Make sure it's working. |

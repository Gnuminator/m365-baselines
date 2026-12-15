---
source: https://learn.microsoft.com/entra/identity/hybrid/sso
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "6L/AJ3K+TBx5ArJ4kvTvNC3rn8E="
last_modified: Sat, 05 Dec 2026 09:54:24 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/sso
sha256: 4d050f88e39a72a392240c0a99866609fd2fbc8c172052681b4d9cd1052361c1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Get started with single sign-on - Microsoft Entra ID

Setting up single sign-on, depends on which synchronization tool you're using and what your business goals are. Use the following tables to determine which features meet your target objectives.

## Cloud sync

After installing the Microsoft Entra Connect provisioning agent, you need to configure single sign-on for cloud sync. The following table provides a list of steps required for using single sign-on.

| Task | Description |
| --- | --- |
| Download and extract Microsoft Entra Connect files | Download and extract the Microsoft Entra Connect files to use the PowerShell modules. |
| Import the Seamless single sign-on PowerShell module | Import the PowerShell modules into a PowerShell session. |
| Get the list of Active Directory forests with Seamless single sign-on enabled. | Determine where single sign-on is enabled. |
| Enable Seamless single sign-on for each Active Directory forest | Enable single sign-on on your forests. |
| Enable the feature on your tenant | Enable single sign-on on your tenant. |

For more information, see [configuring single sign-on with cloud sync](cloud-sync/how-to-sso).

## Microsoft Entra Connect

Microsoft Entra seamless single sign-on (Seamless single sign-on) automatically signs in users when they're using their corporate desktops that are connected to your corporate network. The following table provides a list of steps required for using single sign-on.

| Task | Description |
| --- | --- |
| Check the prerequisites | Review the prerequisites and ensure you can enable single sign-on. |
| Enable the feature | Use the Microsoft Entra Connect wizard to enable single sign-on. |
| Roll out the feature | Gradually implement single sign-on. |
| Test single sign-on | Ensure single sign-on is working. |

For more information, see [configuring single sign-on with Microsoft Entra Connect](connect/how-to-connect-sso-quick-start) and [configuring single sign-on with cloud sync](cloud-sync/how-to-sso).

---
source: https://learn.microsoft.com/entra/identity/hybrid/sync-tools
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "f21i5dYadKJ3rwS/pAF7yhduaa4="
last_modified: Sat, 05 Dec 2026 09:54:24 GMT
learn_updated_at: 2026-10-06T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/sync-tools
sha256: 07a76d5b955d2610c42b4ed39991785f6fe1e0db1955b75b1f52918386d24974
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tools used for synchronization - Microsoft Entra ID

This article compares Microsoft Entra Cloud Sync, Connect Sync, Microsoft Identity Manager (MIM), and the ECMA host connector. Use the comparison to choose a tool for synchronizing identities or provisioning users to on-premises applications.

## List of tools

- **Cloud Sync and the provisioning agent** - Microsoft Entra Cloud Sync synchronizes users, groups, and contacts from Active Directory to Microsoft Entra ID. When device sync is enabled, it can also synchronize computer objects for Microsoft Entra hybrid join. Cloud Sync uses the lightweight provisioning agent and is configurable through the Microsoft Entra admin center. For more information, see [What is Microsoft Entra Cloud Sync?](cloud-sync/what-is-cloud-sync), [What is the provisioning agent?](cloud-sync/what-is-provisioning-agent), and [Configure device sync with Microsoft Entra Cloud Sync](cloud-sync/device-sync).
- **Connect Sync** - Microsoft Entra Connect is an on-premises application for synchronizing identities with Microsoft Entra ID. For more information, see [What is Microsoft Entra Connect?](connect/whatis-azure-ad-connect-v2).
- **Microsoft Identity Manager with the Graph connector** - Microsoft's on-premises identity and access management solution that provides advanced inter-directory provisioning to achieve hybrid identity environments for Active Directory, Microsoft Entra ID, and other directories. For more information, see [Microsoft Identity Manager](/en-us/microsoft-identity-manager/microsoft-identity-manager-2016). MIM is slowly being deprecated and should only be used in advanced scenarios. For more information, see [Deprecated Features and planning for the future](/en-us/microsoft-identity-manager/microsoft-identity-manager-2016-deprecated-features)
- **ECMA Host connector** - The ECMA host works with the provisioning agent to provision and synchronize users from the cloud into on-premises applications such as SQL and LDAP. For more information, see [Microsoft Entra on-premises application identity provisioning architecture](../app-provisioning/on-premises-application-provisioning-architecture) and [What is the provisioning agent?](cloud-sync/what-is-provisioning-agent)

## Selecting the right tool

These tools support different hybrid identity scenarios. Compare their capabilities in the [supported sync scenarios table](common-scenarios#supported-sync-scenarios), then use the [sync tool selection wizard](common-scenarios) to choose a tool.

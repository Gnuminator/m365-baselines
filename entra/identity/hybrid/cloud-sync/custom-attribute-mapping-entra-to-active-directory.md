---
source: https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/custom-attribute-mapping-entra-to-active-directory
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "d04UwEk+uptbRXRkxfa2Jnsw4JY="
last_modified: Sat, 05 Dec 2026 09:53:55 GMT
learn_updated_at: 2026-09-24T16:54:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/custom-attribute-mapping-entra-to-active-directory
sha256: 1f0e3e01ec47d32bfc5514695a81e4354e8d5eabbbfe062376da0218c8fdfa9f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra directory extensions for provisioning to AD - Microsoft Entra ID

You can use directory extensions to extend the schema of users and groups, and then use those attributes for scoping and attribute mapping. If you're looking for directory extensions when provisioning from Active Directory to Microsoft Entra ID, see [Cloud sync directory extensions and custom attribute mapping](custom-attribute-mapping).

Important

Directory extensions for Microsoft Entra Cloud Sync are supported only for applications with the identifier URI `api://<tenantId>/CloudSyncCustomExtensionsApp` and the [Tenant Schema Extension App](../connect/how-to-connect-sync-feature-directory-extensions#configuration-changes-in-azure-ad-made-by-the-wizard) created by Microsoft Entra Connect.

For step-by-step examples of extending the schema and then using directory extension attributes with cloud sync provisioning to Active Directory, see [Use directory extensions when provisioning to Active Directory](tutorial-directory-extension-group-provisioning). That article covers both users and groups.

## Ways to create directory extensions

You can create directory extensions in Microsoft Entra ID in several different ways. The following table provides links and additional information.

| Method | Description | URL |
| --- | --- | --- |
| Microsoft Graph | Create extensions using Microsoft Graph | [Create extensionProperty](/en-us/graph/api/application-post-extensionproperty?view=graph-rest-1.0&amp;tabs=http&amp;preserve-view=true) |
| PowerShell | Create extensions using PowerShell | [New-MgApplicationExtensionProperty](/en-us/powershell/module/microsoft.graph.applications/new-mgapplicationextensionproperty) |
| Microsoft Entra Connect | Create extensions using Microsoft Entra Connect | [Create an extension attribute using Microsoft Entra Connect](../../app-provisioning/user-provisioning-sync-attributes-for-mapping#create-an-extension-attribute-using-azure-ad-connect) |

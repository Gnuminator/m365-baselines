---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/azure-devops-work-items-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "+wMqSR+6fsVnOheAIlFD4RbfmuQ="
last_modified: Sat, 05 Dec 2026 08:29:13 GMT
learn_updated_at: 2026-12-04T15:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/azure-devops-work-items-troubleshooting
sha256: 570a1dc245c380ba7a374f41aad29d6b64dd163cece15f8fe0d4fe0dbb56121b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure DevOps Work Items connector troubleshooting - Microsoft 365 Copilot connectors

The Azure DevOps Work Items connector indexes work items - such as user stories, tasks, bugs, and features - from Azure DevOps Services into Microsoft 365 so users can search and retrieve work tracking data directly in Copilot and Microsoft Search. This article provides troubleshooting information for common issues you might encounter when you deploy or manage the connector.

## Azure DevOps Work Items connector troubleshooting

In Azure DevOps, open **Organization settings** &gt; **Users** and find the crawl account for your connection's authentication method:

- **Federated Credential**: **Graph Connector Federated Credential App**.
- **Microsoft Entra ID OAuth**: The Microsoft 365 admin user who signed in when the connection was created.

The following table lists common errors and recommended troubleshooting steps. For steps to check the account's access level and project membership, see [Validate the permissions](azure-devops-work-items-admin-setup#validate-the-permissions).

| Issue | Description | Troubleshooting steps |
| --- | --- | --- |
| Crawl account lacks required permissions | The application or user identified above doesn't have access to the Azure DevOps content. | - Confirm that the crawl account has **Basic** access. - In each project, open **Project settings** &gt; **Permissions**, select the group used during setup (such as **Project Administrators** or **Project Readers**), and check that the account is included under **Members**.- To add missing access, follow [Grant Azure DevOps access to the crawl account](azure-devops-work-items-admin-setup#grant-azure-devops-access-to-the-crawl-account). |
| Work items not appearing in Copilot or Search | Only work items accessible to the crawl account can be indexed. Missing permissions or restricted area paths prevents ingestion. | - Validate that the crawl account has *View work items in this node* permission for the relevant Area Paths. - Confirm the account can open the work items directly in Azure DevOps. - Recheck project and team membership. |
| OAuth authentication fails | OAuth-based delegated access requires the Microsoft Entra app to be configured correctly. | - Confirm that all required delegated permissions are granted: `vso.analytics`, `vso.graph`, `vso.identity`, `vso.project`, `vso.variablegroups_read`, `vso.work`.- Verify the redirect URI matches your cloud environment: - M365 Enterprise: `https://gcs.office.com/v1.0/admin/oauth/callback` - M365 Government: `https://gcsgcc.office.com/v1.0/admin/oauth/callback` - Make sure ID tokens are enabled under implicit/hybrid flows. - Confirm the client secret is valid and isn't expired. |
| Connector can't read items from certain projects | The connector crawls only the content the crawl account can access. If a project is missing, permissions are usually the cause. | - Make sure that the crawl account is added to each project. - If using minimal privileges, confirm that the account has at least **Project Readers** membership. - Review project-level permissions for mismatches or inherited restrictions. |
| Incremental crawl is slow or incomplete | Incremental crawl performance depends on Azure DevOps webhook configuration. | - Add the crawl account to **Project Administrators** to allow webhook creation. - Confirm that webhook creation is allowed in your Azure DevOps organization. - Validate that webhooks are firing by checking project-level service hooks. |
| Access denied errors during ingestion | Azure DevOps restricts access by permission type and area path. | - Confirm the crawl account can open the affected item in Azure DevOps. - Recheck Area Path permissions. - Validate that the correct identity is being mapped through Microsoft Entra ID. |
| Connector fails immediately after configuration | Misconfiguration of the Entra app or incorrect organization name can cause early failures. | - Make sure that only the **organization name** (not the full URL) is entered. - Validate the Application (client) ID and client secret. - Confirm the correct cloud redirect URI is set. |

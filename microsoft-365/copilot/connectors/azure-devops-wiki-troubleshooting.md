---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/azure-devops-wiki-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "85pkxS7W8gpxy8FR0plLrLmCtJw="
last_modified: Sat, 05 Dec 2026 08:29:12 GMT
learn_updated_at: 2026-12-04T15:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/azure-devops-wiki-troubleshooting
sha256: 2be864a2e338a162189d0de186f5a760f56bcba72844ebe2b6a0af26b5f1dde0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure DevOps Wiki connector troubleshooting - Microsoft 365 Copilot connectors

The Azure DevOps Wiki connector indexes project wikis and code wikis from Azure DevOps Services into Microsoft 365 so users can search and retrieve wiki content directly in Copilot and Microsoft Search. This article provides troubleshooting information for common issues you might encounter when you deploy or manage the connector.

To verify Azure DevOps configuration information to help troubleshoot errors, see [Set up the Azure DevOps service for connector ingestion](azure-devops-wiki-admin-setup).

## Azure DevOps Wiki connector troubleshooting

In Azure DevOps, open **Organization settings** &gt; **Users** and find the crawl account for your connection's authentication method:

- **Federated Credential**: **Graph Connector Federated Credential App**.
- **Microsoft Entra ID OAuth**: The Microsoft 365 admin user who signed in when the connection was created.

The following table lists common errors and recommended troubleshooting steps. For steps to check the account's access level and project membership, see [Validate the permissions](azure-devops-wiki-admin-setup#validate-the-permissions). The OAuth pop-up, API permission, and client secret checks below apply only to **Microsoft Entra ID OAuth**.

| Issue | Description | Troubleshooting steps |
| --- | --- | --- |
| Invalid credentials at connection settings | `Invalid credentials detected. Try signing in with a different account or check the permissions for your account` | For **Federated Credential**, confirm that **Graph Connector Federated Credential App** is available in your tenant and has Azure DevOps project access. For **Microsoft Entra ID OAuth**, confirm that the client ID and client secret match the configured app, and sign in with the Microsoft 365 admin account granted Azure DevOps access. See [Choose authentication type](azure-devops-wiki-deployment#choose-authentication-type). |
| Bad state in OAuth pop-up | `Bad state` message in OAuth pop-up window with URL stating `error=InvalidScope` | Wrong scopes provided to the registered app. Verify that all required API permissions are granted. |
| 400 Bad request in OAuth pop-up | `400 - Bad request` message in OAuth pop-up window | Incorrect App ID. Verify the Application (client) ID. |
| Bad request on API request | `BadRequest: Bad request on API request` message in OAuth pop-up window | Incorrect client secret. Regenerate and update the client secret. |
| Permission denied during crawl | `The account associated with the connector doesn't have permission to access the item.` | - Confirm that the crawl account has **Basic** access. - In each project, open **Project settings** &gt; **Permissions**, select the group used during setup (such as **Project Readers**), and check that the account is included under **Members**.- To add missing access, follow [Grant Azure DevOps access to the crawl account](azure-devops-wiki-admin-setup#grant-azure-devops-access-to-the-crawl-account). |
| Data source access denied during crawl | `You don't have permission to access this data source. You can contact the owner of this data source to request permission.` | Confirm that the crawl account has **Basic** access and membership in the projects to index, and that the Azure DevOps organization is connected to the same Microsoft Entra tenant as your Microsoft 365 organization. Follow [Validate the permissions](azure-devops-wiki-admin-setup#validate-the-permissions). |
| Expired credentials during crawl | `Credentials associated with this data source have expired. Renew the credentials and then update the connection` | The registered app might be deleted or the client secret expired. Regenerate the secret or re-register the app. |
| Item inaccessible during crawl | `Item listed but no longer accessible or no longer exists` | The crawling account might be missing **Basic** access level. Crawls fail with Stakeholder access. Verify the access level. |

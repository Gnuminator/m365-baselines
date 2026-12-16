---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-server-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "R7rVYGZWCR3c+LWyiJzXMNNhl74="
last_modified: Sat, 05 Dec 2026 08:29:31 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/gitlab-merge-requests-server-troubleshooting
sha256: 977c7b11d32de51f33e8a58906ca774426c1a8ebc9e6ce3868b0a3f32338149b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# GitLab Merge Requests Server connector troubleshooting - Microsoft 365 Copilot connectors

The GitLab Merge Requests Server Microsoft 365 Copilot connector indexes merge request metadata from GitLab Self‑Managed (Server) so users can discover, summarize, and retrieve MR insights in Microsoft 365. This article provides troubleshooting steps for common issues you might encounter during deployment and operation of the connector.

## GitLab Merge Requests Server connector troubleshooting

The table lists common errors and troubleshooting steps.

| Issue | Cause | Resolution |
| --- | --- | --- |
| **Merge requests not appearing in Microsoft Search or Copilot** | GitLab version is below the required minimum or API access is restricted. | Ensure GitLab Server is version **17.7 or later** and confirm the instance is reachable through the GitLab REST API. Verify that the authentication account has the required access to repositories, issues, merge requests, and wiki pages. |
| **Connector fails during authorization** | OAuth app not configured with correct scopes or redirect URLs. | Confirm that your GitLab OAuth app includes the scopes `read_api`, `read_repository`, and `read_user`. Verify the correct redirect URL based on Microsoft 365 cloud environment. |
| **ACL mapping inconsistencies** | GitLab identity attributes don't map cleanly to Microsoft Entra ID. | Update identity mapping to use email, login, or name. If matching fails, apply regex transformations to normalize input values. |
| **Missing or incomplete merge request details** | Some merge request metadata types aren't indexed by design. | The connector doesn't index code diffs, file‑level changes, inline comments, commit messages, or commit‑level metadata. This issue is expected behavior. |
| **Permission errors when accessing MRs from public projects** | Security restrictions for GitLab Server connectors. | Access to merge requests in **public projects with member‑restricted visibility** is limited to users with the **Reporter** role or higher. |
| **Planner role assignment issues** | Planner role is deprecated for GitLab Server connectors. | Assign **Reporter** or higher. Planner role support was removed due to stability concerns. |
| **Slow or incomplete ingestion** | Rate limits or insufficient API throughput. | Disable or raise rate limits in GitLab: uncheck authenticated API limits, set Users API rate limit high (for example, 100000), and set Groups, Projects, and Members API limits to **0**. Confirm that the Microsoft Graph connector agent version is **3.1.8.0 or later**. |
| **Connector cannot reach GitLab Server** | Network or firewall restrictions. | Confirm that the machine running the Microsoft Graph connector agent can reach your GitLab Server instance over the network. Validate outbound connectivity and any required proxy configurations. |

---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/galileo-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "srnebLO9rp62FDa5oQf3AY1O0ww="
last_modified: Sat, 05 Dec 2026 08:29:24 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/galileo-troubleshooting
sha256: 4917bfb99056a4d2107fc9f8531dddf24d612039a5d246d0b25606c6d5a6a205
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Galileo by The Josh Bersin Company connector - Microsoft 365 Copilot connectors

This article provides troubleshooting guidance for common issues with the Galileo by The Josh Bersin Company Microsoft 365 Copilot connector and its declarative agents.

Before troubleshooting, confirm that you completed [Set up Galileo by The Josh Bersin Company for connector ingestion](galileo-admin-setup) and [deployed the Galileo connector](galileo-deployment).

## Common issues

| Symptom | Likely cause | Resolution |
| --- | --- | --- |
| Setup asks for credentials you don't have. | The onboarding package wasn't delivered, or the secure secret link expired before retrieval. | Contact your Josh Bersin Company contact to issue or reissue the credentials. Credentials are never sent in plain email. |
| Authentication fails when saving the connection. | You mistyped the client ID, or the client secret expired or was revoked. | Reenter both values from the onboarding package. If validation still fails, request a reissued secret. Don't reuse credentials from another integration. |
| The Galileo connection isn't listed when adding knowledge to the agent. | The connector isn't activated for your tenant, or admin center changes are still propagating. | Verify the **Ready** state under **Your connections**, and allow up to 10 minutes after changes. |
| Copilot answers don't cite Galileo. | The user doesn't have a Microsoft 365 Copilot license, is outside the rollout audience, or the initial index is still running. | Confirm the user's license and access-group membership, and then allow approximately two to three hours for the initial index to complete. |
| Users see the agent but get no Galileo results. | The agent is shared more broadly than the connector's rollout audience. | Align both to the same Galileo access group. The connector audience is the superset. |
| Citation links don't open. | Outbound access to the content domain is blocked. | Allow the Josh Bersin Company content domain from your onboarding package through your egress controls. |
| Content appears stale. | The daily refresh is delayed. | Compare item last-modified dates. If content is more than 48 hours older than the expected publication, contact your JBC contact. |

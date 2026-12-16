---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-ticket-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Q8o1Gp3Gj3RAz3jy+MuS99GnwjQ="
last_modified: Sat, 05 Dec 2026 08:29:53 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/zendesk-ticket-troubleshooting
sha256: b08919827797b8a857748eab03d6e44b8148d63c0bb15c7e314b80d91b245292
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Zendesk Ticket connector - Microsoft 365 Copilot connectors

The Zendesk Ticket Microsoft 365 Copilot connector allows your organization to index tickets from Zendesk. After you configure the connector, end users can search for these tickets from Zendesk in Microsoft 365 Copilot and from any Microsoft Search client.

This article provides troubleshooting information for common errors that you might encounter when deploying or managing the Zendesk Ticket connector.

## Can't authenticate with the data source

To troubleshoot authentication errors:

- Verify that your Zendesk instance URL is correct.
- Verify that the OAuth client ID and secret are entered correctly.
- Confirm that the Zendesk admin created the OAuth client in the [Zendesk Admin Center](https://support.zendesk.com/hc/en-us/articles/4581766374554-Using-Zendesk-Admin-Center#topic_hfg_dyz_1hb).
- Make sure that the redirect URL matches the Microsoft 365 environment (Enterprise or Government).

## You don't have permission to access this data source error

This error might occur if the service account lacks access to required data. Confirm that the service account has the **Admin** role in Zendesk. The Agent or Light agent roles might not provide sufficient permissions for identity data (users, groups, organizations).

For more information, see [Using OAuth authentication with your application](https://support.zendesk.com/hc/en-us/articles/4408845965210-Using-OAuth-authentication-with-your-application).

## Common errors and known issues

To avoid common errors:

- Use an **Admin role** for the service account to avoid insufficient permissions for crawling user data such as organizations, groups, and memberships.
- Configure identity mapping correctly if you want to restrict visibility. Incorrect mapping can make data visible to everyone.

The following are known issues with the Zendesk Ticket connector:

- You might need to authenticate twice if no error appears and no green checkmark is shown in the credential box.
- If incremental crawls fail, verify that the OAuth token isn't expired and refresh it if necessary.

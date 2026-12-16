---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-admin-setup
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "U+4axtE0VVgKwEhs/D3btGurRpY="
last_modified: Sat, 05 Dec 2026 08:29:08 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/aha-admin-setup
sha256: 629bcf25867985a79c91cd1b5371475f57c41bf948f9f0c0535960451cec3313
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up the Aha! service for Aha! connector ingestion - Microsoft 365 Copilot connectors

The Aha! Features and Ideas Microsoft 365 Copilot connectors empower your organization to index and search Aha! features and ideas across your enterprise. This article provides information about the configuration steps that Aha! admins need to complete in order for your organization to deploy the [Aha! connector](aha-overview).

For information about how to deploy the connector, see [Deploy the Aha! connector](aha-deployment).

## Identify the Aha! instance URL

- Sign in to Aha! Cloud and go to your account: `https://<company>.aha.io`.
- Use the base URL (for example, `https://contoso.aha.io`) and avoid workspace- or record-specific URLs.
- Verify that the URL resolves to your Aha! home page.

## Enable API access

- Confirm that no network restrictions or API access limitations block the connector.
- If your organization enforces network-level restrictions, add Microsoft 365 Copilot connector IP addresses.
- Go to **Account** &gt; **Security and single sign-on** &gt; **IP address–based access control** and add Microsoft IPs to the allow list. For the list of IP addresses, see [Set up Microsoft 365 Copilot connectors in the Microsoft 365 admin center](deployment-overview).

## Create OAuth application

To use Aha! OAuth for authentication:

1. In Aha!, go to **Settings** &gt; **Personal** &gt; **Developer** &gt; **OAuth applications**.
2. Choose **Register OAuth application** and provide the name and redirect URI:
    - For Microsoft 365 Enterprise: `https://gcs.office.com/v1.0/admin/oauth/callback`
    - For Microsoft 365 Government: `https://gcsgcc.office.com/v1.0/admin/oauth/callback`
3. Record the **Client ID** and **Client secret** for use in connector setup.

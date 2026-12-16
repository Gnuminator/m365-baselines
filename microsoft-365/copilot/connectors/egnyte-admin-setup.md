---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/egnyte-admin-setup
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "EtmV7QFugt78bORxRTMoeoXa2u4="
last_modified: Sat, 05 Dec 2026 08:29:20 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/egnyte-admin-setup
sha256: e358fbfa5bfc594bca629bc2237e5bd1afe2c1894d35bdb61779843ec38d92a6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up the Egnyte service for Egnyte connector ingestion - Microsoft 365 Copilot connectors

The Egnyte Microsoft 365 Copilot connector allows your organization to index files stored in Egnyte so users can retrieve them through Microsoft 365 Copilot and Microsoft Search. This article describes the Egnyte service configuration that Egnyte admins must complete before your organization can deploy the [Egnyte connector](egnyte-overview). These steps ensure that Microsoft 365 can authenticate with your Egnyte domain, access required APIs, and ingest content securely.

For information about how to deploy the connector in Microsoft 365, see [Deploy the Egnyte connector](egnyte-deployment).

## Setup checklist

The following checklist lists the steps involved in configuring the environment and setting up the connector prerequisites.

Note

You must have an Egnyte admin role in your organization's Egnyte domain to complete these steps.

| Task | Role |
| --- | --- |
| Register an Egnyte developer account | Egnyte admin |
| Create a new app for the Egnyte connector | Egnyte admin |
| Get the client ID (API key) and secret | Egnyte admin |
| Request an API rate increase | Egnyte admin |
| Enable API access | Egnyte admin |

## Register an Egnyte developer account

To create the API key and secret required for the connector, you need an Egnyte developer account. To register an Egnyte developer account:

1. Go to the [Egnyte developer portal](https://developers.egnyte.com/member/register).
2. Register with an admin email for your Egnyte domain.

## Create a new app for the Egnyte connector

To register the connector app:

1. Sign in to the developer portal with your Egnyte developer account, and from the account menu, open **Apps**.
2. In **My Apps**, select **+ NEW APP**.
3. Complete the required app registration fields:

    - **Egnyte Domain**: Enter only the domain prefix (for example, if your Egnyte URL is `https://<your-domain>.egnyte.com`, enter `your-domain`).
    - **Registered OAuth Redirect URI**:
        - Microsoft 365 Enterprise: `https://gcs.office.com/v1.0/admin/oauth/callback`
        - Microsoft 365 Government: `https://gcsgcc.office.com/v1.0/admin/oauth/callback`
    - **Application Type**: Select **Publicly Available Application** (required for authentication from the Microsoft 365 admin center).
    - **APIs**: Enable the APIs required for your scenario:
        - **Prod Collaborate: Egnyte Public REST API**
        - **Prod\_SnG: Egnyte Secure and Govern Public API**

[![Screenshot of the app registration fields.](media/egnyte/egnyte-app-registration.png)](media/egnyte/egnyte-app-registration.png#lightbox)

## Get the client ID (key) and secret

After Egnyte approves your API settings:

1. In the Egnyte developer portal, go to **API Keys**.
2. Copy the **Client ID (Key)** and **Secret**.

Use these credentials when you configure the connector in the Microsoft 365 admin center.

[![Screenshot of the API key and secret for an Egnyte app.](media/egnyte/egnyte-client-id.png)](media/egnyte/egnyte-client-id.png#lightbox)

## Request a rate increase from Egnyte

The connector syncs data from Egnyte to Microsoft Graph. Egnyte imposes API rate limits that vary by plan.

To avoid ingestion failures:

- Sign in to your Egnyte developer account and check your current API rate limits.
- Review the [Public API usage restrictions](https://helpdesk.egnyte.com/hc/articles/17683455594125-Public-API-Usage-Restrictions-by-Plan) for Egnyte.
- If you need higher limits, contact Egnyte support.

## Enable API access and confirm required settings

To ensure that your connector can authenticate and crawl Egnyte data:

- **API access**: Confirm that the required APIs are enabled for your app.
- **Domain configuration**: Make sure that the domain in the developer app matches your Egnyte tenant.
- **Redirect URIs**: Verify that your redirect URI matches the appropriate Microsoft 365 environment.
- **Application type**: Make sure that **Publicly Available Application** is selected.

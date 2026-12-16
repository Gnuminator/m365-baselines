---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/dropbox-admin-setup
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "aqFxy0wZtnpsdvrZQMwPnSNymXM="
last_modified: Sat, 05 Dec 2026 08:29:20 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/dropbox-admin-setup
sha256: 444c1e01d6df87d5468af332186654551d1a9b7f3b691d0eeef37d7f45d6f017
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up the Dropbox service for Dropbox connector ingestion - Microsoft 365 Copilot connectors

The Dropbox connector for Microsoft 365 Copilot enables your organization to index Dropbox content - including team folders, shared folders, private folders, and Dropbox Paper documents - and surface the content in Microsoft 365 Copilot and Microsoft Search experiences. This article provides information about the configuration steps that Dropbox admins need to complete to deploy the [Dropbox connector](dropbox-overview).

For information about how to deploy the connector, see [Deploy the Dropbox connector](dropbox-deployment).

## Setup checklist

The following checklist lists the steps involved in configuring the environment and setting up the connector prerequisites.

| Task | Role |
| --- | --- |
| Set up a team admin user | Dropbox admin |
| Configure a Dropbox app | Dropbox admin |
| Add redirect URIs | Dropbox admin |
| Add API scopes | Dropbox admin |
| Get app key and app secret | Dropbox admin |

## Set up a team admin user

Create a Dropbox Business account and assign a team admin user. This account is used to authorize the connector.

## Configure a Dropbox app

To configure a Dropbox app:

- Go to the [Dropbox developer portal](https://www.dropbox.com/developers/apps/) and select **Create app**.

    [![Screenshot of the Create app button in the Dropbox developer portal.](media/dropbox/dropbpx-create-app.png)](media/dropbox/dropbpx-create-app.png#lightbox)
- Configure the app with:

    - A unique app name
    - Scoped access
    - Full Dropbox access permissions

[![Screenshot of the app configuration fields.](media/dropbox/dropbox-prerequisites-2.png)](media/dropbox/dropbox-prerequisites-2.png#lightbox)

For more information, see [Getting started with Dropbox](https://www.dropbox.com/developers/reference/getting-started).

## Add redirect URIs

In the **OAuth 2.0** section of the Dropbox App Console, add the following URLs:

- For Microsoft 365 Enterprise: `https://gcs.office.com/v1.0/admin/oauth/callback`
- For Microsoft 365 Government: `https://gcsgcc.office.com/v1.0/admin/oauth/callback`

[![Screenshot of the Redirect URIs field.](media/dropbox/dropbox-add-directurl.png)](media/dropbox/dropbox-add-directurl.png#lightbox)

## Add API scopes

Go to the **Permissions** tab and add the following API scopes:

**Individual scopes**

- files.metadata.read
- files.content.read
- sharing.read
- file\_requests.read

**Team scopes**

- team\_info.read
- team\_data.member
- team\_data.governance.write
- team\_data.governance.read
- team\_data.content.read
- files.team\_metadata.read
- members.read
- groups.read
- events.read

[![Screenshot of the permissions tab.](media/dropbox/dropbox-api-scopes.png)](media/dropbox/dropbox-api-scopes.png#lightbox)

## Get app key and app secret

From the **Settings** tab in the Dropbox App Console, copy the app key and app secret. These credentials are required for connector authentication.

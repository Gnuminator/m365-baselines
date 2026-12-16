---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/miro-admin-setup
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "vzK5r8kIpyQyZ96+1HKlV4bQ6K0="
last_modified: Fri, 04 Dec 2026 16:27:50 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/miro-admin-setup
sha256: 5b21804ca58cf7cc3dd70f99b5183c2f78181273e6eb8823d477a1d23c37bb7c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up the Miro service for Miro connector ingestion - Microsoft 365 Copilot connectors

The Miro Microsoft 365 Copilot connector allows your organization to index boards from Miro. After you configure the connector, users can search for these boards from Miro in Microsoft 365 Copilot and from any Microsoft Search client.

This article provides information about the configuration steps that Miro admins need to complete before your organization deploys the [Miro connector](miro-overview).

For information about how to deploy the connector, see [Deploy the Miro connector](miro-deployment).

## Setup checklist

The following checklist lists the steps involved in setting up the Miro service.

| Task | Role |
| --- | --- |
| Create a Developer team for your Miro account | Miro admin |
| Create app in Miro | Miro admin |
| Grant Content Admin role | Miro company admin |
| Install your app at company level | Miro company admin |

## Create a Developer team for your Miro account

Create or use an existing Miro account and [create a Developer team](https://miro.com/app/dashboard/?createDevTeam=1) for your active Miro account. If your organization uses the Miro Enterprise plan, use [Enterprise Developer teams](https://help.miro.com/hc/articles/4766759572114). Miro requires a Developer team to create and manage apps used for connector ingestion.

For more information, see [Create a Developer team](https://developers.miro.com/docs/create-a-developer-team).

## Create your app in Miro

1. Sign in to Miro and create a new app from [Your apps](https://miro.com/app/settings/user-profile/apps) in your profile settings. This app is used to authorize Microsoft 365 Copilot to index content from your Miro instance.

    [![Screenshot of the Miro app creation page.](media/miro-admin-setup/your-apps.png)](media/miro-admin-setup/your-apps.png#lightbox)
2. Add the following permissions to the app:

    - boards: read
    - identity: read
    - team: read
    - organizations: read
    - organizations:teams: read
    - projects: read

    [![Screenshot of the Miro app permissions settings.](media/miro-admin-setup/add-permissions.png)](media/miro-admin-setup/add-permissions.png#lightbox)

    These scopes let the connector read boards, team membership, identities, and metadata required for indexing.
3. Add the following values to the **Redirect URL for OAuth 2.0** field:

    - For Microsoft 365 Enterprise: `https://gcs.office.com/v1.0/admin/oauth/callback`
    - For Microsoft 365 Government: `https://gcsgcc.office.com/v1.0/admin/oauth/callback`

    These URLs allow Microsoft 365 to complete the OAuth flow and retrieve credentials.

    [![Screenshot of the redirect URL configuration field.](media/miro-admin-setup/redirect-url.png)](media/miro-admin-setup/redirect-url.png#lightbox)

## Grant your account the Content Admin role

Your account must be a Miro company admin with **Content admin** privileges to configure and authorize ingestion. In the Miro admin console:

1. Select **Team Settings**.
2. Go to **Users** &gt; **Admin roles** &gt; **Content admin**.
3. Assign the role to the appropriate account.

[![Screenshot of the Miro admin roles assignment interface.](media/miro-admin-setup/admin-role.png)](media/miro-admin-setup/admin-role.png#lightbox)

## Install your app at the company level

To install the app at the company level:

1. Open the Miro admin console.
2. Go to **Apps and integrations**.
3. Select **Add apps**, and then enter the client ID of the app you created.
4. Choose **All teams** and approve requested permissions.

[![Screenshot of the Miro app installation page at company level.](media/miro-admin-setup/app-installation.png)](media/miro-admin-setup/app-installation.png#lightbox)

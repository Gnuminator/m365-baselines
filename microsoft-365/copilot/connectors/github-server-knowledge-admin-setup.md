---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/github-server-knowledge-admin-setup
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ttWwpAcVqRrV75bf4I4KqmG4wD4="
last_modified: Fri, 04 Dec 2026 07:10:10 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/github-server-knowledge-admin-setup
sha256: bba0e49f4d8230c9cd4d6f15f06883e843685a308d441b55034ef348371e6c10
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up the GitHub service for GitHub Server Knowledge connector ingestion - Microsoft 365 Copilot connectors

The GitHub Server Knowledge Microsoft 365 Copilot connector enables organizations to index Markdown and text-based knowledge from GitHub Enterprise repositories into Microsoft 365 Copilot and Microsoft Search experiences. This article provides information about the configuration steps that GitHub admins need to complete before your organization deploys the [GitHub Server Knowledge connector](github-server-knowledge-overview).

For information about how to deploy the connector, see [Deploy the GitHub Server Knowledge connector](github-server-knowledge-deployment).

## Setup checklist

The following checklist lists the steps involved in configuring the environment and setting up the connector prerequisites.

| **Task** | **Role** |
| --- | --- |
| Identify the organization name | GitHub admin |
| Ensure API access to the target GitHub instance | GitHub admin |
| Define Microsoft Entra ID identity mapping rules | GitHub admin |
| Sign in to the GitHub account | GitHub admin |
| Configure a custom GitHub app for authentication | GitHub admin |
| Adjust GitHub Server API rate limit | GitHub admin |

### Identify the organization name

Determine which GitHub organization to use for the connector setup.

### Ensure API access to the target GitHub instance

Confirm that your GitHub Enterprise instance is accessible via API.

### Define Microsoft Entra ID mapping rules

Make sure that users who access indexed GitHub data have corresponding Microsoft Entra ID identities to enable accurate permission mapping. Mapping options include email, login, and name attributes.

### Sign in to the GitHub account

Important

Before you start the GitHub authentication flow, make sure your browser session is signed in to the **correct** GitHub account. The account needs access to the organizations and repositories you intend to index. OAuth (the recommended authentication method) authorizes whichever GitHub account is currently active in your browser, so signing in with the wrong account can grant the connector access to the wrong set of repositories.

If you have multiple GitHub accounts, sign out of the others first, or use a separate browser profile or an InPrivate/incognito window to start the OAuth flow with the intended account.

For enterprise-managed users who authenticate via single sign-on (SSO), make sure the account is signed in before you set up the connector. The GitHub authentication flow doesn't currently support SSO-based sign-in during configuration.

## Use a custom GitHub app for authentication

For the most streamlined setup experience, use the GitHub app managed by Microsoft.

You can also choose to use your own GitHub app for authentication. If you choose this option, follow the steps in the following checklist to complete the setup.

| **Task** | **Role** |
| --- | --- |
| Create and configure the GitHub app | GitHub admin |
| Create credentials for the GitHub app | GitHub admin |
| Install the GitHub app | GitHub admin |

### Create and configure the GitHub app

Verify that you have the right permissions assigned to configure the GitHub service. For more information, see [Roles in an organization](https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/roles-in-an-organization#permissions-for-organization-roles).

To create a GitHub app for use with the GitHub Server Knowledge connector:

1. In GitHub, select your profile photo on the top right, select **Organizations**, and choose the organization the connector should pull data from.

    ![Screenshot of GitHub profile menu showing Your organizations option.](media/github-cloud-knowledge-admin-setup/github-your-organization.png)
2. On the organization overview page, select **Settings**.

    ![Screenshot of GitHub organization overview page with Settings button highlighted.](media/github-cloud-knowledge-admin-setup/github-settings.png)
3. In the left sidebar, scroll down to **Developer settings** and select **GitHub Apps**.

    ![Screenshot of GitHub organization settings sidebar showing Developer settings and GitHub Apps option.](media/github-cloud-knowledge-admin-setup/github-apps.png)
4. Select **New GitHub App**.

    ![Screenshot of GitHub Apps page with New GitHub App button.](media/github-cloud-knowledge-admin-setup/new-github-app.png)
5. Configure the app:

    - **GitHub App name**: Enter the name of your choice.
    - **Homepage URL**: Copy the URL from your browser's address bar.
    - **Callback URL**:
        - For Microsoft 365 for enterprise: `https://gcs.office.com/v1.0/admin/oauth/callback`
        - For Microsoft 365 Government: `https://gcsgcc.office.com/v1.0/admin/oauth/callback`
6. Uncheck the **Webhook** option.
7. Set the following permissions:

    **Repository permissions**

    - Contents - **Read-only**
    - Metadata - **Read-only**
    - Administration - **Read-only**

    **Organization permissions**

    - Members - **Read-only**
    - Administration - **Read-only**

    **Account permissions**

    - Email addresses - **Read-only**
8. Under **Where can this GitHub App be installed**, select **Any account**, and then select **Create GitHub App**.

### Create credentials for the GitHub app

Depending on the authentication method you plan to use, generate either a client secret or a private key. You don't need both.

- **For custom GitHub app (on behalf of user) authentication:** On the **General** page of the GitHub app, select **Generate a new client secret** to generate and copy the **client secret**.

    [![Screenshot of GitHub with Generate a new client secret highlighted.](media/github-cloud-knowledge-admin-setup/github-app-credentials.png)](media/github-cloud-knowledge-admin-setup/github-app-credentials.png#lightbox)
- **For custom GitHub app (installation) authentication:** On the **General** page of the GitHub app, scroll down to the **Private keys** section and select **Generate a private key**. Save the downloaded `.pem` file securely.

    [![Screenshot of the GitHub App Private keys section with Generate a private key button.](media/github-cloud-knowledge-admin-setup/generate-private-key.png)](media/github-cloud-knowledge-admin-setup/generate-private-key.png#lightbox)

### Install the GitHub app

1. On the **General** page of the GitHub app, select **Install App**.

    ![Screenshot of GitHub App General page with Install App button.](media/github-cloud-knowledge-admin-setup/install-app.png)
2. Select the organization where you want the app to be installed.

## Adjust GitHub Server API rate limit

When you ingest large volumes of GitHub data—such as pull requests, issues, or knowledge files—the API rate‑limit configuration in your GitHub Server environment directly affects how quickly the ingestion process is completed. GitHub Server applies a default API limit of 15,000 authenticated requests per hour per user or token. This limit supports smaller datasets, but can slow ingestion when hundreds of thousands or millions of items are processed.

If your organization needs to increase throughput, you can raise the API rate limit. Higher limits allow the connector to retrieve items more quickly, but they also increase load on your GitHub Server infrastructure. Before you update rate‑limit settings, verify that your environment has adequate CPU capacity, storage I/O, and network bandwidth to support the increased request volume. After you update the limit, monitor system performance to ensure stable ingestion at higher throughput.

### Rate-limit setting recommendations

Use the guidance in the following table to help you choose an appropriate rate‑limit setting based on the approximate number of pull requests in your GitHub environment.

| Approximate number of items | Recommended rate-limit setting | Approximate time to complete ingestion |
| --- | --- | --- |
| Up to 100,000 | Use default rate‑limit settings (normal ingestion speed) | NA |
| 100,000 to 1,000,000 | Increase rate limit to 30,000 requests/hour | 2 days to 1 week |
| 1,000,000 or more | Use 30,000 requests/hour or higher (depending on server capacity) | 1–2 weeks (varies by environment load) |

### Update the API rate-limit setting

To increase the API request limit:

1. Sign in to your GitHub Server instance with an admin account.
2. In the upper‑right corner, select **Site admin** to enter administration mode. For more information, see [Configuring rate limits](https://docs.github.com/en/enterprise-server@3.16/admin/configuring-settings/configuring-user-applications-for-your-enterprise/configuring-rate-limits?utm_source=chatgpt.com).
3. In the left pane, select **Management Console** (or **Admin Console**, depending on your version).
4. Open the **Rate limiting** tab.
5. Confirm that **Enable HTTP API** rate limiting is selected.
6. Under **API requests (per hour) – Authenticated**, enter the rate‑limit value (for example, **30000**).
7. Select **Save settings**.

![Screenshot of the Rate limiting tab in GitHub Server with API Requests and Save settings highlighted.](media/github-cloud-knowledge-admin-setup/github-server-rate-limit.png)

Note

When you save your changes, certain GitHub Server services might restart and cause a brief service interruption. After you save, allow time for the configuration to propagate across the instance.

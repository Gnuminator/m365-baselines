---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/airtable-admin-setup
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "/eFWcyIZcB1ypqCnj8UXm99Q52c="
last_modified: Sat, 05 Dec 2026 08:29:09 GMT
learn_updated_at: 2026-09-22T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/airtable-admin-setup
sha256: 6a058d5f789409e4f3316e0aa4a7e4726d063b116591a657e0971ee67834a204
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up the Airtable service for connector ingestion (preview) - Microsoft 365 Copilot connectors

The Airtable Microsoft 365 Copilot connector integrates Airtable records into Microsoft 365, enabling Copilot, Copilot Search, and Microsoft Search to surface relevant record information directly within apps like Microsoft Teams, Outlook, and SharePoint.

This article provides information about the configuration steps that Airtable admins need to complete in order for your organization to deploy the [Airtable connector](airtable-overview).

For information about how to deploy the connector, see [Deploy the Airtable connector](airtable-deployment).

Note

The Airtable connector is currently in preview. Connector functionality and requirements are subject to change.

## Setup checklist

The following checklist lists the steps involved in configuring the environment and setting up the connector prerequisites.

### Configure the environment

| Task | Role |
| --- | --- |
| Verify Airtable Enterprise plan | Airtable admin |
| Identify the Airtable Enterprise ID | Airtable admin |

### Set up prerequisites

| Task | Role |
| --- | --- |
| Register an OAuth integration | Airtable admin |
| Allowlist the OAuth integration | Airtable admin |
| Configure identity mapping | Airtable admin / Microsoft 365 admin |

## Configure the Airtable environment

The following sections describe the admin tasks to configure the Airtable environment to enable and optimize the connection.

### Verify Airtable Enterprise plan

Your Airtable account must be on an [Airtable Enterprise](https://airtable.com/pricing) plan. You need the Enterprise plan to register and allowlist OAuth integrations.

If your organization doesn't currently have an Enterprise plan, contact Airtable to upgrade your account.

### Identify the Airtable Enterprise ID

The Microsoft 365 Copilot connector requires your Airtable Enterprise ID to scope crawling and identity mapping to your enterprise account.

The Enterprise ID has the format `entXXXXXXXXXXXXXX` (for example, `entABC123def456GH`).

To find your Enterprise ID:

1. Sign in to the [Airtable Admin Hub](https://airtable.com/admin).
2. Copy the Enterprise ID from the URL: `https://airtable.com/admin/{enterpriseId}/...`.

Provide this Enterprise ID when you deploy the connector in the Microsoft 365 admin center.

## Set up connector prerequisites

The following sections describe the prerequisite steps to complete before you deploy the Airtable connector.

### Register an OAuth integration

The Airtable connector uses OAuth 2.0 for secure authentication. An Airtable admin must register an OAuth integration in the [Airtable Builder Hub](https://airtable.com/create/oauth).

Tip

Create a dedicated service account in Airtable to register and authorize the integration, so the connection isn't tied to an individual user. You can also use a regular Airtable admin account.

To register the OAuth integration:

1. Sign in to the [Airtable Builder Hub](https://airtable.com/create/oauth).
2. Choose **Create integration**.
3. Complete the OAuth integration registration form using the information in the following table.

    | Field | Description | Recommended value |
    | --- | --- | --- |
    | Name | Display name for the OAuth integration. | `Microsoft 365 Copilot Connector` |
    | OAuth redirect URLs | Required callback URL that the authorization server redirects to. | `https://gcs.office.com/v1.0/admin/oauth/callback` |
    | Scopes | Read scopes that define what the connector can access. | Enable the following scopes: `data.records:read`, `schema.bases:read`, `user.email:read`, `workspacesAndBases:read`, `enterprise.groups:read`, `enterprise.user:read`, `enterprise.account:read`, `enterprise.auditLogs:read`, `enterprise.changeEvents:read`. |

    Important

    Enable only the read scopes listed in the table. Don't enable write or manage scopes.
4. Choose **Save** to create the integration.
5. Generate a **Client Secret** and copy both the **Client ID** and **Client Secret**. Store them securely; Airtable doesn't display the secret again.

You need to provide the Client ID and Client Secret when you deploy the connector in the Microsoft 365 admin center.

### Allowlist the OAuth integration

Airtable Enterprise accounts block third-party OAuth integrations by default. You must allowlist the OAuth integration to enable users to authorize the connector during the OAuth flow.

To allowlist the OAuth integration:

1. Sign in to the [Airtable Admin Hub](https://airtable.com/admin).
2. Go to **Settings** &gt; **Integrations & development**.
3. Select the **Development** tab, and then select **Third party integration allowlist**.
4. Select **Allow integration**.
5. Enter the **Client ID** of the integration you registered.
6. Select **Save**.

Without allowing integration, users can't authorize the connector during the OAuth flow.

### Configure identity mapping

The Airtable connector enforces that only users who have access to a record in Airtable can see it in Copilot responses and search results. Identity mapping ensures that Airtable users are correctly matched to Microsoft Entra ID accounts.

The default identity mapping method verifies that the email ID of Airtable users is the same as the user principal name (UPN) of the users in Microsoft Entra ID.

If the email ID of Airtable users is different than the UPN in Microsoft Entra ID, you need to provide a custom mapping formula. For more information, see [Map your non-Azure AD identities](map-non-entra-id).

To prepare for identity mapping, choose to:

- Verify that Airtable user email addresses match Microsoft Entra ID user principal names (UPNs)
- Prepare a custom mapping formula if email addresses differ from UPNs.

You configure identity mapping in the Microsoft 365 admin center when you deploy the connector. For more information, see [Map identities](airtable-deployment#map-identities).

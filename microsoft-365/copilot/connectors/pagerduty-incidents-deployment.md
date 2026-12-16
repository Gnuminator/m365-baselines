---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/pagerduty-incidents-deployment
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "oj48O5npOJe8fkgPAVuo/Gv4pAc="
last_modified: Sat, 05 Dec 2026 08:29:39 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/pagerduty-incidents-deployment
sha256: 2e597a53f287a260d895f5ac616ec23b201a4e17f4263b8eb99ffac764824386
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy the PagerDuty Incidents connector - Microsoft 365 Copilot connectors

The PagerDuty Incidents Copilot connector enables your organization to index PagerDuty incidents data to make it available to Microsoft 365 Copilot and Microsoft Search.

This article describes the steps to deploy and customize the PagerDuty Incidents connector.

Note

To access synced Copilot connectors that are in preview, enable the [Targeted release option](/en-us/microsoft-365/admin/manage/release-options-in-office-365#set-up-the-release-option-in-the-admin-center) for your admin account.

## Prerequisites

Before you deploy the connector, make sure that you meet the following prerequisites:

- You're a Microsoft 365 admin.
- You have a PagerDuty account with administrator permission in the PagerDuty application.
- You added a new app in PagerDuty with OAuth 2.0 functionality enabled. For more information, see [OAuth Functionality](https://developer.pagerduty.com/docs/oauth-functionality) and [Register an App](https://developer.pagerduty.com/docs/register-an-app).
- You selected **Scoped OAuth** in the PagerDuty new app registration setting page.
- You set the **Redirect URL**in the PagerDuty new app registration setting page:
    - For Microsoft 365 Enterprise, use `https://gcs.office.com/v1.0/admin/oauth/callback`.
    - For Microsoft 365 Government, use `https://gcsgcc.office.com/v1.0/admin/oauth/callback`.
- You selected the following scopes in the PagerDuty new app registration setting page:
    - Audit records – Read Access
    - Schedules – Read Access
    - Teams – Read Access
    - Users – Read Access
    - Incidents – Read Access
    - Incident Types – Read Access
    - Custom Fields – Read Access
- You copied the **Client ID** and **Client Secret** from your completed PagerDuty app registration.

## Deploy the connector

To add the PagerDuty Incidents connector for your organization:

1. In the Microsoft 365 admin center, in the left pane, choose **Copilot** &gt; **Connectors**.
2. Choose the **Gallery** tab.
3. From the list of available connectors, choose **PagerDuty Incidents**.

### Set display name

The display name is used to identify references in Copilot responses to help users recognize the associated file or item. The display name also signifies trusted content and is used as a content source filter.

You can accept the default **PagerDuty Incidents** display name, or customize the value to use a display name that users in your organization recognize.

For more information about connector display names and descriptions, see [Enhance Copilot discovery of connector content](enhance-copilot-discovery).

### Set instance URL

PagerDuty customers can choose the geographic service region for the PagerDuty data centers that host their account. Enter the Instance REST API URL for your region:

- For the US service region, the REST API URL is `https://api.pagerduty.com`.
- For the EU service region, the REST API URL is `https://api.eu.pagerduty.com`.

For more information, see [Service regions](https://support.pagerduty.com/main/docs/service-regions).

### Choose authentication type

The PagerDuty Incidents connector uses OAuth 2.0 to authenticate with PagerDuty.

- **OAuth 2.0** (recommended) — Enter the **Client ID** and **Client Secret** that you copied from your PagerDuty app registration.

### Roll out

Deploy this connection to a limited user base to validate it in Copilot and other search surfaces before you roll it out to a broader audience.

To roll out to a limited audience, choose the toggle next to **Rollout to limited audience** and specify the users and groups to roll the connector out to. For more information, see [Staged rollout for Copilot connectors](staged-rollout).

Choose **Create** to deploy the connection. The PagerDuty Incidents Copilot connector starts indexing content right away.

The following table lists the default values that are set.

| Category | Default value |
| --- | --- |
| Users | Indexed data is visible only to users who have access to the data source in PagerDuty. |
| Content | A default set of incident properties is indexed. The **Since (Month)** content filter defines the date range used to crawl incidents (start date = Today − Since; end date = Today). |
| Sync | Full crawl runs every day. Incremental crawl is also supported. |

To customize these values, choose **Custom setup**. For more information, see Customize settings.

After you create your connection, you can review the status in the **Connectors** section of the [Microsoft 365 admin center](https://admin.microsoft.com/).

## Customize settings (optional)

You can customize the default values for the PagerDuty Incidents connector settings. To customize settings, on the connector page in the admin center, choose **Custom setup**.

### Customize user settings

#### Access permissions

The PagerDuty Incidents connector supports the following user search permissions:

- Only people with access to this data source (default)
- Everyone

If you choose **Everyone**, indexed data appears in the search results for all users. If you choose **Only people with access to this data source**, search results respect the same permissions that are set for the data source.

If you choose **Only people with access to this data source**, you also need to choose whether your PagerDuty instance has Microsoft Entra ID-provisioned users or non-Entra ID users:

- Choose the Microsoft Entra ID option if the email ID of PagerDuty users is the same as the user principal name (UPN) in Microsoft Entra ID.
- Choose the non-Entra ID option if the email ID of PagerDuty users is different from the UPN in Microsoft Entra ID.

Note

- If you choose Microsoft Entra ID as the identity source, the connector maps user email IDs from PagerDuty to the UPN property in Microsoft Entra ID.
- If you choose non-Entra ID as the identity source, provide a regular expression to map email ID to UPN. For more information, see [Map your non-Entra ID identities](map-non-entra-id).
- Updates to users or groups that govern access permissions are synced in full crawls only. Incremental crawls don't currently support processing updates to permissions.

### Customize content settings

#### Query string

Use the **Since (Month)** content filter to specify the date range for crawling incidents in PagerDuty. The crawl start date is **Today − Since**, and the crawl end date is **Today**. Adjust this value to widen or narrow the historical window of incident content that is indexed.

#### Manage properties

To view available properties, assign a schema to the property (define whether a property is searchable, queryable, retrievable, or refinable), change the semantic label, and add an alias in the property. Some properties are selected by default.

| Property | Semantic Label | Description | Schema Attributes |
| --- | --- | --- | --- |
| AcknowledgedBy | Not applicable | The users who acknowledged the incident. | Query, Search, Retrieve |
| AssignedTo | `assignedToPeople` | The users assigned to the incident. | Query, Search, Retrieve |
| ConferenceNumber | Not applicable | The conference number for the incident. | Retrieve |
| ConferenceUrl | Not applicable | The conference URL for the incident. | Retrieve |
| Content | `CONTENT` | The content of the incident. | Search |
| CreatedDateTime | `createdDateTime` | The time at which the incident was created. | Query, Retrieve |
| EscalationPolicyName | Not applicable | The name of the escalation policy associated with the incident. | Search, Retrieve |
| HtmlUrl | `url` | URL of the incident in PagerDuty. | Retrieve |
| IconUrl | `iconUrl` | URL of the icon associated with the incident. | Retrieve |
| Id | `secondaryId` | Unique ID of the incident. | Query, Search, Retrieve |
| IncidentKey | Not applicable | The incident key. | Query, Retrieve |
| IncidentNumber | Not applicable | The incident number. | Query, Retrieve |
| IncidentType | `itemType` | The type of the incident. | Query, Retrieve |
| LastModifiedDateTime | `lastModifiedDateTime` | The time at which the incident was last modified. | Query, Retrieve, Refine |
| LastStatusChangeAt | Not applicable | The time at which the incident status was last changed. | Query, Retrieve |
| LastStatusChangeBy | Not applicable | The user who last changed the incident status. | Search, Retrieve |
| Priority | `priority` | The priority of the incident. | Query, Retrieve, Refine |
| ResolveReason | Not applicable | The reason the incident was resolved. | Search, Retrieve |
| ResolvedAt | `closedDate` | The time at which the incident was resolved. | Query, Retrieve |
| ServiceName | Not applicable | The name of the service associated with the incident. | Search, Retrieve |
| Status | `state` | The status of the incident. | Query, Retrieve, Refine |
| Summary | Not applicable | A short-form, server-generated string by PagerDuty that provides succinct, important information about the incident. | Retrieve |
| Teams | Not applicable | The teams associated with the incident. | Search, Retrieve |
| Title | `title` | The title of the incident. | Search, Retrieve |
| Urgency | `severity` | The urgency of the incident. | Query, Retrieve, Refine |

#### Add custom properties

In addition to the default properties, the connector automatically discovers custom fields from your PagerDuty instance. During setup, the connector retrieves all available custom fields by incident type and presents them as additional properties under **Manage properties**. You can select and add these custom fields individually to the connector schema.

### Customize sync intervals

The PagerDuty Incidents connector supports both full crawl and incremental crawl. By default, the full crawl runs every day. If needed, you can adjust these schedules to fit your data refresh needs.

For more information, see [Guidelines for sync settings](deployment-overview#guidelines-for-crawl-settings).

---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-personal-sync-connectors
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "X8+z/IO5H29I9aYPmL1WVtSq1y4="
last_modified: Sat, 05 Dec 2026 03:34:11 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/manage-personal-sync-connectors
sha256: 96ac0dc3ffbe6990c612317b9d3e9267943ae3a1668a9425340a46b73ab97979
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage self-serve sync connector availability - Microsoft 365 Copilot connectors

Important

Self-serve sync connectors are currently in preview and available to a limited set of customers.

Self-serve sync connectors for Microsoft 365 Copilot enable users to access information from external data sources directly within their Copilot experience. Microsoft provides default self-serve sync connectors that integrate with popular services and tools. While these connectors enhance Copilot's capabilities by extending its knowledge base, organizations might need to control their availability for security, compliance, or governance reasons.

Admins manage self-serve sync connectors in the Microsoft 365 admin center under **Copilot** &gt; **Connectors**, where the connectors appear as Microsoft-enabled sync connectors. The following image shows self-serve sync connectors in the **Your connections** list in the Microsoft 365 admin center.

[![Screenshot of the Your connections tab in the admin center showing Confluence as a Microsoft-enabled self-serve sync connector alongside other connectors.](media/personal-sync-connectors/your-connections-tab.png)](media/personal-sync-connectors/your-connections-tab.png#lightbox)

Admins can:

- Control which connectors are available. The connectors are enabled for the tenant by default. An admin can turn a connector off so it no longer appears for users. Disabling a connector entirely stops synchronization and deletes the indexed content for that connector for all users.
- Limit availability to specific Microsoft Entra ID groups by choosing **Add staging** in the **Staged Rollout** column.
- View adoption stats for each connector such as how many users connected.

## Prerequisites

The connector management capability requires the following prerequisites:

- **Administrator role**: Global Administrator or AI Administrator permissions

## Admin experience and controls

Microsoft-published self-serve sync connectors are enabled by default for a tenant unless admins disable them. Admins can manage Copilot connectors in the Microsoft 365 admin center by choosing **Copilot connectors** &gt; **Your connections**.

Note

**Admin review window**

When a Microsoft-published self-serve sync connector first appears in the admin center, it's available **only to admins for at least seven calendar days** before it's available to users. During this window, admins can:

1. Review the connector.
2. Disable it if it doesn't meet organizational requirements.
3. Configure staged rollout.

If a connector is disabled during this window, it isn't made available to users.

The following image shows the connector pane for the Confluence self-serve sync connector.

[![Screenshot of the Confluence connector pane in the admin center showing Staged rollout and Enable/disable data source options.](media/personal-sync-connectors/confluence-connector.png)](media/personal-sync-connectors/confluence-connector.png#lightbox)

## Security and compliance

The following security and compliance features apply to self-serve sync connectors:

- Connections use the user's own identity, and permissions are enforced by the source system. Users only see content they can already access in the source.
- Authentication uses three-legged OAuth 2.0 (delegated) over encrypted connections. OAuth tokens are stored securely, and the user can revoke access at any time by disconnecting.
- Content is indexed per user with no cross-user access.
- Only content within the connector's lookback window (approximately 90 days) is indexed.
- When a user disconnects or an admin disables the connector, the indexed content is deleted and synchronization stops.

## FAQs

### How are self-serve sync connectors different from tenant-configured synced connectors?

Admins configure tenant configuration synced connectors and index data for the whole organization. Users set up self-serve configuration sync connectors with their own credentials and consent. These connectors synchronize only that user's content, which only that user can retrieve. If both a tenant synced connection and a self-serve sync connection exist for the same source, Copilot serves results from the tenant connection, and the source appears as a single entry.

### Can I use both tenant configured and self-serve configured sync connectors in my tenant for the same data source?

While both tenant configuration and self-serve configuration sync connectors can coexist in your tenant, an individual user can only access one of these. For example,

1. If a tenant configuration exists for Confluence for all users in your tenant, then no user in the tenant can configure or use the self-serve connector for Confluence.
2. If a tenant configuration exists for Confluence with **Staging** (or limited rollout), then users who are within the staged rollout of tenant configuration can't use the self-serve connector for Confluence. Other users who don't have access to the admin-configured connector can use the self-serve sync connector.

### How are self-serve sync connectors different from federated connectors?

Federated connectors retrieve content live at query time without indexing it. Self-serve sync connectors synchronize and index content into Microsoft Graph. Both operate at the user level with the user's own credentials.

### Why can't Copilot find content I just added?

Newly created or changed items can take up to about 15 minutes to appear because of the incremental sync interval. Content might also be missing if it's outside the connector's scope, older than the lookback window, or still being indexed during the first full sync after you connect.

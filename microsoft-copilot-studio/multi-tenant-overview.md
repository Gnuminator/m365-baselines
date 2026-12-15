---
source: https://learn.microsoft.com/microsoft-copilot-studio/multi-tenant-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gC9LSuASSQ5iOltDcmi5Y7myHTM="
last_modified: Fri, 04 Dec 2026 11:27:28 GMT
learn_updated_at: 2026-12-02T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/multi-tenant-overview
sha256: eef2a539c7db74cb0ea9dd9b5e9cc385f9aaf6f288c58a38ad6898ce298406ac
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of multitenant mode in Copilot Studio (preview) - Microsoft Copilot Studio

[This article is prerelease documentation and is subject to change.]

Copilot Studio now supports multitenant mode. This new support allows an agent to be used in a different Microsoft Entra tenant than the tenant that hosts it. Multitenant mode changes the behavior of a Copilot Studio agent when using specific authentication options. This article describes authentication in Copilot Studio and the role authentication plays in multitenant mode.

Important

The multitenant feature in Copilot Studio is in public preview and is clearly marked in Copilot Studio for makers. It has terms that are referenced in the product. Public preview features aren't supported for use in a generally available capacity. However, you can trial public preview agents on the Teams/Agent Store under [specific guidelines](/en-us/microsoftteams/platform/concepts/deploy-and-publish/appsource/prepare/review-copilot-validation-guidelines). Partners should highlight to their end users that their agents use preview functionality by including a **Preview** banner in the icon.

Copilot Studio Makers can select from three authentication options for agents:

| Authentication method | Description |
| --- | --- |
| **No Authentication** | This option allows external users to use agents that you build and host in the platform. When you select this option for your agent, the client where the user accesses the agent doesn't pass an access token to the agent. This scenario is common for websites with self-service FAQs, for example. This setting allows *any* user to access to the agent. |
| **Authenticate with Microsoft** | This option uses an integrated authentication option. The agent expects a Microsoft Entra ID identity from the client. Teams and other Microsoft clients send this identity when they authenticate users with work or school Microsoft Entra accounts. The agent uses this identity to let the user access its functionality. This option in Copilot Studio performs a single-sign-on (SSO) experience between the client, the agent, and the user. The user doesn't have to first sign in to access the client, and then a second time to access the agent. |
| **Authenticate Manually** | When selected, this option explicitly signals to Copilot Studio to *not* handle or expect the identity. The maker configures authentication for the selected authentication option. Manual authentication is typically used when not using a Microsoft-based identity or client. For example, you're embedding the agent in a website or native application and want to authenticate external users. When using manual authentication, you can select the type of authentication:<br>- **OAuth**: When OAuth is selected, the user accessing the agent on the client is prompted to sign in with OAuth. This opens a sign in flow based on the maker-configured OAuth identity providers. Once the user signs in successfully, the agent receives an access token and can use the token in downstream services and for personalization.<br>- **Microsoft Entra based identity options**: There are options for service-based identity and user-based identity (for example, certificates and Microsoft Entra user authentication). Service authentication is typically for when the agent requires its own identity. User-based entity is used to access downstream services that require authentication. Copilot Studio makers can choose to manually configure user authentication with Microsoft Entra. |

Important

To use Microsoft Teams as a channel in Copilot Studio, you must select **Authenticate with Microsoft** or **Authenticate Manually**. This requirement is by design and aligns identity models. Teams requires a user to always be signed in, so as a result, Teams agents can't be anonymous. The same is true for all Microsoft channels (for example SharePoint).

## Multitenant mode

In single-tenant mode, Microsoft Teams users have to be signed in and access the Copilot Studio agent by using the same tenant as where the agent is hosted in Copilot Studio. If a user from another tenant (for example, example@zavainsurance.com tries to access an agent hosted in example@contoso.com), the user receives a message from the agent: "You don't have access to talk to this bot. Contact the owner."

[![Screenshot of the test pane, showing the agent's response when multitenant mode isn't enabled.](media/multi-tenant/multi-tenant-not-enabled.png)](media/analytics-overview/analytics-summary-view-more.png#lightbox)

When you enable multitenant mode in Copilot Studio for an agent, users can access the agent hosted in one tenant from a different Microsoft Entra ID tenant.

Note

Configure multitenant mode in the classic experience. On the Copilot Studio home page, select the three dots (**…**), and then select **Open classic experience**. Open the agent, select **Settings** &gt; **Security** &gt; **Authentication**, and turn on **Multitenant (preview)**.

Don't update the `accesscontrolpolicy` property of the [agent (`bot`) table](/en-us/power-apps/developer/data-platform/webapi/reference/bot) through the Dataverse Web API. Direct updates aren't supported. Use the Copilot Studio setting instead.

This feature is in public preview. Multitenant mode supports Copilot Studio agents in Microsoft Teams and Microsoft Copilot. Multitenant mode allows for agents to be discovered on the global Microsoft Teams Store, where agents can be used from clients when they are in two different tenants.

## Terminology

When you work with agents and understand authentication, it's important to separate the following behaviors:

- **User to client authentication**: For example, when a user signs in to a Teams Client, or signs in to a website by using their Microsoft account. This authentication isn't strictly related to the Copilot Studio agent and happens outside of the agent.
- **Client to agent authentication**: The client sends information to the agent, and the agent expects information from the client. If you configure the agent for single sign-on (SSO), the authentication is invisible for the end user of the client. If not, the user is prompted to sign in to the agent separately.
- **Agent authentication to other authenticated services**: The agent needs to communicate with other services, and in some cases needs to pass along identity. That identity can be the agent's identity (service principal) if the agent has an identity. Otherwise, the agent can use the user's identity if the agent has permissions to do so, accessing resources and performing actions (using delegated permissions from the signed in client user).

There's also a *blended* authentication option experience where an agent authentication flow can be gated via topics in Copilot Studio by using the **Authenticate** node, which prompts the user to sign in. Blended authentication is only available when **Authenticate Manually** is selected in Copilot Studio and when **Require Users to Sign in** is turned off.

When you use multitenant mode, use the following terminology:

- The *host* is the environment where Copilot Studio is hosted, runs from, and is billed from. The host is where you build the Copilot Studio agent. The host is also where the agent moves through the standard software development lifecycle as the agent is developed, tested, and moved to a production environment for live usage. This process is no different from the case for agents in single-tenant mode.
- The *client* is where you access the agent. This client application is like Microsoft Teams or Microsoft Copilot. From these clients, the user accesses and uses the agent, signing in by using Microsoft Entra ID. The client requires or uses no Power Platform infrastructure, including Copilot Studio.

The following documentation covers what functionality is currently supported in public preview when multitenant mode is turned on in Copilot Studio.

## Supported functionality

Public preview for multitenant support is launching within a specific scope.

When the agent is in multitenant mode, it behaves differently. Not all features of Copilot Studio are supported. The differences can be either due to the nature of the functionality (for example, SharePoint knowledge doesn't work across tenants) or due to the public preview scope. The following sections contain more details.

Important highlights:

- Multitenant mode doesn't yet support end-user authentication. This limitation means you can't delegate access to use the user's identity in downstream behaviors. The value of this feature is to pass *authenticated* information to the agent from delegated authentication by using other services. This functionality isn't yet available.
- Conversation transcripts are turned off when multitenant mode is turned on. This restriction protects the privacy of the downstream tenants that use the agent.
- Host tenants are responsible for the billing of the Copilot Studio agent in the same way as for single-tenant mode. Microsoft partners deploying to the global Teams and agent store who are looking for different patterns of working with their end customers, such as charging for agents on the global Teams Store, should consult with Partner Center for what programs are available.

The following section summarizes the functionality known to work or not work when using the agent in multitenant mode. If something isn't listed here as working, expect it to *not* work for multitenant mode. Functionality in Copilot Studio isn't modified to work differently when multitenant mode is on. For example, data policies still run on the host tenant, and features and functionality, if supported, have the same feature set as they do in single-tenant mode.

### Knowledge

- **Dataverse Upload**: Supported in public preview across tenants.
- **Public Websites**: Supported in public preview across tenants.

### Tools

- **Prompts**: Supported in public preview across tenants.
- **Limited standard connectors**: For more information, see Authentication.
- **REST API connectors**: Supported in public preview across tenants.

Note

Custom connectors, computer use, agent flows, and MCP tools aren't supported in multitenant mode.

### Topics

- **User variables**: Not available or supported in public preview.
- **Authentication node**: Available for manual authentication only.
- **HTTP node**: Works for public endpoints in public preview for multitenant mode.

### Channels

Supported channels for public preview include:

- Microsoft Teams
- Microsoft Copilot

### Authentication

Note

External B2B users aren't treated as users of the host tenant, even if their directory user type is set to `Member`. To access the agent, users must authenticate from their home tenant through a supported multitenant channel.

- **End-user authentication**: Not supported. The client prompts users to open the connection manager, but can't complete the request as it sends the user to their own Copilot Studio connection manager in a location different from where the agent is located.
- **OAuth**: Not supported for authenticate manually.
- **Graph/Microsoft 365 standard connectors**: Not supported.
- **Custom connectors**: Not supported.
- **Maker authentication (service principal) on standard tools**: Supported in public preview.
- **Manual authentication with Microsoft Entra user ID and service principal**: Not supported in public preview.
- **Guest users**: Not supported.

### Other details

- Only one-on-one conversations are supported. Group conversations aren't supported.
- Multi-geo isn't supported. In public preview, agents are hosted in a single Dataverse region, and data-residency compliance remains the partner’s responsibility.
- Government Community Cloud (GCC) and GCC High aren't supported.
- Manual Authentication isn't yet supported (coming soon).

Note

Use caution when using maker authentication on connectors. Maker authentication on connectors can expose details of your tenant to third parties through URLs and so on.

### Analytics

- **Aggregated analytics**: Not available in public preview.
- **Transcript data**: Not available in public preview.
- **Download session data**: Not available in public preview.
- **Satisfaction, effectiveness, overview, and reactions**: Not available in public preview.

Note

Channel metrics are based on what Teams offers through the channel capabilities and availability.

## Admin controls

### Admin controls for the agent host tenant

The Power Platform admin center (PPAC) governs multitenant mode. Host tenant admins can prevent makers from enabling multitenant mode for agents. Admins for the host tenant can navigate to the tenant isolation area in PPAC, which is off by default. When you turn on tenant isolation, the tenant is isolated and you can't use multitenant mode. If admins want to allow only a select set of tenants to establish connections to or from their tenant, they can turn on tenant isolation, and use the allow list feature to specify those tenants for inbound and outbound. For more information, see [Cross-tenant inbound and outbound restrictions](/en-us/power-platform/admin/cross-tenant-restrictions?tabs=new).

[![Screenshot of the Security: Identity and access management pane, showing where to enable tenant isolation.](media/multi-tenant/tenant-isolation-policy.png)](media/analytics-overview/analytics-summary-view-more.png#lightbox)

If tenant isolation is on, multitenant mode isn't available in Copilot Studio.

Other scenarios:

- If tenant isolation is turned on after an agent is enabled and published, Copilot Studio displays a notification explaining that the agent no longer works as multitenant. The agent then behaves the same as a single-tenant agent when another tenant tries to access it.
- If the admin control is turned on (to block multitenant) but there's an allow list entry, only tenants in the allow list can access the agent. All other tenants are blocked, the same as in the single-tenant mode.
- Data loss prevention controls expect the host agent's data policies.
- Copilot Studio permits disabling of the Teams channel for an agent. This action stops the agent from responding on the Teams client.
- If the **Microsoft 365 and Microsoft Teams** channel is turned off, this action disrupts service for your agent. You can turn on your agent again, since your agent ID isn't changed. You might be required to complete the publish process again.
- Updating an agent is the same as for Copilot Studio. Makers should use **Publish** to push changes to the live agent in use. New updates don't need to be published via the Teams Store. The Teams Store [policies](/en-us/microsoftteams/platform/concepts/deploy-and-publish/appsource/prepare/review-copilot-validation-guidelines) have their own expectations on updating an agent if any metadata related to the agent, for example, purpose, terms links, and so on, are changed.

## Admin controls for Copilot Studio in the client

In the client tenant where the agent is being used, there are no changes for Microsoft Admin Center (MAC) administrators. MAC admins are in control of a CEA using Copilot Studio the same as pro-code custom engine agents.

## Billing and licensing

You're responsible for billing as the host tenant. This responsibility is the same as for pro-code agents on the store and for customers deploying agents to their own users. For more information about billing, see [Manage sessions and capacity](requirements-sessions-management).

Host tenants must manage their billing as part of the product and ensure it has the adequate credits and billing configuration to support the audience they're allowing access to.

Multitenant mode is supported in public preview only by host tenants with a full Copilot Studio license.

If the partner doesn't have sufficient billing and runs out of credits, the end user is affected and receives an error with the agent. Before this happens, the admins are notified and asked to address the issue via an automatic notification. The maximum number of Copilot Studio credits and sessions that you can allocate to an environment is the highest that you can assign.

If partners or customers publish their agent to the Teams Store, agent adoption can cause unexpected billing if it proceeds at a fast rate (for example, via the Teams Store or other discovery methods). You're responsible as the host tenant for this process and for the agent in the same way as publishing anonymous agents today on unauthenticated channels (for example, on the web).

## Software development practices

As part of your agent's application lifecycle management (ALM) process, subject multitenant agents to higher levels of testing. Multitenant agents have more areas of functionality to test since some areas behave differently than in single-tenant mode.

Consider these areas when working with multitenant agents in Copilot Studio:

- Configure your development environments and set up the recommended ALM process, which includes a development environment, a test environment, a test environment in a second tenant, and a production environment.
- Plan and configure your capacity for the environments. Also, plan a proactive way to review and monitor those agents.
- If you plan to create a multitenant agent, ensure you have a separate tenant for testing, so that you can test the specific configuration in multitenant mode by accessing the agent from a different tenant than the tenant the agent is hosted in.
    - You can sideload your agent in your test client tenant and configure the tenant isolation policy in your host Power Platform Admin to work specifically with your test environment configuration.
    - A customer or partner can sideload the .ZIP package that references an agent running in Copilot Studio. The .ZIP package can be uploaded via the Teams or Microsoft Admin Center and managed the same as for single-tenant agents in Copilot Studio.

### Update your agent

Agents published to the Teams Store only require a republish via the [Teams Store validation process](/en-us/microsoftteams/platform/concepts/deploy-and-publish/appsource/prepare/review-copilot-validation-guidelines) if there are metadata changes (for example, purpose, terms, links, and so on). This requirement means when a non-Microsoft agent is published and made live, it's available to all current users. This requirement is the same for Copilot Studio today as for other channels and authentication methods.

### Export the manifest from Copilot Studio

When you're ready to test the agent in the Microsoft Teams or Microsoft Copilot client in another tenant, you need to make the agent available in the second tenant. For testing, a MAC admin or a user with permissions to sideload the agent in their client (granted by a MAC admin in the second tenant) must sideload the agent into the other tenant.

You can restrict host tenant access by using the Power Platform admin center tenant isolation policy. Add your test client tenant information when you're testing across your own specific tenants and moving through the application lifecycle management process.

To export the manifest .ZIP file, go to **Channels** in Copilot Studio, select the **Microsoft 365 and Microsoft Teams** channel, and then select **Edit Details**.

[![Screenshot of the Teams and Microsoft Copilot channel Edit Details pane.](media/multi-tenant/edit-details.png)](media/analytics-overview/analytics-summary-view-more.png#lightbox)

You can edit the name, description, and other details in the manifest file required by Microsoft Teams and Microsoft Copilot. The manifest file contains important metadata about your agent, which the client tenant sees when reviewing your agent for use on their tenant.

After you edit the details, select **Availability Options** to export the .ZIP file.

[![Screenshot of the Teams and Microsoft Copilot channel pane, showing the Availability options button.](media/multi-tenant/availability-options.png)](media/analytics-overview/analytics-summary-view-more.png#lightbox)

This action downloads a local .ZIP file to your machine. The .ZIP file has the icon color and manifest files. You can also edit the manifest manually. While the feature is in public preview, makers need to edit the manifest, specifically the `Valid Domains` node. For more information, see [Make your agent available in Teams or Microsoft Copilot](multi-tenant-make-agent-available-teams-microsoft-365-copilot).

## Related information

- [Make your agent available in Teams or Microsoft Copilot](multi-tenant-make-agent-available-teams-microsoft-365-copilot): This article includes documentation on sideloading and publishing to the global Teams Store.
- [Best practices, troubleshooting, and additional information](multi-tenant-best-practices-roadmap): This article includes guidance around the software development lifecycle when building agents, considerations, troubleshooting, and roadmap information.

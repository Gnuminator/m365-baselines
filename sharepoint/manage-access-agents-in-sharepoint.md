---
source: https://learn.microsoft.com/sharepoint/manage-access-agents-in-sharepoint
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XzrUpqN3elDfdzDmSOz0V06fOeg="
last_modified: Sat, 05 Dec 2026 01:34:12 GMT
learn_updated_at: 2026-12-05T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/manage-access-agents-in-sharepoint
sha256: cb65e1080ad939de0597de048a2e5f5d6be3a62796be79e6ecf41d15f9b0e99b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage access to agents in SharePoint - SharePoint in Microsoft 365

Important

Microsoft is upgrading the agent experience (.agent files) in SharePoint to better align with the Microsoft Copilot extensibility ecosystem. By using the new agent experience, agents in SharePoint can be part of the Copilot app home experience and the [Microsoft plugin registry](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/introducing-the-plugin-registry---one-place-to-discover-and-govern-plugins-for-m/4559682).

To learn more, see [Upgrade agents in SharePoint and OneDrive](upgrade-sharepoint-agents).

Agents in SharePoint, powered by AI, help users quickly find information and insights on SharePoint sites, pages, and document libraries. Agents in SharePoint access your organization's data the same way Copilot in other Microsoft 365 apps does, responding to users based on their access permissions to the data. As a SharePoint admin, you can manage users' access to an agent in multiple ways by managing:

- Who can access the agents
- What information the user can access through the agent
- Where agents are available

## Manage who can access the agents

You can manage who can access agents through Copilot license assignment. Or, if your organization has the pay-as-you-go billing set up, you can control who can access agents through the security groups assigned to the billing policy.

### Control user access through licensing

Currently, users with a [Microsoft Copilot license](/en-us/microsoft-365/copilot/microsoft-365-copilot-licensing) can use the agents. You can use the [Microsoft Copilot setup guide](https://admin.microsoft.com/Adminportal/Home?Q=learndocs#/modernonboarding/microsoft365copilotsetupguide) in the Microsoft 365 admin center to assign the required licenses to users. For more information, see [Assign licenses to users in the Microsoft 365 admin center](/en-us/microsoft-365/admin/manage/assign-licenses-to-users) and [Microsoft Copilot requirements](/en-us/microsoft-365/copilot/microsoft-365-copilot-requirements).

Admins can choose to edit the service plans under the Copilot license to specifically allow or block users from using Copilot experiences on SharePoint. Under the [license details page for Microsoft Copilot](https://admin.microsoft.com/Adminportal/Home?#/licensedetailpage/639dec6b-bb19-468b-871c-c5c441c4b0cb) on the Microsoft 365 admin center, admins can turn *'Microsoft Copilot for SharePoint'* on or off on a per-user basis. For example, a user could be allowed to use Microsoft Copilot on Teams but not use any agents on SharePoint alone. However, this change also disables Copilot in OneDrive and on the SharePoint page authoring Copilot for that user.

### Control user access through pay-as-you-go billing

For users who aren't assigned a Microsoft Copilot license, you can control user access to agents through pay-as-you-go billing. Follow the [capabilities and licensing model](/en-us/microsoft-365/copilot/extensibility/prerequisites#agent-capabilities-and-licensing-models) for agents in the Microsoft Copilot app. Update the SharePoint agents feature billing that you've set up for `.agent` files so you can continue using the upgraded agents.

### Control who has access to the agent

When an agent is represented as [`.agent` files](https://support.microsoft.com/office/create-and-edit-an-agent-d16c6ca1-a8e3-4096-af49-67e1cfdddd42#where-agent-file), the permissions on the `.agent` file determine who can access or edit the agent. Only users who can create or access files on a SharePoint site can create or access agents. These agents should be [upgraded](/en-us/sharepoint/upgrade-sharepoint-agents).

The Microsoft 365 admin center provides [governance and lifecycle management capabilities](/en-us/microsoft-agent-365/admin/agent-actions) for agents through the Agent Registry. These capabilities enable administrators to manage agent visibility, access, distribution, and retirement across the tenant.

Note

For users who access and use an agent in SharePoint, the agent's responses depend on each user's permissions to the agent's data sources. For instance, if a user has access to the agent but not to the site or document library it references, the agent's responses for this user don't include content from those restricted sources.

## Manage what information a user can access through the agents

### Use built-in SharePoint features

Agents in SharePoint use SharePoint sites, pages, and document libraries as knowledge sources to respond to the user. You can control a user's access to the information when they use an agent by controlling their access to the site. SharePoint provides many tools to control access to a site:

- Control access to a site that is associated with a [Microsoft 365 Group](/en-us/microsoft-365/solutions/collaboration-governance-overview) by [setting the site as private](https://support.microsoft.com/office/change-a-site-s-title-description-logo-and-site-information-settings-8376034d-d0c7-446e-9178-6ab51c58df42) (team sites only) and controlling group membership.
- Control access to a site that isn't associated with a group by using [site permissions](/en-us/sharepoint/site-permissions).
- Control access by using access governance policies available in the SharePoint admin center and PowerShell.

### Use SharePoint Advanced Management

Currently, to restrict access to a site by Microsoft Copilot, the SharePoint admin can set up a [restricted access control policy](/en-us/sharepoint/restricted-access-control). As a result, all access to the site is restricted to only the group of users specified in the policy. Accordingly, the content from the site is visible in Microsoft Copilot only for this restricted group of users. You can restrict access to individual sites or OneDrive. To learn more about features to prevent oversharing, control access, and enhance your content governance, see [What is SharePoint Advanced Management?](/en-us/sharepoint/advanced-management).

### With Microsoft Purview Data Loss Prevention (DLP)

To prevent selected files from being used by agents, use sensitivity labels along with [Microsoft Purview Data Loss Prevention (DLP)](/en-us/purview/dlp-learn-about-dlp). By creating a DLP custom policy with the **Content contains** &gt; **Sensitivity labels** condition, you can [prevent sharing of sensitive content with external users](/en-us/purview/dlp-create-deploy-policy#scenario-2-block-sharing-of-sensitive-items-via-sharepoint-and-onedrive-in-microsoft-365-with-external-users) and exclude items from being processed. The citations in the response include identified items, but the content of the item isn't used in the response. You can't yet add a sensitivity label directly to the [.agent file](https://support.microsoft.com/office/create-and-edit-an-agent-d16c6ca1-a8e3-4096-af49-67e1cfdddd42#where-agent-file). If you want to govern your `.agent` file by using DLP, use conditions based on the `.agent` extension instead of using sensitivity labels as the condition.

## Manage where agents are available

### Site owner controls in SharePoint

Agents that are `.agent` files should be [upgraded](/en-us/sharepoint/upgrade-sharepoint-agents). These agents don't automatically appear in any list or published location. Users can manually go to `.agent` files to use them, just like how they discover or use Word or Excel files. Site owners can choose one main agent for their site. This agent opens when users select the Agent icon in the global header. For more information, see [Manage agents in SharePoint](https://support.microsoft.com/en-us/office/manage-agents-in-sharepoint-bcab837a-835c-4a1a-8ad4-d53a353c369f).

Once the agent is upgraded, use the [Agent Chat web part](https://support.microsoft.com/sharepoint/pages-in-sharepoint/use-agent-chat-web-part) to place the agent on to a SharePoint page. This gives the site owner much more control over the experience.

### Turn off agents on sites with restricted content discovery

As a SharePoint admin, you can turn off all agent-related features on individual sites by using the [restricted content discovery](/en-us/sharepoint/restricted-content-discovery) feature. Once you flag a site with restricted content discovery, users can't see the Agent icon on the global header of the site. Therefore, they don't have access to use the ready-made agent, create new agents, or add content from that site to any other agents. The restricted content discovery policy leaves site access unchanged but prevents the site's content from being surfaced in Microsoft Copilot or organization-wide search for all users.

### Block agents from being used in Copilot Chat

Tenant admins and AI admins can manage actively used agents in SharePoint in the Microsoft 365 admin center, under the **Agents** section of Microsoft 365 admin center. This experience gives administrators a clear overview of all agents ever used in Copilot Chat, with the ability to view details and block or unblock any agent for use in Microsoft Copilot, all from one place. For more information, see [Manage Copilot agents in the Microsoft 365 admin center](/en-us/microsoft-365/admin/manage/manage-copilot-agents-integrated-apps).

![Agent Inventory](sharepointonline/media/agents-sharepoint/agent-inventory.png)

Note

Currently, blocking a `.agent` file agent only affects its availability in Copilot Chat. It doesn't apply to OneDrive, SharePoint, or Teams. [Upgrade this agent](/en-us/sharepoint/upgrade-sharepoint-agents) to take advantage of the all the governance and lifecycle management capabilities (/microsoft-agent-365/admin/agent-actions) available in the Microsoft 365 admin center.

---
source: https://learn.microsoft.com/microsoft-copilot-studio/admin-share-bots
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "SHLapqpsX6zp42+FGBVikP09q0k="
last_modified: Fri, 04 Dec 2026 02:46:34 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-share-bots
sha256: c9f70047597f0f4dd6d8f211503840ba7df53fe6376f5161245402ad97b91973
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Share agents with other users - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

You can share your agents with others in either of the following ways:

- Grant security groups, or your whole organization, permission to chat with the agent.
- Invite users to collaborate on your agent project. Collaborators always have permission to chat with the agent.

Note

You can only share an agent with users who have a Microsoft Copilot Studio per user license. Users who don't have a license can [sign up for a trial](requirements-licensing-subscriptions).

## Prerequisites

- [User authentication](configuration-end-user-authentication) for the agent is configured to **Authenticate manually**, with **Microsoft Entra ID** as the provider.
- **Require users to sign-in** is turned on, to manage who can chat with the agent in your organization.

## Share an agent for chat

# [Web app](#tab/webApp)
Collaborators with authoring permissions for a shared agent can always chat with it. However, you can also grant users permission to chat with an agent in Copilot Studio without granting them authoring permissions.

To grant users permission to only chat with the agent, you can:

- Share your agent with individual users.
- Share your agent with a security group.
- Share your agent with everyone in your organization.

Note

- When sharing an agent for *chat*, you can't share it with Microsoft 365 groups with `SecurityEnabled` set to false. Learn how to change this setting in [Share an app with Microsoft 365 groups](/en-us/power-apps/maker/canvas-apps/share-app#share-an-app-with-microsoft-365-groups) in the Power Apps documentation.
- If the agent uses a connector or agent flow that requires users to create their own connection, the users should have the **End user access** permissions.

Important

Sharing Copilot Studio agents that have connections to external services such as Azure Databricks Genie can be challenging because connections are tied to the identity of each individual agent user. This behavior explains why an agent might work for you but not for other users.

To address this behavior, use one of the following approaches:

- Use a *service principal* for authentication, if supported.
- Configure *environment-level connections* so the agent runs using a shared, non user-specific identity.
- Require users to *authenticate individually* when OAuth-based authentication is required.

### Share an agent with security groups

Share an agent with security groups so their members can chat with it.

1. Open the agent you want to share in Copilot Studio.
2. On the top menu bar, select the three dots (**…**), and then select **Share**.
3. Enter the name of every security group that you want to share the agent with.
4. Review the permissions for each security group.
5. If you want to let users know you shared the agent with them, select the three dots (**…**) at the top of the sharing screen, select **Use Classic Sharing**, and then select **Send an email invitation to new users** at the bottom of the screen.

    Note

    Users can only receive an email invitation if their security group has email enabled. Alternatively, select **Copy link** and then share the link directly with the users to inform them that they can now chat with your agent.
6. Select **Share** to share the agent with the security groups you specified.

### Share an agent with everyone in the organization

You can share your agent so that everyone in the same organization as the agent can chat with it.

1. Open the agent you want to share in Copilot Studio.
2. On the top menu bar, select the three dots (**…**), and then select **Share**.
3. Select **Everyone in &lt;OrganizationName&gt;** (where *&lt;OrganizationName&gt;* is your organization's name).
4. Select **User - can use the agent**.

    Note

    Copilot Studio doesn't send email invitations to everyone in an organization. To inform users that they can now chat with your agent, select **Copy link** and then share the link directly with the users.
5. Select **Share** to share the agent with everyone in the organization.

# [Teams app](#tab/teamsApp)
Share your agent with other users so they can chat with the agent or collaborate to author it.

A user can always chat with an agent if the user created the agent in the same team. You can also share agents with users outside of a team.

### Share an agent with security groups

Share an agent with security groups so their members can chat with it.

1. Open the agent you want to share in Copilot Studio for Teams.
2. Select **Share** at the top of the **Overview** page.
3. Enter the security group name that you want to share the agent with.

    Note

    You can only share an agent with security groups. You can't share with individual users directly.

    You can manage individual user access by adding or removing users from the security group.

    Learn more about [security groups](/en-us/graph/api/resources/groups-overview#security-groups-and-mail-enabled-security-groups) in the Microsoft Graph documentation.
4. Review the security group's permissions.
5. If you want to let users know you shared the agent with them, select the three dots (**…**) at the top of the sharing screen, select **Use Classic Sharing**, and then select **Send an email invitation to new users** at the bottom of the screen.

    Note

    Users can only receive an email invitation if their security group has email enabled. Alternatively, select **Copy link** and then share the link directly with the users to inform them that they can now chat with your agent.
6. Select **Share** to share the agent with the security group you specified.

### Share an agent with everyone in the organization

You can share your agent so that everyone in the same organization as the agent can chat with it.

1. Open the agent you want to share in Copilot Studio for Teams.
2. Select **Share** at the top of the **Overview** page.
3. Select **Everyone in &lt;OrganizationName&gt;** (where *&lt;OrganizationName&gt;* is your organization's name).
4. Select **User - can use the chatbot**.

    Note

    Copilot Studio doesn't send email invitations to everyone in an organization. To inform users that they can now install the agent in Microsoft Teams and chat with it, select **Copy link** and then share the link directly with the users.
5. Select **Share** to share the agent with everyone in the organization.

---

## Share an agent for collaborative authoring

# [Web app](#tab/webApp)
When you share an agent with others for *collaborative authoring,* you give them permission to view, edit, configure, share, and publish the agent. They can't delete the agent. You can only share agents for collaborative authoring with individual users in your organization. These users can be in different Power Platform environments, as long as they belong to your organization.

Important

- Sharing for collaborative authoring isn't a simple share operation: the coauthors must have the **Environment Maker** Dataverse security role. If a potential coauthor doesn't yet have this role, you must have the **System Administrator** Dataverse security role so that Copilot Studio can assign the required role to that person on your behalf. If you and your potential coauthor don't have the required security roles, ask your system administrator for assistance.
- If a user isn't already a member of the environment for the shared agent, it can take up to 10 minutes before the agent becomes available in Copilot Studio for this user.
- Giving a user **Editor** access to an agent doesn't give them access to AI Builder prompts used by the agent's tools. To give the editor access, [share the prompt](share-your-prompt) with them as a **User** or **Co-owner**. Alternatively, ask an environment administrator to grant them a Dataverse security role with **Read** permission on the **AI Model** table at an access level that covers the prompt's specific AI Model record.

1. Open the agent you want to share in Copilot Studio.
2. On the top menu bar, select the three dots (**…**), and then select **Share**.
3. Enter the name or email address of each user that you want to share the agent with.
4. Review the permissions for each user.
5. If you want to let the collaborators know you shared the agent with them, select the three dots at the top of the sharing screen (**…**), select **Use Classic Sharing**, and then select **Send an email invitation to new users** at the bottom of the screen.

    Note

    Users can only receive an email invitation if their security group has email enabled. Alternatively, select **Copy link** and then share the link directly with the users to inform them that they can now chat with your agent.
6. Select **Share** to share the agent with the users you specified.

# [Teams app](#tab/teamsApp)
You can always collaborate with others when building agents in the Copilot Studio app for Teams. This collaboration means other members of your team can make changes, and you can see who else is editing a topic.

Your [Microsoft Teams roles](/en-us/microsoftteams/assign-roles-permissions) determine your permissions in the team where you create an agent:

- Team Owners can create, view, edit, and configure all agents in teams they own.
- Team Members can create, edit, and configure their own agents. They can view the other team members' agents.

Note

If you're an owner for a Microsoft Entra ID group associated with a team, without being a member of that team, you might not be able to see the team in the Power Apps and Copilot Studio apps in Microsoft Teams. To resolve this problem, add yourself to the team. It can take a few minutes before the team becomes visible to you.

To share an agent with other users for collaboration, [add them to your team](https://support.microsoft.com/office/add-members-to-a-team-in-teams-aff2249d-b456-4bc3-81e7-52327b6b38e9). It can take up to 15 minutes before a new team member sees the team in the Copilot Studio app for Teams.

When you select the **Agents** tab on the top menu bar, you see a list of your teams. Select a team to see the agents in that team.

Tip

**My agents** shows all the agents you created and is an easy way for you to find your agent across multiple teams. You can find agents created by other team members by selecting the team.

Select the name of an agent to open it for editing.

If you select the check mark next to the name of an agent, a secondary menu bar appears. From this menu bar, you can go straight to the **Topics** or **Analytics** page for your agent. You can also select **Edit** to go to the **Overview** page.

If you select the three dots (**…**) next to the name of an agent, you can select **Edit** to go to the **Overview** page, or go to the **Topics** or **Analytics** pages.

If you rename, restore, or delete a team, it can take up to two hours for the changes to be reflected in the Copilot Studio app.

---

## Share an agent's analytics

Use the *Analytics Viewer* role in Copilot Studio to provide analysts and stakeholders with read-only access to an agent's analytics, without allowing changes to the agent.

Important

As an agent owner, you can only share the Analytics viewer role with individuals and not with groups of users.

### What is the Analytics Viewer role?

The Analytics Viewer role is a sharing role that grants access to the **Analytics** page for a specific agent.

Users who are assigned this role:

- Can view the agent's **Analytics** page and its metrics.
- Open the agent directly on the **Analytics** page.
- Can't edit or share the agent.
- Can't access topics, actions, settings, testing tools, or publishing.

### Why use this role?

The Analytics Viewer role helps resolve a common challenge for agent makers: giving analysts and stakeholders access to analytics insights without granting editing permissions. With this role, you can:

- Share performance insights with analysts and business stakeholders.
- Avoid exporting and manually distributing analytics data.
- Maintain governance over production agents.
- Enable faster, data-driven decision-making with direct access to metrics.

### Share an agent and assign the Analytics Viewer role

Important

You must be an agent owner to share an agent and assign the Analytics Viewer role.

To grant Analytics Viewer access:

1. Open the agent in Copilot Studio.
2. Select the three dots (**…**) next to **Test**, and then select **Share**.
3. In the **Share agent** pane, add the user you want to share your agent with, or select an existing user.
4. Select **Analytics viewer**.
5. Select **Share**.

![Screenshot of the Share agent pane granting Analytics Viewer access to a user.](media/admin-share-bots/share-analytics-viewer.png)

A significant part of the insight from the **Analytics** page comes from the ability to drill down into the data behind each metric. For example, on the **Analytics** page, you can select a response quality value in the **Generated answer rate and quality** chart. The agent then shows a list of user questions that contributed to that metric.

All drill-downs to information from the conversation transcript on the **Analytics** page require additional permissions. To have access to these drill-downs, users must have both:

- The Analytics Viewer sharing role in Copilot Studio.
- The Bot Transcript Viewer security role for Microsoft Dataverse, where transcript data is stored.

The Analytics Viewer role provides access to an agent's **Analytics** page, while the Bot Transcript Viewer security role enables access to session-level data and transcripts. The Bot Transcript Viewer security role is assigned at the environment level in the Power Platform admin center. Learn more about [enabling this security role](admin-transcript-controls#configure-transcript-settings-for-a-single-environment) in your single or group environment.

## Share an agent's evaluations

Use the *Agent Viewer* role in Copilot Studio to give evaluators access to an agent's evaluations without letting them change the agent.

### What is the agent viewer role?

The agent viewer role is a sharing role that grants access to the **Evaluation** page for a specific agent. Users with this role can view and run evaluations without access to the agent itself.

### Why use this role?

The agent viewer role lets agent owners include subject matter experts, quality reviewers, and other stakeholders in testing without giving them permission to the agent. Evaluators review agent performance and run repeatable tests, while agent owners keep control of the agent's content and configuration.

Users with the agent viewer role can:

- View and run evaluation test sets from other makers.
- Rename, cancel, and delete evaluations.

### Share an agent and assign the agent viewer role

Important

You must be an agent owner to share an agent and assign the agent viewer role.

To grant agent viewer access:

1. Open the agent and select the three dots (**...**) &gt; **Share**.
2. Under **New users and app identities**, add a user or group, or select an existing user from the list.
3. Under **Has permissions for this agent as**, select **Agent viewer** from the role list.
4. Select **Share**.

## Collaborate on agents

After you share an agent with other users, they can all edit its topics.

On the **Topics** page, the **Editing** column shows who's working on topics. Select a person's icon to quickly chat with them in Teams or send them an email.

This information helps prevent conflicts when multiple authors work on the same topic.

Note

The list of authors in the **Editing** column refreshes only when the page loads.

When you open a topic for editing, icons at the top of the authoring canvas also show who's currently working on this topic.

If an author doesn't make any changes to the topic, disconnects their computer, or closes the browser window, they're considered to have abandoned the topic. After 30 minutes of inactivity, the user isn't identified as editing the topic.

Occasionally, multiple authors make changes to a topic and attempt to save their changes concurrently. For example, you might open and start editing a topic. Your coworker opens the same topic, makes a small change, and saves it. Then, when you finish editing the topic and attempt to save it, Copilot Studio detects a conflict. When a conflict happens, Copilot Studio prevents you from overwriting your coworker's changes by offering you two options:

- Select **Discard changes** to reload your agent with the latest changes (discarding your work).
- Select **Save copy** to save a copy of the topic (keeping your changes in a copy of the topic).

If you save your changes as a new topic, you can then review your coworker's changes, merge the two topics, and delete the copy when you're done.

## Stop sharing an agent

# [Web app](#tab/webApp)
You can stop sharing an agent with individual users, a security group, or everyone in your organization.

### Stop sharing with security groups

1. On the top menu bar, select the three dots (**…**) and then select **Update**. (If you're using the classic sharing panel, select **Share**.)
2. Select the **X** icon next to each security group you want to stop sharing the agent with.
3. Select **Share** to stop sharing the agent with these security groups.

### Stop sharing with everyone in the organization

1. On the top menu bar, select the three dots (**…**), and then select **Share**.
2. Select **Everyone in &lt;OrganizationName&gt;** (where *&lt;OrganizationName&gt;* is your organization's name).
3. Select **None**.
4. Select **Share** to stop sharing the agent with everyone in the organization.

### Stop sharing an agent with individual users

You can stop sharing an agent with a user. Any shared user can stop the agent from being shared with other users, except for the owner. Owners always have access to their agents.

1. On the top menu bar, select the three dots (**…**), and then select **Share**.
2. Select the **X** icon next to each user you want to stop sharing the agent with.
3. Select **Share** to stop sharing the agent with these users.

# [Teams app](#tab/teamsApp)
You can stop sharing an agent with security groups or everyone in your organization.

Note

When you stop sharing an agent, affected users can't access the agent after their current conversation times out (after 30 minutes of idle time).

### Stop sharing with security groups

1. Select **Share** at the top of the **Overview** page.
2. Select the **X** icon next to each security group you want to stop sharing the agent with.
3. Select **Share** to stop sharing the agent with these security groups.

### Stop sharing with everyone in the organization

1. Select **Share** at the top of the **Overview** page.
2. Select **Everyone in &lt;OrganizationName&gt;** (where *&lt;OrganizationName&gt;* is your organization's name).
3. Select **None**.
4. Select **Share** to stop sharing the agent with everyone in the organization.

---

## Share Power Automate flows used in an agent

You can [add actions to an agent using flows in Power Automate](advanced-flow). However, sharing an agent doesn't automatically share the flows in the agent.

Users who don't have access to flows in a shared agent can still run these flows by using the Test panel in Copilot Studio.

Test your agents to make sure users who chat with them have the required permissions to run the [Power Automate flows](advanced-flow).

To let other users edit or add flows, you must share them in Power Automate. You can open flows directly from the topic where the flow is used.

1. Select **View flow details** to go to the flow's details page in Power Automate.

    ![Highlight of the view flow details on a flow in a topic.](media/admin-share-bots/sharing-view-flow-details.png)
2. Select **Edit** in the **Owners** section.

    ![Select the Edit link.](media/admin-share-bots/sharing-flow-owners.png)
3. Enter the name or email address of the user you want to give editing permissions to.

## Assign environment security roles

If you're a **System Administrator**, you can assign and manage environment security roles when sharing an agent.

Users must have the **ChatBotReaders** privilege to chat with agents in an environment. The **Environment Maker** security role includes this privilege, which is why it's assigned when you share an agent with users who don't have sufficient permissions.

Administrators can also create custom security roles with the **ChatBotReaders** privilege and assign them to users before sharing agents.

The **Environment security roles** section appears when you share an agent and only if you're a **System Administrator**. It lets you share agents with users who don't have sufficient environment permissions to use Copilot Studio.

You must be a **System Administrator** of the environment where the agent is located to view and add security roles.

Note

You can only *assign* security roles when sharing an agent. You can't remove security roles when sharing. For full security role management, use the [Power Platform admin center](/en-us/power-platform/admin/create-users-assign-online-security-roles#assign-a-security-role-to-a-user).

Learn more about [security roles](/en-us/power-platform/admin/security-roles-privileges) and [predefined security roles](/en-us/power-platform/admin/database-security#predefined-security-roles) in the Power Platform admin documentation.

### Assign the Environment Maker security role during agent sharing

When sharing an agent, if a user doesn't have sufficient permissions to use Copilot Studio in the environment, you're notified that the **Environment Maker** security role is assigned to the user so they can use the agent.

### Assign the Bot Transcript Viewer security role during agent sharing

When sharing an agent, you can assign the **Bot Transcript Viewer** security role to users who don't have conversation transcript access.

Depending on the content and target audience of the agent, consider granting transcript access only to users who have the appropriate privacy training.

Important

Environment security roles determine conversation transcript access. Users with the **Bot Transcript Viewer** security role can access conversation transcripts for all agents that they create or that are shared with them in the environment.

By default, only admins have the **Bot Transcript Viewer** role. To control which users can view conversation transcripts, [create a new environment for your agents](environments-first-run-experience#create-a-new-environment-for-your-agents).

### Insufficient environment permissions

Users in an environment need the **Environment Maker** security role before you can share an agent with them.

A system administrator for the environment must assign the **Environment Maker** security role to a user before you share an agent with them. If you have the **System Administrator** security role, you can assign the Environment Maker role to users when you share agents.

Learn more about [security roles](/en-us/power-platform/admin/security-roles-privileges) and [predefined security roles](/en-us/power-platform/admin/database-security#predefined-security-roles).

### Manage security roles

You can [manage environment security roles at the Power Platform admin center](/en-us/power-platform/admin/database-security#assign-security-roles-to-users-in-an-environment-that-has-a-common-data-service-database).

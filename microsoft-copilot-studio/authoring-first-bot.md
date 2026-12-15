---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-first-bot
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "sVEM/3IVehpMbSa5502gle57Bys="
last_modified: Fri, 04 Dec 2026 02:33:13 GMT
learn_updated_at: 2026-09-01T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-first-bot
sha256: 7305e1653d895e26f7a5ca217794d9f430ad2378945d85763d75d18d4b8dd253
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create and delete agents - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

In Copilot Studio, you can easily create agents powered by the standard harness by describing what you want your agent to do, in your own words.

For steps to create your first agent, see [Quickstart: Create and deploy an agent](fundamentals-get-started).

## Create an agent

1. Sign in to [Copilot Studio](https://copilotstudio.microsoft.com/).
2. Turn off **New experience** and select **Submit** to dismiss the **Feedback** panel. The **Home** page for agents powered by the standard harness appears.
3. Switch to the environment you want, if needed.
4. Optionally, change the primary language, solution, and schema name for your agent.
5. On the **Home** page or on the **Agents** page, enter a brief description of what you want your agent to do. The description can have up to 1,024 characters.

    Note

    The option to create an agent in natural language isn't available if you're in a sovereign cloud or if your admin turned off cross-geo checks.

    Alternatively, use one of the following options:

    - On the **Home** page, select **Agent** under **Start building form scratch**.
    - On the **Agents** page, select **Create blank agent**, enter a name for the agent, optionally select **Advanced settings** to change the primary language, solution, and schema name for your agent, and select **Create**.

    The **Overview** page for your agent appears.

    If you start with a description in your own words, the AI generates the name, description, and instructions for your agent. In addition, the AI suggests triggers and channels, knowledge sources, and tools. You can ignore, accept, or dismiss these suggestions. They don't persist beyond the current session.
6. Review the suggestions and provide feedback if you want.
7. Once Copilot Studio finishes provisioning your agent, configure its basic features.
8. Depending on your agent's purposes, you can:

    - [Change your agent's primary AI model](authoring-select-agent-model)
    - [Add triggers](authoring-triggers-about)
    - [Add knowledge sources](knowledge-copilot-studio)
    - [Add tools](add-tools-custom-agent)
    - [Add other agents](authoring-add-other-agents)
    - [Add topics](authoring-create-edit-topics)
    - [Add suggested prompts](configure-starter-prompts)
9. [Test your agent](authoring-test-bot) and improve it.

Note

Copilot Studio automatically configures agents you create for Microsoft Entra ID authentication. You can also configure single sign-on (SSO) so your users don't need to sign in manually. Learn more in [Configure single sign-on with Microsoft Entra ID](configure-sso).

### Edit your agent's basic features

After you create an agent, you can change its name, description, and instructions. You can also make it unique by adding a distinctive icon.

Note

- The name can have up to 42 characters and can't include angle brackets (`<` and `>`).
- The description can have up to 1,024 characters.
- The instructions can have up to 8,000 characters.
- The image file for the agent icon must be in PNG format and less than 72 KB in size, with a maximum resolution of 192 × 192 pixels.

#### Rename your agent and edit its description

1. In the **Details** section of the **Overview** page, select **Edit**.
2. Enter the name you want.
3. Edit the description if desired.
4. Select **Save**.

#### Edit the instructions for your agent

1. In the **Instruction** section of the **Overview** page, select **Edit**.
2. Refine the instructions as desired. Remember, editing the instructions changes how your agent engages with users. Make sure to test your changes.
3. Select **Save**.

#### Make your agent unique with a distinctive icon

1. Select the agent icon in the top bar.
2. Select **Change icon**.
3. Choose an image from your device.
4. Select **Save**.

### Review suggestions and provide feedback

- Select **Add** next to any suggestion you want to accept.
- Select **Dismiss** next to any suggestion you want to refuse, and optionally provide feedback:

    1. Select the thumb down ![](media/authoring-first-bot/icon-thumb-down.png) icon. A feedback panel appears.
    2. Enter your comments.
    3. Select **Yes, share** if you agree to share context data with Microsoft. Otherwise, select **No, don't share**.
    4. Select **Submit**.

### Change the primary language, solution, and schema name

Important

You can't change the primary language of an agent after creating the agent. However, you can [change the region](authoring-language-support#change-the-region-for-an-agents-primary-language) for the agent's primary language, if available. You can also [add secondary languages](multilingual).

1. Select the gear ![](media/authoring-first-bot/icon-gear-18-pixels.png) icon in the description box.
2. In **Agent settings**, select the primary language you want for your agent.
3. Under **Advanced settings**:

    1. Select the desired [solution](authoring-solutions-overview), if applicable.
    2. Replace the default schema name with a more distinctive name, if desired. You can't change the first part of the schema name here: the selected solution determines this prefix.
4. Select **Update**.

## Delete an agent

# [Web app](#tab/webApp)
You can delete agents to remove them from your environment.

1. Go to the **Agents** page.
2. Select the agent you want to delete.
3. On the top menu bar, select the three dots (**…**) next to **Settings**, and select **Delete**. Copilot Studio prompts you to confirm your intention.
4. Enter the agent's name and select **Delete agent**. After a few minutes, all data associated with the agent is deleted permanently.

Note

If your license is expired, you can delete your agents by selecting **Permanently delete your agents**.

# [Teams app](#tab/teamsApp)
You can delete classic chatbots from the Microsoft Copilot Studio app for Teams.

1. Open the chatbot you want to delete.
2. Under **Settings**, select **Details**.
3. Select **Delete**.
4. Confirm your intention by entering the chatbot's name.

---

## Known issues

When you create or delete agents, you might encounter the following issues.

### Insufficient permissions for the selected environment

When you create an agent, you might see this error: "You don't have permissions to any environments, Get access from an administrator." To resolve the error, [create a new environment](environments-first-run-experience). Use that environment to create your agent again.

Learn more in [Understand error codes](/en-us/troubleshoot/power-platform/copilot-studio/authoring/error-codes).

### Conditional Access policy prevents agent deletion

If your organization uses [Microsoft Entra Conditional Access policies](/en-us/entra/identity/conditional-access/overview), deleting an agent might fail. When Copilot Studio deletes an agent, it removes several resources provisioned in your tenant, such as app registration and service principals. Conditional Access policies can block these operations. If agent deletion fails, you might need to manually remove the affected resources from your tenant.

Learn more in [Agent identities and authentication in Copilot Studio](govern-agents-identities-overview).

## Related information

[FAQ for the agent creation from natural language experience](faqs-agent-creation)

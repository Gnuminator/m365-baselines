---
source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-add-event-trigger
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aDg/ZKZPcSlzOW6A+3fdgfM6E9Q="
last_modified: Fri, 04 Dec 2026 03:19:29 GMT
learn_updated_at: 2026-11-18T19:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-add-event-trigger
sha256: 7727183d4cefaec3d732c7385f88c3b76e45822311fd98de310a583cdf6e8833
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add triggers to an agent (Microsoft Copilot) (preview) - Microsoft Copilot Studio

[This article is prerelease documentation and is subject to change.]

Use triggers to create autonomous agents powered by the Microsoft Copilot harness. Autonomous agents run when an event occurs in a connected service. For example, an agent can respond when an item is created in SharePoint, an email arrives, or a scheduled time occurs.

The trigger sends event details to the agent. Your agent's instructions and tools determine what the agent does with those details.

Note

The harness used to build this agent uses usage-based billing. Using, building, testing, and evaluating agents might consume Copilot Credits. Learn more in [Overview of usage-based billing](billing-credit-overview).

[This article is prerelease documentation and is subject to change.]

## Before you add a trigger

Before you add a trigger:

- Add the tools the agent needs to complete its task. Learn more in [Add a tool to an agent](add-tools-custom-agent).
- Write agent instructions that tell the agent how to handle the event details and when to use each tool. Learn more in [Configure agent details and instructions](authoring-instructions).

## Add and configure a trigger

1. Open the agent in Copilot Studio.
2. Select **Triggers**.

    [![Screenshot of the agent configuration panel in Copilot Studio with the Triggers section highlighted, showing triggers such as Chat with the agent and New email.](media/authoring-add-event-trigger/trigger-components-panel-small.png)](media/authoring-add-event-trigger/trigger-components-panel-big.png#lightbox)
3. Select the trigger.
4. Configure the trigger:

    1. Configure the connection used for the trigger. If you see a green checkmark, your connection is working. If you don't see a green checkmark, select the account, then choose a different account or create a new connection.

        [![Screenshot of the New email trigger panel with the Office 365 Outlook connection highlighted, showing a warning icon instead of a green checkmark.](media/authoring-add-event-trigger/trigger-connection.png)](media/authoring-add-event-trigger/trigger-connection.png#lightbox)

        Note

        Some triggers, such as Recurrence and Copilot and Teams triggers, don't require a connection verification.
    2. Optionally, add extra instructions you want to send to your agent for this trigger. This step is particularly important when you have multiple triggers in your agent and each trigger drives the agent execution differently.
    3. Configure the **Trigger options** that determine when the agent should be invoked when the trigger event is picked up.
    4. If you're sharing this agent with others to use, choose which options users can or can't configure themselves by turning on or off **Editable by user** for each option.

        [![Screenshot of New email trigger options with Folder, To, CC, and To or CC fields, and Editable by user toggles turned on and highlighted.](media/authoring-add-event-trigger/trigger-options.png)](media/authoring-add-event-trigger/trigger-options.png#lightbox)
    5. Expand **Advanced parameters** to configure any advanced parameters you need.
    6. Under **Runs in**, choose whether each run of the trigger starts a new conversation:

        - **New chat each run**: Each time the trigger fires, the agent starts a new conversation that doesn't include context from earlier runs. Use this option for independent events, such as handling each new email on its own.
        - **Same session**: Each run of this trigger continues in the same conversation, so the agent can use context from earlier runs of the trigger. Use this option for ongoing work that builds on earlier runs. Each trigger that uses this option has its own conversation. New triggers use **Same session** by default.

        Changes to **Runs in** take effect when you publish the agent. If you switch a trigger to **New chat each run** and later switch it back to **Same session**, later runs start a new conversation instead of continuing the earlier one.
5. Select **Add trigger**.

## Test and publish the agent

Test every trigger before you publish the agent.

1. Test a trigger by selecting the **testing flask** ( ![](media/authoring-add-event-trigger/testing-flask.png) ) button. To get to the button, either:

    - Select the trigger from the **Build** tab.
    - Open the **Preview** tab.
2. Do one of the following:

    - Select **Start listening** for the first test. Generate an event that matches the trigger configuration, such as sending an email or creating a SharePoint item. Your agent waits for the trigger event to occur, and reacts as a test. Based on the results, modify your agent's instructions, tools, trigger customization, or message to match your needs.
    - Choose a previous trigger event (last email, file, and so on) from the **Test with previous trigger events** list. This action invokes the agent with that trigger event.

## Publish and activate an autonomous agent

The agent doesn't run autonomously until you publish it. Republish the agent after you change a trigger, its instructions, or its tools. Updating an agent prompts users to accept the new changes.

1. Select **Publish** to update the latest version of the agent with the trigger.
2. After publishing, use the success dialog to choose who you want to use the agent:

    - **Activate for myself**: Only you, the maker, can use the agent, using your own maker credentials.
    - **Share with others**: Allow other users use the agent, with their own credentials. You also need to [share](authoring-share-agent) the agent with those users.

    [![Screenshot of the 'Your agent is published' dialog with Activate this agent for me and Share with others options.](media/authoring-add-event-trigger/activate-agent.png)](media/authoring-add-event-trigger/activate-agent.png#lightbox)

### Activate for me

Note

Autonomous agent usage is billed according to Copilot Studio [billing rates](billing-credit-overview).

**Activate for me** takes you to **Agent management**, where you turn on the agent. After you turn on the agent, your agent starts running on your behalf.

You can also access **Agent management** and activate your autonomous agent from the link under the agent name.

### Share with others

To let people use an autonomous agent with their own credentials, configure its triggers and tools for user authentication, and then share the published agent. Recipients complete any required connections and can edit only the trigger options that you allow.

Note

Each end user's autonomous agent usage is totaled and billed through the underlying environment where the agent is hosted. Learn more in [Overview of billing for agents powered by the Microsoft Copilot harness](billing-credit-overview).

Learn more in [Share an autonomous agent](authoring-share-agent). For instructions for end users setting up a shared agent, go to [Set up a shared autonomous agent](end-user-manage-shared-agent).

## Related information

- [Configure agent details and instructions](authoring-instructions)
- [Add a tool to an agent](add-tools-custom-agent)
- [Publish an agent](publication-publish-agent)
- [Share an agent](authoring-share-agent)
- [Share agents with other users and makers](authoring-share-agent)

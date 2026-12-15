---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-topic-management
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vhrE8nHomYRq0sacLb41q5YW9yI="
last_modified: Fri, 04 Dec 2026 02:30:30 GMT
learn_updated_at: 2026-08-19T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-topic-management
sha256: d297a7beaedf2ea0d53ba2b32a8e2cfbd5b2ff8ed5a9412351ff20a4202a13bf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage topics - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

There are many ways you can manage your topics. Copilot Studio includes a topic checker that lets you know if there are errors in your topics. You can turn topics on or off so they don't appear to people chatting with your agent. You can also duplicate topics to make it easier to create new ones.

## View topic errors

# [Web app](#tab/webApp)
When you save a topic, Copilot Studio reports any issues in the topic.

- Errors stop your agent from working. You must fix them before you can publish your agent.
- Warnings don't stop your agent from working, but might cause some topics not to work as expected. You should fix warnings when you see them.

On the **Topics** page, you can see if a topic has errors, and the number of errors, in the **Errors** column. This page only shows errors because, unlike warnings, errors prevent your agent from working.

1. Open your topic from the **Topics** page.
2. Select **Topic checker** on the toolbar.

    The **Topic checker** panel appears, reporting errors and warnings for your topic.
3. Select an error to go directly to the node that contains the error.

# [Teams plan](#tab/teamsPlan)
When you save a topic, you're notified if there are errors or warnings. Warnings don't stop the agent from working, but can cause individual topics to not work as expected, so you should fix them when you see them. Errors prevent the agent from working and must be fixed before you can publish it.

You can see if there are errors in a topic in the **Errors** column of the **Topics** page.

Select the error count to open the authoring canvas to go to the error location. Select **Topic checker** to see a list of the errors. Selecting each error goes directly to the error.

There are four types of errors that appear in the topic checker and in the authoring canvas:

- *Node*: The entire node is incorrect and highlighted red.
- *Field*: The field is likely missing required data and highlighted red.
- *Expression*: The expression might be invalid and is highlighted red.
- *Variable deletion*: A variable in a topic was deleted and the error is highlighted red wherever the variable is used. A deleted variable causes the variable to become "orphaned" and must be removed or replaced.

---

## Turn a topic on or off

Topics can have a status of **On** or **Off** to indicate whether they can be used or triggered in an agent conversation. By default, new topics are created with their status set to **On**.

To change the status of a topic, go to the **Topics** page, and use the toggle for the desired topic.

When a topic is **On**, it triggers as expected. Topics get triggered as a result of its trigger phrases or when another topic redirects to it.

When a topic is **Off**:

- The topic icon ![](media/authoring-topic-management/icon-topic-off-20px.png) turns gray with an indicator.
- The topic doesn't trigger at all.
- The topic doesn't trigger when trigger phrases are used in a conversation or if another topic redirects to it.
- The topic checker identifies an error if another topic redirects to the **Off** topic.
- When you publish an agent, all topics are published, whether they're **On** or **Off**.

Tip

Turn a topic **Off** to work on it in a draft state. Leave its status at **Off** while publishing changes to other topics that are ready to go live.

## Copy a topic

After you create a few topics, you can use a previous topic as a baseline when creating new topics.

In the **Topics** page, select the three dots (**…**) next to your topic name, then select **Make a copy**.

This duplicates the selected topic with *(Copy)* added to the name. All the topic content, such as the description, trigger phrases, and the entire conversation, is copied over to the new topic.

To prevent confusion with the original topic, which has the same trigger phrases, consider turning **Off** the new topic.

When you're done editing the new topic, turn it **On** to [test it](authoring-test-bot). When it's ready, publish the new topic.

There's no limit to the number of times you can copy a topic. Each topic has its own internal ID.

## Rename a topic

You can use the authoring canvas toolbar to quickly rename a topic. In the toolbar, select **Topics**, then select the topic name in the list. On the topic page, select the topic name, type a new name and then press Enter.

Important

Avoid using periods (`.`) in your topic names. It isn't possible to export a solution that contains an agent with periods in the name of any of its topics.

## Redirect to another topic

To shift the conversation from a topic to another one without starting over, add a **Redirect** node. When the conversation reaches the end of the destination topic, it resumes in the originating topic by default. You can insert more nodes after the **Redirect** node as desired.

1. Select the **Add node** icon ![](media/authoring-topic-management/icon-add-node-20px.png) under the node after which you want the transition to occur, point to **Topic management** and select **Go to another topic**.
2. Select the desired destination topic from the list.
3. [Pass variables between topics](authoring-variables#pass-variables-between-topics) if needed. If the topic you're redirecting to requires input variables or is expected to return output variables to the originating topic, enter or select a value for each one.
4. Save your topic, and then use the **Test agent** pane to confirm that your agent successfully calls the destination topic.

## Conversation state considerations for re‑invoking topics

If your topic includes preview cards, confirmation prompts, and connector actions (such as creating an Azure DevOps work item), it isn't re-entrant within the same conversation. The first run completes as expected, but if you're redirected to the start of the same topic, the agent orchestrator reuses the existing dialog state and might treat prior confirmation steps as already completed. As a result, execution can stop after the preview.

Clearing variables or redirecting to the start node doesn't reset this state. Duplicating the topic creates a fresh dialog context, but this approach doesn't scale for repeated executions. To work around this limitation:

- Split the flow into two topics:
    - Use a **parent (loop)** topic to ask whether the user wants to create another work item.
    - Use a **child (execution)** topic to handle data collection, preview, confirmation, and Azure DevOps work item creation.
- Redirect between topics to reliably reset conversation state.

This pattern allows users to create multiple work items within a single conversation without issues.

## End the current topic or all topics

By default, a redirected conversation returns to the originating topic at the end of the called topic. To exit a topic, or to end the conversation, use the **End current topic** node or the **End all topics** node.

- An **End current topic** node ends the current topic. If the current topic is called from another topic, the conversation returns to the original topic immediately. A common use of this node is in a condition branch. One branch exits the topic early, while another branch continues the current topic.
- An **End all topics** node ends all active topics immediately. Your agent considers the next message from the user as the first message in a new conversation.

    To let the user know that the conversation is over, add an **End Conversation** node *before* the **End all topics** node.

Many of the system topics use these nodes to control how conversations end or start over. Learn how to [use system topics](authoring-system-topics).

Tip

The **End all topics** node doesn't clear or reset any global variables. To clear global variables, use a **Clear all variables** node first. You can see an example of this in the system topic called [Reset Conversation](authoring-system-topics#reset-conversation) in Copilot Studio.

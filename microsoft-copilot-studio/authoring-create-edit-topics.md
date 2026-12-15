---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-create-edit-topics
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jkKxSXiggm76QA5TafupwavTa5E="
last_modified: Fri, 04 Dec 2026 02:31:39 GMT
learn_updated_at: 2026-11-18T01:08:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-create-edit-topics
sha256: c88a008314ae31e4f3be268bbca11f477ecde3bcb199a2c9a910eb42bd614d45
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create and edit topics - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

In Copilot Studio, a topic defines how an agent conversation progresses.

To author topics, you can [describe what you want and have AI create the topic for you](nlu-authoring), or create topics from scratch.

Learn more in [Quotas and limits](requirements-quotas).

## Selecting the right topic to respond to a user

To determine how to respond to users, agents powered by the standard harness use either [generative orchestration](advanced-generative-actions) or classic orchestration.

With *generative orchestration,* an agent answers user queries or responds to event triggers by selecting the most appropriate combination of topics, tools, and knowledge. Each topic has a description that informs the agent of its purpose. Learn more about [authoring descriptions](advanced-generative-actions#authoring-descriptions).

In agents configured to use *classic orchestration,* each topic has a set of *trigger phrases*—phrases, keywords, and questions that a customer is likely to use for queries related to a specific issue. These agents use natural language understanding, the customer's message, and the topic's trigger phrases to find the best topic. The customer input doesn't need to exactly match a topic trigger phrase to trigger the topic. For example, a topic about store hours might have the trigger phrase "check store hours." If a customer enters "see store opening hours," this phrase triggers your store hours topic. Learn more in [Design effective trigger phrases](guidance/trigger-phrases-best-practices).

## Topics in Copilot Studio

In Copilot Studio, a *topic* represents a portion of a conversation between a user and an agent. You define topics on an *authoring canvas.* A topic contains one or more *nodes,* which together determine the conversational paths that the topic can take. Each node performs an action, such as sending a message or asking a question.

# [Web app](#tab/webApp)
An agent has two types of topics: *system* and *custom* topics. Every new agent starts with a set of predefined system and custom topics.

- System topics support essential behaviors, such as a request to speak to a person or end the conversation.

    - You can't create system topics.
    - You can't delete system topics, but you can turn them off.
    - You can make changes to system topics. However, you should wait until you're comfortable creating complete agent experiences before you start editing system topics.

    Learn more in [Use system topics](authoring-system-topics).
- The predefined custom topics cover common behaviors, such as greeting a customer, ending a conversation, or restarting conversation.

    - You can make changes to the predefined custom topics or remove them from your agent entirely.
    - All topics that you create are custom topics.

# [Teams plan](#tab/teamsPlan)
When you create a bot, Copilot Studio generates several topics for you. The automatically created topics fall into these categories:

- [Lesson topics](authoring-template-topics) help you understand ways to use nodes to create bot conversations. You can edit lesson topics or delete them.
- [System topics](authoring-system-topics) are topics you need during a bot conversation. You can't delete or disable system topics or edit their trigger phrases. However, you can customize the nodes on the authoring canvas. Don't customize these topics until you're comfortable creating an end-to-end bot conversation.

Note

**Suggested topics** (legacy)

In a chatbot where the now deprecated topic suggestion feature was used, suggested topics might still be pending review. You can see these topics on a separate **Suggested topics** tab in the **Topics** list for your agent. You can review them and add them to your chatbot if desired.

---

## Node types

The following types of node are available.

# [Web app](#tab/webApp)
| Node type | Description |
| --- | --- |
| [Message](authoring-send-message) node | Send the customer a message. |
| [Question](authoring-ask-a-question) node | Ask the customer a question. |
| [Adaptive Card](authoring-ask-with-adaptive-card) node | Show an interactive card with one or more response buttons or input fields. |
| [Condition](authoring-using-conditions) node | Branch your conversation based on a condition. |
| [Variable management](authoring-variables) nodes | Set a value, parse a value, or clear variables (including the ability to clear the conversation history used by the agent). |
| [Topic management](authoring-topic-management) | Redirect the conversation, transfer the user, or end the topic or conversation. |
| [Tool](advanced-flow-create) nodes | Call a flow like Power Automate or Excel Online, or use a connector or another type of tool. |
| Advanced | Send [generative answers](nlu-boost-node), [HTTP requests](authoring-http-node), [events](authoring-send-event-activities), and more. |

Tip

Rename nodes to make them easier to identify. Select the node's name field to update the name directly, or select the three dots (**…**) of the node and select **Rename** from the menu. You can also rename nodes in the [code editor](authoring-create-edit-topics#edit-topics-by-using-the-code-editor).

It's not possible to rename **Trigger** nodes and **Go to step** nodes.

Node names can be up to 500 characters in length.

# [Teams plan](#tab/teamsPlan)
| Node type | Description |
| --- | --- |
| Question node | Ask the customer a question. |
| Condition node | Branch your conversation based on a condition. *Only possible in topics where variables are available.* |
| Tool nodes | Call a Power Automate flow. |
| Message node | Send the customer a message. |
| Redirect node | Redirect the conversation, transfer the user, or end the topic or conversation. |
| End node | End the conversation. *Only possible at the bottom of a conversation path.* |

---

## Create a topic

# [Web app](#tab/webApp)
1. Go to the **Topics** page for your agent. For better visibility, close the test panel.
2. Select **Add a topic**, and then select **From blank**. A **Trigger** node appears on an otherwise blank topic authoring canvas.
3. Select the three dots (**…**) of the **Trigger** node, and then select **Properties**. The **On Recognized Intent properties** panel appears.
4. In **On Recognized Intent properties**, [configure the trigger for your topic](authoring-triggers#change-the-trigger-for-a-topic).
5. Select **Details** on the toolbar to open the **Topic details** panel.
6. Add details for your topic:

    - Enter a name to identify the topic, such as "Store hours." The **Topics** page lists all the topics defined in your agent by this name.
    - If desired, enter a display name to show to the customer when the agent can't determine which topic matches the customer's message.
    - If desired, use the **Description** field to describe the purpose of the topic for yourself and other agent makers on your team. Customers never see topic descriptions.
7. Select **Save** on the top menu bar to save your topic.

Important

Avoid using periods (`.`) in your topic names. It isn't possible to export a solution that contains an agent with periods in the name of any of its topics.

# [Teams plan](#tab/teamsPlan)
1. Go to the **Topics** page for your chatbot.
2. Select **New topic** &gt; **From blank**. Copilot Studio automatically inserts a **Trigger** node and a blank **Message** node. The **Trigger phrases** panel appears.
3. Add the trigger phrases you want for your topic.

    [![Screenshot of the topic authoring canvas, showing where to add trigger phrases.](media/authoring-create-edit-topics/topics-details-triggers.png)](media/authoring-create-edit-topics/topics-details-triggers.png#lightbox)

    You can specify more than one trigger phrase for a topic, using a new line for each phrase. You can include punctuation in a trigger phrase, but it's best to use short phrases rather than long sentences.
4. Enter the message you want, and add more nodes as desired.
5. In the top bar, enter the name you want for your topic.
6. Optionally, select **Details**. In the **Details** panel, you can edit the name and add a display name and a description.

    - The **Display name** tells the bot which topic the person is asking about.
    - The **Description** describes the purpose of the topic for yourself and other bot makers. This description isn't shown to users.
7. Select **Save**.

---

## Edit a topic

# [Web app](#tab/webApp)
When you create a topic, a **Trigger** node automatically appears on the authoring canvas. You can then add different types of nodes to achieve the desired conversation path for your topic.

To add a node after another node or between two nodes on your topic authoring canvas:

1. Select the **Add node** icon ![](media/authoring-create-edit-topics/icon-add-node-20px.png) under the node after which you want to add a new node.
2. Select the desired node type from the list that appears.

### Delete a node

Select the three dots (**…**) of the node you want to delete, and then select **Delete**.

### Controls for editing nodes on the canvas

Use the controls on the toolbar to cut, copy, paste, and delete the selected node or selected adjacent nodes.

The toolbar also has a control to undo edits. Select the **Undo** icon ![](media/authoring-create-edit-topics/undo-icon.png) and select:

- **Undo** to undo the most recent change
- **Undo to last save** to revert all actions back to the last save
- **Redo** to redo the previous action

### Paste nodes

After you use the **Cut** or **Copy** tools to place one or more nodes on the clipboard, you can paste them on the canvas in two ways:

- If you select a node and then select **Paste**, you insert the nodes on the clipboard after the selected node.
- If you select the "**+**" to see the **Add node** menu, and then select **Paste**, you insert the node on the clipboard at that location.

### Add input and output parameters for a topic

Topics can have input and output parameters. When a topic [redirects to another topic](authoring-topic-management#redirect-to-another-topic), you can use these parameters to pass information between the topics.

If your agent uses [generative orchestration](advanced-generative-actions), it can automatically fill topic inputs from the conversation context, or after generating questions to gather values from users. This behavior is similar to how generative slot filling works for tools. Learn more in [Manage topic inputs and outputs](advanced-managing-topic-inputs-outputs).

### Edit topics by using the code editor

The code editor shows the topic in [YAML](https://yaml.org/), a markup language that's easy to read and understand. Use the code editor to copy and paste topics from other agents—even ones created by other authors.

Important

Designing a topic entirely in the code editor and pasting complex topics isn't fully supported.

In this example, you copy and paste YAML into the code editor to quickly add a topic that asks the customer for shipping information.

1. On the **Topics** page, select **Add a topic** &gt; **From blank**.
2. In the upper-right corner of the authoring canvas, select **More**, and then select **Open code editor**.

    ![Screenshot of how to open the code editor for a topic.](media/authoring-create-edit-topics/code-editor-open.png)
3. Select and delete the contents of the code editor. Then copy and paste the following YAML code:

    ```yaml
    kind: AdaptiveDialog
    beginDialog:
      kind: OnRecognizedIntent
      id: main
      intent:
        displayName: Lesson 3 - A topic with a condition, variables and a prebuilt entity
        triggerQueries:
          - Buy items
          - Buy online
          - Buy product
          - Purchase item
          - Order product

      actions:
        - kind: SendMessage
          id: Sjghab
          message: I am happy to help you place your order.

        - kind: Question
          id: eRH3BJ
          alwaysPrompt: false
          variable: init:Topic.State
          prompt: To what state will you be shipping?
          entity: StatePrebuiltEntity

        - kind: ConditionGroup
          id: sEzulE
          conditions:
            - id: pbR5LO
              condition: =Topic.State = "California" || Topic.State = "Washington" || Topic.State     = "Oregon"

          elseActions:
            - kind: SendMessage
              id: X7BFUC
              message: There will be an additional shipping charge of $27.50.

            - kind: Question
              id: 6lyBi8
              alwaysPrompt: false
              variable: init:Topic.ShippingRateAccepted
              prompt: Is that acceptable?
              entity: BooleanPrebuiltEntity

            - kind: ConditionGroup
              id: 9BR57P
              conditions:
                - id: BW47C4
                  condition: =Topic.ShippingRateAccepted = true

              elseActions:
                - kind: SendMessage
                  id: LMwySU
                  message: Thank you and please come again.
    ```
4. Select **Save**, and then select **Close code editor**. Notice the conditional logic that follows some of the **Question** nodes.

    [![Screenshot of a conversation created from YAML in the Copilot Studio code editor.](media/authoring-create-edit-topics/code-editor-conversation.png)](media/authoring-create-edit-topics/code-editor-conversation.png#lightbox)

# [Teams plan](#tab/teamsPlan)
In the **Topics** list for your chatbot, select the topic you want to edit. You see the topic's trigger phrases. Here you define the conversation path between a customer and the agent.

Topics have some nodes that are created automatically. You can edit these nodes just as you would edit other nodes.

- To add a node, select the **Add node** icon ![](media/authoring-create-edit-topics/icon-add-node-20px.png) under the node after which you want to add a new node, and select the desired node type from the list that appears.
- To delete a node, select the three dots (**…**) of the node you want to delete and select **Delete**.
- To change the paths between nodes, drag the small circle on top of the node—its node anchor—to a new location in the canvas. The dotted line represents the original path.

### Ask a question

When you select **Ask a question** from the **Add node** menu, a new **Question** node appears.

![Screenshot of a new question node.](media/authoring-create-edit-topics/topics-question.png)

1. Enter the question you want to ask. For example, if the user wants to know store hours, the chatbot might ask "Which store location do you need?"
2. Under **Identify**, select an option for the user's response, such as **Multiple choice options**. This option determines what the bot should listen for when the user responds. Learn more in [Use entities and slot filling in agents](advanced-entities-slot-filling).
3. Under **Options for user**, enter expected responses to the bot's question. For example, if you chose **Multiple choice options** in **Identify**, the options might include store locations such as *Seattle*, *Bellevue*, or *Kirkland*.

    ![Screenshot of possible options for the user based on the multiple choice selection in Identify.](media/authoring-create-edit-topics/adding-options-for-question-node.png)

    Copilot Studio automatically creates a conditional path for each option. You can add nodes to the branching logic, and specify how the bot should respond for each path or value. During a conversation, each choice appears as a button in the chat, but users can also type their answer.
4. (Optional) Rename the variable that holds the user response, and configure its properties. Learn more in [Work with variables](authoring-variables).

### Add a condition

In topics where [variables](authoring-variables-about) are available, you can add branching logic based on variable values. For example, if you set up [user authentication](advanced-end-user-authentication), you might want your chatbot to show a different message if the user is signed in.

When you select **Add a condition** from the **Add node** menu, a menu appears.

- To add a path based on a specific variable value, select **Branch based on a condition**, and configure the desired condition.
- To add the path that covers all other values, select **Branch for all other conditions**.

### Call a tool

To [call Power Automate flows](advanced-flow) or [insert authentication nodes](advanced-end-user-authentication), select **Call a tool** from the **Add node** menu, and select the desired tool or create a new one.

If your bot has [voice-based capabilities](configuration-hand-off-omnichannel#voice-based-capabilities), more tools are available.

### Show a message

When you select **Show a message** from the **Add node** menu, a new **Message** node appears.

Enter the message you want the bot to say in the text box. You can apply some basic formatting, such as bold, italics, ordered and unordered lists, and hyperlinks. You can also [use variables](authoring-variables) that you define elsewhere in your bot conversation.

### Redirect to another topic

When you select **Redirect to another topic** from the **Add node** menu, a list of topics appears.

Select the topic where the bot should divert the conversation. For example, you might send the user to a topic about the closure of a store if they ask about the store's hours.

A **Redirect** node appears.

You can consider the redirected topic as a subtopic. You can insert more nodes under the **Redirect** node. When the conversation path for the subtopic finishes, the bot returns to the original topic. The bot then follows the nodes that are under the subtopic's node.

However, if you redirect to any of the following [system topics](authoring-system-topics), the entire conversation ends:

- End of Conversation
- Confirmed Success
- Confirmed Failure
- Goodbye
- Escalate
- Start over (also resets any [global variables](authoring-variables-bot))

### End the conversation

When the conversation ends, you can add a survey that asks the user if their question or issue was answered or resolved. The response is collected on the [customer satisfaction analytics page](analytics-csat).

If you're using a suitable customer service portal, such as Omnichannel for Customer Service, you can also [hand off the conversation to a live agent](advanced-hand-off).

At the end of a conversation path that resolves an issue or answers a question, after you select **End the conversation** from the **Add node** menu, a menu appears:

- To end with a customer satisfaction survey, select **End with survey**.
- To insert a handoff node that links with your [configured handoff product](configuration-hand-off-omnichannel), select **Transfer to agent**. Optionally, enter a private message for the customer service representative.

---

## Test and publish

# [Web app](#tab/webApp)
[Test your agent](authoring-test-bot) when you make changes to your topics, to make sure everything works as expected.

Once you're satisfied, [publish your agent to the desired channels](publication-fundamentals-publish-channels).

# [Teams plan](#tab/teamsPlan)
Whenever you make changes to your topics, [test your bot](authoring-test-bot) to ensure everything works as expected.

Once you're satisfied, [publish it to the desired channels](publication-fundamentals-publish-channels).

---

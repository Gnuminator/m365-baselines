---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-ask-a-question
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "cdAogWLKxVGswGHmXUh4rdFjA3Y="
last_modified: Fri, 04 Dec 2026 02:42:56 GMT
learn_updated_at: 2026-11-07T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-ask-a-question
sha256: 9ff63d43defdd2d1444da827966a8642f319cc3dcd0c6680d42e8e29cd2331d8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Ask a question - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

A **Question** node prompts a user for information and stores their response in a variable for use later in the conversation.

The node offers options for the type of information to collect, such as a multiple-choice answer, a prebuilt entity, or a custom entity. Question behavior properties let you control the behavior of the node, such as what to do when the user enters an invalid response.

Like **Message** nodes, **Question** nodes can include images, videos, cards, quick replies, and message variations. For more information, see [Send a message](authoring-send-message).

Tip

Rename nodes to make them easier to identify. Select the node's name field to update the name directly, or select the three dots (**…**) of the node and select **Rename** from the menu. You can also rename nodes in the [code editor](authoring-create-edit-topics#edit-topics-by-using-the-code-editor).

It's not possible to rename **Trigger** nodes and **Go to step** nodes.

Node names can be up to 500 characters in length.

## Prerequisites

- [Create and edit topics](authoring-create-edit-topics)
- [Send a message](authoring-send-message)

## Add a question node

1. Select the **Add node** icon ![](media/authoring-ask-a-question/icon-add-node-20px.png) under the node after which you want to add a new node, and then select **Ask a question**. A blank **Question** node appears.

    ![Screenshot of a new Question mode with fields to enter a message, set the type of data to collect, and select a variable to store the user response.](media/authoring-ask-a-question/question-node-blank.png)
2. In the message box, enter the question you want to ask.
3. Under **Identify**, expand the list and select the type of information the agent should identify in the user's response. You can select an existing entity or create a new one. Learn how to [use entities in a conversation](advanced-entities-slot-filling#use-entities-in-a-conversation), and how to [accept one of multiple entities at a conversation turn](advanced-entities-slot-filling#accept-one-of-multiple-entities-at-a-conversation-turn).

    Depending on the **Identify** option you selected, there might be more properties to set.

    For example, for **Multiple choice options**, you must specify the choices the user can select in **Options for user**. During a conversation, each choice appears as a button, but users can also type their answer.
4. Select the default variable name under **Save user response as** to open the **Variable properties** panel and change the name to something meaningful, like **customerName** or **bookingDate**.

    To choose a different variable or create a new one, select **&gt;** to open the **Select a variable** panel.
5. To customize the behavior of your **Question** node, configure question properties.

## Configure question properties

Use the **Question properties** panel to adjust behaviors like prompting, validation, and interruptions.

1. To open the **Question properties** panel, select the three dots (**…**) of the **Question** node, and then select **Properties**.
2. In the **Question properties** panel, select the desired category:

    - Question behavior
    - Entity recognition
    - Interruptions
    - [Voice](voice-overview) (available for voice-enabled agents only)
    - [Hold and resume](voice-hold-resume)

### Configure question behavior

Question behavior properties control whether the agent can skip the question and how it responds to an invalid response.

#### Skip behavior

**Skip behavior** determines what the agent should do if the question node's variable already has a value from earlier in the conversation.

- **Allow question to be skipped**: Skip the question if the variable has a value.
- **Ask every time**: Ask the question even if the variable has a value.

#### Reprompt

**Reprompt** determines how your agent reacts when it doesn't get a valid answer from the user. You can tell it to try again once, twice, or move on without getting an answer. To customize what your agent does when it moves on, configure the properties under No valid entity found in the **Entity recognition** panel.

- **How many reprompts**: The number of times your agent tries to get a valid answer. **Repeat up to 2 times** is the default. You can also select **Repeat once** or **Don't repeat**.
- **Retry prompt**: To change the message, select **Customize**, and then enter the new prompt.

### Configure entity recognition

Entity recognition properties allow you to expand validation beyond the default rules for the entity to collect, and to choose what happens when your agent can't elicit a valid entity value from the user.

#### Entity settings

Enter the name of the option set you defined in Power Fx used to reference items in the list.

#### Include metadata

Select **Include metadata** if you want to [make the entity literal and confidence score available](advanced-entities-slot-filling#make-entity-literals-and-confidence-scores-available-to-your-agent), in addition to the recognized entity value. By using this option, you can reuse what the customer specified for purposes such as messaging, audit details, further processing, or conditional logic. For example, "tomorrow" instead of a formal date, or a synonym instead of the corresponding entity value. You can also define conditions based on the confidence score to determine whether to accept the recognized value, or to disambiguate or reprompt accordingly.

When you select **Include metadata**, the [data type of the variable](authoring-variables-about) that holds the recognized entity changes to **record**. The following table describes the attributes that become available.

| Attribute | Type | Description |
| --- | --- | --- |
| .Value | Any | The recognized entity value. |
| .Literal | String | The exact words the customer said or entered to express the value. |
| .ConfidenceScore | Number | A value between 0 and 1 that represents the level of confidence for the recognized value. |

This option is available for:

- Prebuilt entities
- Closed list entities
- Regex entities
- One of multiple entities

It isn't available for:

- Dynamic entities
- Embedded entities

#### Allow multiple values

To configure a **Question** node to capture multiple values for an entity, select **Allow multiple values** if you want your Question node to accept and return multiple values at once for the entity it collects.

Important

This feature requires that your environment has multi-value entity extraction turned on.

#### Additional entity validation

By default, the **Question** node checks for a valid response based only on the entity you selected. **Additional entity validation** allows you to add criteria to the basic test. For example, the **Question** node accepts any numeric value when it identifies a number, but you might want to make sure it's less than 10. You can also change the prompt to help the user enter a valid response.

- **Condition**: Enter a Power Fx formula that returns a Boolean value (`true` or `false`); for example, `Topic.Var1 < 10`
- **Condition not met prompt**: To change the message, select **Customize**, and then enter the new prompt.

#### No valid entity found

**No valid entity found** determines what happens when your agent stops trying to get a valid response from the user. You can escalate to a human agent or provide a default value. You can also change the prompt to give the user more context.

- **Action if no entity found**:

    - **Escalate**: Redirect the user to the *Escalate* system topic. It's the default behavior.
    - **Set variable to value**: Set the output variable to a value and move on to the next node. Enter or select the value in **Default entity value**.
    - **Set variable to empty (no value)**: Clear the output variable and move on to the next node. You can use a [Condition node](authoring-using-conditions) later to check whether the variable has a value.
    - **Redirect to a topic**: Redirect the user to the specified topic.
- **No entity found message**: To change the message, select **Customize**, and then enter the new prompt.

### Configure interruption behavior

Interruption settings determine whether the user can interrupt the flow of the current topic to switch to a different topic.

- **Allow switching to another topic**: The user can switch to a new topic when their response to the question matches a trigger for the other topic with high confidence. For agents that use NLU+, you can set the required confidence. Learn more in [Configure confidence thresholds for topic switching](nlu-plus-confidence-threshold).
- **Only selected topics**: Specify the topics that the user can switch to from this question node.

Tip

If you notice problems with your agent where the answer to a question triggers another topic, instead of filling the variable associated with the question node, try turning off **Allow switching to another topic**. This option prevents the agent from considering the answer to the question as a potential interruption.

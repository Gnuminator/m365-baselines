---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-variables
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3UrDrhM2JvcNEXcCDRE/Op0xkAo="
last_modified: Fri, 04 Dec 2026 03:36:20 GMT
learn_updated_at: 2026-11-11T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-variables
sha256: 033484796ab871ec7dfe54569ff056a9a9174479c987114f40243c33fc5c78a9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Work with variables - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

Important

This article includes information about *Azure Bot Service skills*, a code-based way to extend the capabilities of an agent in the standard harness. Azure Bot Service skills are different from:

- *Agent skills*, instruction-based skills that you add to agents powered by the GitHub Copilot or Customer Conversation harness. Learn more in [Skills overview for agents](agents-experience/skills-overview).
- *Plugin skills*, a capability that a Microsoft Copilot plugin can include. Learn more in [Skills as plugin capabilities](/en-us/microsoft-365/copilot/extensibility/plugin-type-skills).

Use variables to store customers' responses so you can reuse their content later in the conversation.

You can also use variables to create logical expressions that dynamically route the customer down different conversation paths. For example, save a customer's name in a variable called `customerName`, and the agent can address the customer by name as the conversation continues.

You can pass variables to, and return them from, [other topics](authoring-variables-bot) and [Power Automate flows](/en-us/power-automate/overview-cloud).

## Create a variable

# [Web app](#tab/webApp)
Any node that returns an output, such as a **Question** node, automatically creates an output variable of the appropriate type.

![Screenshot of a Question node, with the default name and type of the variable highlighted.](media/authoring-variables/authoring-variables-default-variable.png)

Tip

Rename nodes to make them easier to identify. Select the node's name field to update the name directly, or select the three dots (**…**) of the node and select **Rename** from the menu. You can also rename nodes in the [code editor](authoring-create-edit-topics#edit-topics-by-using-the-code-editor).

It's not possible to rename **Trigger** nodes and **Go to step** nodes.

Node names can be up to 500 characters in length.

# [Teams plan](#tab/teamsPlan)
1. Go to the [Topics](authoring-create-edit-topics) page for your classic chatbot and open the topic you want.
2. Select the **Add node**![](media/authoring-variables/icon-add-node-20px.png) icon under the node after which you want to add a question node. Then select **Ask a question**. Copilot Studio automatically creates a variable to store the user's response.

    ![Screenshot of a Question node, with the automatically created variable highlighted.](media/authoring-variables/question-node-default-variable-classic.png)

---

## Pick an entity to use

# [Web app](#tab/webApp)
**Question** nodes use multiple-choice options by default. To use a different [prebuilt or custom entity](authoring-variables-about#entities), select the **Identify** box, and then select the type of information you want.

![Screenshot of a Question node with the 'Choose information to identify' panel open.](media/authoring-variables/authoring-variables-select-entity.png)

# [Teams plan](#tab/teamsPlan)
**Question** nodes use multiple-choice options by default. To use a different [prebuilt or custom entity](authoring-variables-about#entities), select the **Identify** box, and then select the type of information you want.

![Screenshot of a Question node with the 'Choose information to identify' panel open.](media/authoring-variables/pick-an-entity.png)

---

## Rename a variable

# [Web app](#tab/webApp)
To make your agents easier to maintain, replace the default name of each variable with a meaningful name.

1. Select the variable. The Variable properties panel appears.
2. Under **Variable name**, enter the name you want for your variable.

# [Teams plan](#tab/teamsPlan)
Automatically created variables come with a default name. To rename a variable, select its name, enter the name you want in the **Variable properties** panel, and save your change.

---

## Set a variable

Typically, you use a **Question** node to store user input in a variable. However, you might want to set the value of a variable yourself. In those cases, use a **Set variable value** node.

1. Select the **Add node**![](media/authoring-variables/icon-add-node-20px.png) icon under the node after which you want to add a **Set variable value** node.
2. Select **Variable management** &gt; **Set a variable value**. A **Set variable value** node appears on the canvas.
3. Select the box under **Set variable**. The **Select a variable** panel appears.

    - If the variable you want to set already exists, select it.
    - Otherwise, select **Create new**. This action creates a new variable. Its type is **unknown** until you assign a value to it.

        ![Screenshot of a 'Set variable value' node with a new variable of unknown type.](media/authoring-variables/authoring-variables-set-variable-value.png)
4. For **To value**, assign a value by using one of the following options:

    - Type a literal value.
    - Select an existing variable of the same type.
    - Use a [Power Fx formula](advanced-power-fx). Power Fx formulas are useful for more complex types where literal values can't be used, such as Table and Record types.

## Use variables in Action nodes

When you use a variable in an **Action** node, and its base type matches a parameter type specified for a flow or for an Azure Bot Service skill, you can feed it to that parameter. The output from **Action** nodes generates new variables.

Learn more in:

- [Call an agent flow from an agent](advanced-use-flow)
- [Use agent flows with your agent](advanced-flow)

## Use literal values for variable inputs

In a node where you set a value for input parameters, you can enter a literal value instead of selecting another variable as the value.

![Screenshot showing the use of a literal value for a variable input parameter named productName.](media/authoring-variables/set-variable-to-literal.png)

The node tries to interpret literal values as a string, a number, or a Boolean. For example, **123** is interpreted as a number. If you want the node to interpret the value as a string instead, wrap the value in double quotes, like this: **"123"**.

For some scenarios, such as scenarios that use complex types, you might need to use a [Power Fx formula](advanced-power-fx) to set a specific type.

## Use environment variables for Azure Key Vault secrets

An environment variable can reference a secret in Key Vault. Secret environment variables are a special case of environment variables with unique considerations.

To create a secret environment variable in Power Apps, you must [configure a Key Vault vault](/en-us/power-apps/maker/data-platform/environmentvariables-azure-key-vault-secrets).

To authorize Copilot Studio to read this Key Vault vault, complete the following actions:

1. Assign the **Key Vault Secrets User** role to the *Microsoft Copilot Studio Service* application.
2. To authorize all agents from the environment to access the secret, create a tag `AllowedEnvironments` on the secret and add the allowed environment IDs separated by commas.
3. To authorize only specific agents from the environment to use this vault, create a tag `AllowedAgents` and put the agent identifier in the format `{envId}/{schemaName}`. For multiple values, separate the values with commas.

    If you reach the maximum number of characters but still need to add more agents, add another tag with a descriptive but unique name (for example: `AllowedAgents2`).

The Dialog runtime caches the secret value for five minutes. It caches unsuccessful reads for 30 seconds.

Warning

By adding the secret in the agent, you might expose the value of this secret. Anyone who can edit the agent in the environment could add a **Message** node and return the value of the secret environment variables in a message.

## Variables panel

# [Web app](#tab/webApp)
In the **Variables** panel, you can view all the variables that are available for a topic, regardless of which nodes they're defined or used in.

To open the **Variables** panel, select **Variables** on the topic's menu bar.

![Screenshot of the Variables panel, with the Variables button highlighted.](media/authoring-variables/authoring-variables-open-variable-pane.png)

For each topic variable, you can select whether it can receive its value from other topics, return its value to other topics, or both. You can also select a variable to edit its properties in the Variable properties panel.

# [Teams plan](#tab/teamsPlan)
In the **Variables** panel, you can view all the variables that are available for a topic, regardless of which nodes they're defined or used in. For each variable, you can select whether it can receive its value from other topics, return its value to other topics, or both. You can also select a variable to edit its properties in the Variable properties panel.

1. On the topic's menu bar, select **Variables**.

    ![Screenshot of the authoring canvas showing the Variables button.](media/authoring-variables/authoring-subtopic-pass-variable-variables-bar.png)
2. For each of the variables in the topic, select whether you want the values to be passed, received, or both between topics.

    ![Screenshot of the Variables panel with two variables and a combination of input and output selected.](media/authoring-variables/authoring-subtopic-pass-variable-variable-return-value.png)

---

## Variable properties panel

In the **Variable properties** panel, you can rename a variable, see where your agent uses it, or convert it to a [global variable](authoring-variables-bot). You can't convert a global variable back to a topic variable. You can also select whether a topic variable can receive values from or pass its value to other topics.

To open the **Variable properties** panel for a variable, select the variable you want in the Variables panel. You can also open the **Variable properties** panel from any node that uses variables by selecting the variable you want.

## Pass variables between topics

When you redirect one topic to another, you can pass the values of variables from the originating topic to the destination topic and also return values from the destination topic to the originating topic. Passing variables between topics is especially useful when an earlier topic already collected information that a later topic needs. Your users certainly appreciate not having to answer the same questions more than once.

### Receive values from other topics

When a topic defines a variable (for example, in a **Question** node), the agent asks the user the question to fill in the variable's value. If the agent already acquired the value in an earlier topic, there's no reason to ask the question again. In such cases, you can set the variable to **Receive values from other topics**. When another topic redirects to this one, it can pass either the value of a variable or a literal value to this variable, and skip the question. The experience for the user talking to the agent is seamless.

# [Web app](#tab/webApp)
This example uses two topics, **Greeting** and **Talk to Customer**. Both topics ask for the customer's name. However, if the **Greeting** topic runs first, the **Talk to Customer** topic skips its question. Instead, it uses the value of the variable passed from the **Greeting** topic.

Here's the flow of the **Talk to Customer** topic:

[![Screenshot of the Talk to Customer topic conversation flow.](media/authoring-variables/authoring-variables-passed-ex3.png)](media/authoring-variables/authoring-variables-passed-ex3.png#lightbox)

As shown in the test panel, if this topic is triggered first, it asks the user, "What should I call you?" It stores the value in a string variable called `customerName`. The `customerName` variable is also set to get its value from other topics. The topic concludes with the message, "I hope you're having a wonderful day, *customerName*!"

Here's the flow of the **Greeting** topic:

[![Screenshot of the Greeting topic conversation flow.](media/authoring-variables/authoring-variables-passed-ex1.png)](media/authoring-variables/authoring-variables-passed-ex1.png#lightbox)

As shown in the test panel, if this topic is triggered first, it asks the user, "What's your name?" It stores the value in a string variable called `customerName`. The topic sends the message, "Pleased to meet you, *customerName*!" It then redirects to the **Talk to Customer** topic, which sends the message, "I hope you're having a wonderful day, *customerName*!" Note, however, that the **Talk to Customer** topic skipped asking for the user's name again. Instead, it used the value of the `customerName` variable passed from the **Greeting** topic.

Finally, here's that second conversation again, this time from the perspective of the **Talk to Customer** topic:

[![Screenshot of the Talk to Customer topic conversation flow when the Greeting topic is triggered first.](media/authoring-variables/authoring-variables-passed-ex2.png)](media/authoring-variables/authoring-variables-passed-ex2.png#lightbox)

Walk through the steps to set up a topic to receive values from other topics. This example scenario uses the predefined topic **Greeting** as the source topic, and a new topic **Talk to Customer** as the destination topic, but the same steps work for any topic that should use a value from an earlier topic when possible.

### Set up the destination topic

The destination topic receives values from other topics. In this example, it's **Talk to Customer**.

1. Create a new topic and name it "Talk to Customer."
2. Add trigger phrases such as "talk to me," "speak with me," and "chat with me."
3. Add a **Question** node and enter "What should I call you?" for the message.
4. Under **Identify**, select the prebuilt entity **Person name**.
5. Select the name of the variable. The **Variable properties** panel opens.
6. Replace the default name with `customerName`, and then select **Receive values from other topics**.

    ![Screenshot of the 'Variable properties' panel showing the customerName variable and its properties.](media/authoring-variables/authoring-variables-passed-destination.png)
7. Add a [Message](authoring-send-message) node.
8. In the message box, enter "I hope you're having a wonderful day, ".
9. Select the **Insert variable** icon (**{x}**), and then select **customerName**.
10. Select the space after the variable and enter an exclamation point (!).
11. Save the topic.

### Set up the source topic

The source topic is the topic that redirects to another topic. It provides the value and passes it to the destination topic. In this example, it's **Greeting**.

1. Go to the **Greeting** topic and delete the default nodes, except for the **Trigger** node.
2. Add a **Question** node and enter "What's your name?" for the message.
3. Under **Identify**, select the prebuilt entity **Person name**.
4. Replace the default name with `customerNameFromGreeting`.
5. Add a **Message** node.
6. In the message box, enter "Pleased to meet you, ".
7. Select the **Insert variable** icon (**{x}**), and then select **customerNameFromGreeting**.
8. Select the space after the variable and enter an exclamation point (!).
9. Add a [Redirect](authoring-topic-management#redirect-to-another-topic) node, and select the destination topic **Talk to Customer**.
10. Select **Add input**, and then select the variable from the destination topic that you want to pass a value to.

    ![Screenshot of the Greeting topic with the customerName variable added as input in a redirect node.](media/authoring-variables/authoring-variables-passed-source.png)
11. Select the **&gt;** icon, and then select the variable whose value you want to pass, **customerNameFromGreeting**, in this example.

    The **Redirect** node should look like this:

    ![Screenshot of the completed Redirect node in the Greeting topic.](media/authoring-variables/authoring-variables-passed-source-final.png)
12. Save the topic.

# [Teams plan](#tab/teamsPlan)
To receive values from other topics, set the variable's property:

1. In the **Question** node, select the variable that you want to receive values from other topics.
2. In the **Variable properties** panel, under **Topic (limited scope)** select **Receive values from other topics**.

    ![Screenshot of the authoring canvas showing the Variable properties panel with 'Receive values from other topics' selected.](media/authoring-variables/authoring-subtopic-pass-variable-properties-receive-input.png)

    Note

    You can't pass variables based on entities of type Date and time, Duration, or Multiple choice options, or variables based on a custom entity between topics.
3. Save the topic.
4. Go to a topic that you want to redirect to. Follow the steps in [Redirect to another topic](authoring-topic-management#redirect-to-another-topic) to redirect to the correct topic.
5. Select **Add input for destination topic**.

    ![Screenshot of the authoring canvas showing adding input for the destination topic.](media/authoring-variables/authoring-subtopic-pass-variable-step1.png)
6. Select a variable in the redirected topic that you want to pass the variable to.

    ![Screenshot of the authoring canvas showing selecting the variable in the redirected topic.](media/authoring-variables/authoring-subtopic-pass-variable-step2.png)
7. Under **Enter or select a value**, select the variable in the current topic that you want to pass to the redirected topic.

    ![Screenshot of the authoring canvas showing selecting the variable from the list of options.](media/authoring-variables/authoring-subtopic-pass-variable-step3.png)

    The variable is shown in the redirected node.

    ![Screenshot of the authoring canvas showing the variable being passed into the redirected node.](media/authoring-variables/authoring-subtopic-pass-variable-step4.png)

---

## Return values to original topics

In an agent, a topic collects a specific piece of information. Multiple other topics can call it and expect it to return the information as a variable. The variable becomes part of the originating topic and can be used like any other variable. By making the information the agent obtains available across topics, this approach reduces the need for [global variables](authoring-variables-bot).

# [Web app](#tab/webApp)
Let's continue with the example from the previous section. You ask a new question in the **Talk to Customer** topic, and then return the answer to the **Greeting** topic.

### Set up the source topic for a returned variable

When you return a variable to a topic, the source topic is the topic that provides the value to pass back to the original topic. In this example, the source topic is **Talk to Customer**.

1. Go to the source topic.
2. Add a **Question** node and enter "What city do you live in?" for the message.
3. Under **Identify**, select the prebuilt entity **City**.
4. Select the variable to open the **Variable properties** panel. Name it `customerCity`, and then select **Return values to original topics**.

    ![Screenshot of the Talk to Customer topic with the customerCity variable and its properties highlighted.](media/authoring-variables/authoring-variables-returned-source.png)
5. Add a **Message** node.
6. Select the **Insert variable** icon (**{x}**), and then select **customerCity**.
7. After the variable in the message box, enter " must be beautiful this time of year!".
8. Save the topic.

### Set up the destination topic for a returned variable

When you return a variable to a topic, the destination topic receives values from the current topic. In the following example, the destination topic is **Greeting**.

1. Go to the destination topic.
2. The variable you selected in the source topic appears on the **Redirect** node as an output variable.

    ![Screenshot of the Greeting topic conversation flow with a returned variable in a Redirect node.](media/authoring-variables/authoring-variables-returned-destination.png)
3. Save the topic.

# [Teams plan](#tab/teamsPlan)
To return a variable to the original topic, set the variable's property:

1. In the **Question** node, select the variable that you want to return to other topics.
2. In the **Variable properties** panel, under **Topic (limited scope)** select **Return values to original topics**.

    ![Screenshot of the authoring canvas showing the Variable properties panel with 'Return values to original topic' selected.](media/authoring-variables/authoring-subtopic-pass-variable-properties-return-value.png)

    Note

    You can't pass variables based on entities of type Date and time, Duration, or Multiple choice options, or variables based on a custom entity between topics.
3. Save the topic.
4. Go to a topic that you want to redirect to. Follow the steps in [Redirect to another topic](authoring-create-edit-topics#redirect-to-another-topic) to redirect to the correct topic.

    The variable that you return to the topic appears in the redirected topic. Use the returned variable in your topic.

    ![Screenshot of the authoring canvas showing a redirected topic with both values input and returned.](media/authoring-variables/authoring-subtopic-pass-variable-pass-receive.png)

---

## Parse values

The **Parse value** node converts a value from one type to another. A common use case for the **Parse value** node is converting raw JSON. For example, an agent calls a flow that calls an API. The API returns a result. You need a way to parse this result and return one or more primitive variables. By using the **Parse value** node, you can send the entire API result as a string, such as the following:

```json
{
    "Name": "Parker",
    "Position": "Product manager",
    "Company": "Contoso",
    "FormerPositions": [{
            "Position": "Customer service representative"
        }
    ]
}
```

The **Parse value** node converts the string variable into a variable of type **Record**. The Power Fx editor provides IntelliSense code completion and suggestions for this type.

Besides parsing JSON strings, a key use for the **Parse value** node is parsing untyped objects at runtime. The most common use case is when you receive an event and need to parse the event value. Or you might want to parse the `System.Activity.ChannelData` property, which varies at runtime by channel.

If you need to parse information from an event coming from Teams, refer to the Teams developer documentation to find an example of what the expected event might look like. You can then follow the instructions in this section, using the example event as sample data.

To add a **Parse value** node to a topic:

1. Select the **Add node**![](media/authoring-variables/icon-add-node-20px.png) icon under the node after which you want to parse a value. Point to **Variable management**, and select **Parse value**.
2. Add a **Parse value** node, and select the variable you want to parse.

    ![Screenshot showing selection of the variable to parse.](media/authoring-variables/nlu-parse-value-select-var.png)
3. For the data type, select **From Sample Data**.

    ![Screenshot showing selection of data type for a Parse value node.](media/authoring-variables/nlu-parse-value-select-data-type.png)
4. Select **Get Schema from Sample JSON**, enter the JSON example you want in the editor that opens, and select **Confirm**.

    ![Screenshot showing the editor where you enter sample JSON data.](media/authoring-variables/nlu-parse-value-json-sample.png)
5. Select the variable to hold the parsed value. Usually, you create a new variable.

    ![Screenshot showing how to create a variable to hold a parsed value directly from the Parse value node.](media/authoring-variables/nlu-parse-value-target-var.png)

    The output variable now has the expected type: **record**.

    ![Screenshot showing that the variable holding the parsed data has the expected type: record.](media/authoring-variables/nlu-parse-value-target-verify-content.png)

## Related information

- [Variables overview](authoring-variables)
- [Work with global variables](authoring-variables-bot)
- [Use entities and slot filling in agents](advanced-entities-slot-filling)
- [Customize the look and feel of an agent](customize-default-canvas)

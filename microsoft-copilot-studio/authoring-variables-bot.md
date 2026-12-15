---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-variables-bot
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ExRcd04yu9TUyXDUxoU7UAlrpJ8="
last_modified: Fri, 04 Dec 2026 04:53:06 GMT
learn_updated_at: 2026-10-20T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-variables-bot
sha256: 42dfb8a2fd75cd2883e233a7804b4df0d4b75cccf302c130a7205bb960504c7e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Work with global variables - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

Important

This article includes information about *Azure Bot Service skills*, a code-based way to extend the capabilities of an agent in the standard harness. Azure Bot Service skills are different from:

- *Agent skills*, instruction-based skills that you add to agents powered by the GitHub Copilot or Customer Conversation harness. Learn more in [Skills overview for agents](agents-experience/skills-overview).
- *Plugin skills*, a capability that a Microsoft Copilot plugin can include. Learn more in [Skills as plugin capabilities](/en-us/microsoft-365/copilot/extensibility/plugin-type-skills).

[Variables](authoring-variables-about) store your customers' responses to questions from your agent. For example, you can save a customer's name in a variable called `UserName`. The agent can then address the customer by name as the conversation continues.

By default, you can only use a variable's value in the topic where you created the variable. However, you might want to reuse a value across multiple topics. For example, a Welcome topic asks for the customer's name and email address. In the Appointment Booking topic, you want the agent to remember what the customer already provided and not ask again.

You can reuse a variable by [passing the variable](authoring-variables#pass-variables-between-topics) from one topic to another. You can also make the variable global in scope. This article covers global variables. They're called global variables because they're available in all topics across the entire agent. Your agent can also set them from external sources.

Global variables apply during a single user session. You specify which variables are global variables to distinguish them from topic-level variables.

## Create a global variable

You create a global variable by changing the scope of a topic variable.

Note

The name of a global variable must be unique across all topics.

# [Web app](#tab/webApp)
1. [Create a variable](authoring-variables#create-a-variable) or [use the Variables panel](authoring-variables#variables-panel) to open an existing variable.
2. On the **Variable properties** panel, select **Global (any topic can access)**. The variable name gets the prefix `Global.` to differentiate it from topic-level variables. For example, the variable `UserName` becomes `Global.UserName`.
3. Save the topic.

# [Teams plan](#tab/teamsPlan)
1. Select the variable you want.
2. In the **Variable properties** panel, under **Usage**, select **Bot (any topic can access)**.
3. The variable name gets the prefix `bot.` to differentiate it from the topic-level variables. For example, the variable `UserEmail` becomes `bot.UserEmail`.

---

## Use global variables

# [Web app](#tab/webApp)
When you compose a message in a **Message** node or a **Question** node, select the **{x}** icon to view the variables that the topic can access. You can also use global variables in **Tool** nodes that call prompts or workflows. Global variables appear on the **Custom** tab along with any topic variables. Variables are listed in alphabetical order.

# [Teams plan](#tab/teamsPlan)
When you compose a message in a **Message** node or a **Question** node, select the **{x}** icon to view the variables that the topic can access. Variables are listed in alphabetical order, and all global variables appear together because they all begin with `bot.`.

When you use a condition node, a flow action node, or a Azure Bot Service skill node, you also see global variables available there.

---

## Find all topics that use a global variable

You can find where a global variable is defined and which other topics use it. This feature is useful if you're working on a new agent or if you have multiple variables and [complex topic branching](authoring-using-conditions).

# [Web app](#tab/webApp)
1. Select the global variable you want on the authoring canvas or in the [Variables](authoring-variables#variables-panel) panel.
2. On the **Variable properties** panel, in the **Reference** section, select **View all references**.
3. Switch to the **Other** tab, and select any topic where the variable is used to go directly to that topic and node.

# [Teams plan](#tab/teamsPlan)
Select the variable you want on the authoring canvas. The **Variable properties** panel appears.

- To go directly to the node where you created the global variable, select **Go to source**.
- To go to a topic that uses this variable, select the desired topic in the **Used by** section.

---

## Deleting global variables

If you remove a global variable that's used in other topics, the references to that variable in the topics show as `Unknown`. You get a warning about deleting the global variable before you can confirm the operation.

Nodes that contain references to a deleted global variable indicate that they contain an unknown variable.

Topics with nodes that contain references to deleted global variables might stop working. Make sure you remove or correct all the topics that used the now deleted variable before publishing your agent.

## Lifecycle of global variables

# [Web app](#tab/webApp)
By default, a global variable value persists until the [session](requirements-messages-management) ends. The **Clear variable values** node resets the values of global variables. The [Reset Conversation](authoring-system-topics#reset-conversation) system topic uses this node. When a redirection triggers that topic (or when the user enters a phrase such as "Start over"), all global variables are reset.

# [Teams plan](#tab/teamsPlan)
You can access global variables from any topic, and their value persists throughout a [session](requirements-messages-management).

The value is only cleared when the agent user is redirected to the **Start Over** topic, or when the user triggers this topic directly (for example, by typing "Start over"). In this case, all global variables are reset and don't have a value.

### Global variable initialization

If a global variable is triggered before it's initialized (or "filled in"), the agent automatically triggers the part of the topic where the global variable is first defined—even when it's in a different topic—before returning to the original topic. This behavior allows the agent to have all the variables filled in without interrupting the conversation.

For example, the customer starts the conversation on the "Appointment booking" topic, in which a global variable `bot.UserName` is used. However, the `bot.UserName` variable is first defined in the "Welcome" topic.

When the conversation comes to the point in the "Appointment booking" topic where `bot.UserName` is referenced, the agent seamlessly pivots to the question node where `bot.UserName` is first defined.

After the customer answers the question, the agent resumes the "Appointment booking" topic.

### Global variable behavior when implementing actions via Power Automate flows or Azure Bot Service skills

Sometimes, you might use a flow or Azure Bot Service skill to initialize or fill in a variable.

When a user interacts with the agent, however, the variable might be filled in at an earlier point in the conversation, or you might have already set the variables externally.

In this situation, the flow or Azure Bot Service skill still runs and fills in the variable, overwriting whatever was previously stored in the variable.

---

## Set global variables from external sources

# [Web app](#tab/webApp)
To ensure the agent starts a conversation with some context, use a global variable and set its value from an external source. Suppose your site requires users to sign in. If you store a user's name in a global variable and pass it to your agent, the agent can greet customers by name before they start typing their first question. Another example scenario is passing context from Dynamics 365 Customer Service to an agent so it can start the conversation with knowledge of what the customer wants to achieve.

To prevent undesirable latency, specify how long your agent can wait for a value. You can also set a default value to use when the external source fails to respond in a timely fashion.

Note

Agents that are published to the Dynamics 365 Contact Center channel for IVR use cases don't support timeout values configured for global variables set by external sources.

1. Create a dedicated topic to hold the configuration for all the variables meant to be set from external sources. You might name this topic "Set context variables" for example. This topic doesn't serve any other purposes, so it doesn't need to have trigger phrases set.
2. Add a [Set variable value](authoring-variables#set-a-variable) node to your dedicated topic.
3. Under **Set variable**, open the variable picker, and select **Create a new variable**.
4. Select the default name of the new variable. The **Variable properties** panel appears.
5. Replace the default name with one that matches *exactly* the name of the variable being passed in from the external system.
6. Under **Usage**, select **Global (any topic can access)**, and **External sources can set values**.
7. Under **Reference**, select the three dots (**⋮**) in the upper-right corner, and select **Get value from this node if empty**.
8. (Optional) Set a timeout delay, in milliseconds. This value determines how long your agent can wait for the variable to be set by an external source before timing out and continuing with the default value you set in the **Set variable value** node. This setting is relevant in scenarios where the variable depends on a long-running or asynchronous process, but your agent must respect a maximum latency to ensure a good user experience.

    For variables coming from Omnichannel for Customer Service, use a value of 10 seconds (10,000 ms) as a maximum wait time.
9. In the **Set variable value** node, enter the default value to use if the timeout is reached. At runtime, your agent expects values with the same data type. If you want this default value to be an empty string, use `Text("")` as a formula.

    ![Screenshot of the configuration for a global variable to be set from an external source.](media/authoring-variables-bot/context-variable-with-timeout.png)
10. For any other values you expect to come from an external system, add more **Set variable value** nodes to your dedicated topic, and configure the required global variables in the same fashion.

When you configure your agent this way, it's ready to test. When the agent is invoked, instead of waiting indefinitely for all variables to be populated, your agent can immediately start sending any messages that aren't dependent on the variables being passed in. When your agent attempts to access a variable that's being set externally, it pauses until the value arrives or the timeout occurs.

Important

During the normal flow of a conversation, if your agent sets a variable that would otherwise come from an external value, the value set from within your agent prevails. Any value passed in context is ignored. This rule prevents your agent from overwriting values intentionally set in topics.

# [Teams plan](#tab/teamsPlan)
You can set a global variable to be initialized from an external source. This action lets the agent start the conversation with some context.

For example, a customer brings up an agent chat from your website, and the site already knows the customer's name. You let the agent know the user's name before starting the conversation, and the agent can have a more intelligent conversation with the customer without having to ask for their name again.

1. Select the global variable you want.
2. On the **Variable properties** panel, select **External sources can set values**.

---

## Set global variables in an embedded agent

# [Web app](#tab/webApp)
If you're [embedding your agent in a simple web page](publication-connect-bot-to-web-channels#add-your-agent-to-your-website), you can append variables and their definitions to the agent's URL. Or, if you'd like a little more control, you can use a `<script>` code block to call and use variables programmatically.

The variable name in the query string of the URL must match the name of the global variable without the `Global.` prefix. For example, for a global variable `Global.UserName` use only `UserName` in the query.

The following examples use a basic declaration for the variables. In a production scenario, you might pass in another variable that already stores the user's name (for example, if you have the user name from a sign-in script) as the query parameter or variable definition.

Append the variables and their definitions to the agent's URL as [query string parameters](https://en.wikipedia.org/wiki/Query_string) in the format `botURL?variableName1=variableDefinition1&variableName2=variableDefinition2`.

For example:

- You have a global variable named `Global.UserName`.
- Your agent's URL is *https://web.powerva.microsoft.com/webchat/bots/12345*.
- To pass in the user's name when starting an agent conversation on your website, attach the `UserName=` query string as: *https://web.powerva.microsoft.com/webchat/bots/12345?UserName=Ana*.

The parameter name is case-insensitive: `username=Ana` also works in this example.

# [Teams plan](#tab/teamsPlan)
You can add variables and their definitions if you're simply [embedding your agent in a simple webpage](publication-connect-bot-to-web-channels#add-your-agent-to-your-website). Or, you can use a `<script>` code block to call and use variables programmatically.

Note

The variable name in the query string must match the global variable name, without the `bot.` prefix. For example, the global variable `bot.UserEmail` must appear as `UserEmail=`.

The following examples use a basic declaration for the variables. In a production scenario, you might pass in another variable that already stores the user's name (for example, if you have the user name from a sign-in script) as the query parameter or variable definition.

1. Append the variables and their definitions to the agent's URL as [query string parameters](https://en.wikipedia.org/wiki/Query_string) (in the format of `botURL?variableName1=variableDefinition1&variableName2=variableDefinition2`), for example:

    - You have a global variable named `bot.UserEmail`.
    - Your agent's URL is *https://web.powerva.microsoft.com/webchat/bots/12345*.
    - To pass the user name when starting an agent conversation on a website, attach the `UserEmail=` query string as: *https://web.powerva.microsoft.com/webchat/bots/12345?UserEmail=Ana@contoso.com*.
2. The parameter name is case-insensitive: `useremail=Ana@contoso.com` also works in this example.

---

## Add global variables to a custom canvas

You can also add the variable to a [custom canvas](customize-default-canvas).

# [Web app](#tab/webApp)
1. In the `<script>` section on the page where you have your agent, define the variables as follows, substituting `variableName1` for the variable name without the `Global.` prefix and `variableDefinition1` for the definition. Separate multiple variables with commas (`,`).

    ```html
       const store = WebChat.createStore({}, ({ dispatch }) => next => action => {
         if (action.type === 'DIRECT_LINE/CONNECT_FULFILLED') {
           dispatch({
              type: "WEB_CHAT/SEND_EVENT",
              payload: {
                name: "pvaSetContext",
                value: {
                   "variableName1": "variableDefinition1",
                   "variableName2": "variableDefinition2"
                }
              },
            });
          }
            return next(action);
        });
    ```
2. In your `<script>` section, call the `store` when you embed your agent, as in the following example where `store` is called just before where `styleOptions` is called (you must replace the `BOT_ID` with your agent's ID):

    ```html
    const BOT_ID = "12345-5678";
    const theURL = "https://powerva.microsoft.com/api/botmanagement/v1/directline/directlinetoken?botId=" + BOT_ID;

    fetch(theURL)
        .then(response => response.json())
        .then(conversationInfo => {
            window.WebChat.renderWebChat(
                {
                    directLine: window.WebChat.createDirectLine({
                        token: conversationInfo.token,
                    }),
                    store,
                    styleOptions
                },
                document.getElementById('webchat')
            );
        })
        .catch(err => console.error("An error occurred: " + err));
    ```

# [Teams plan](#tab/teamsPlan)
1. In the `<script>` section on the page where you have your agent, define the variables as follows, substituting `variableName1` for the variable name without the `bot.` prefix and `variableDefinition1` for the definition. Separate multiple variables with commas `,`.

    ```html
       const store = WebChat.createStore({}, ({ dispatch }) => next => action => {
         if (action.type === 'DIRECT_LINE/CONNECT_FULFILLED') {
           dispatch({
              type: "WEB_CHAT/SEND_EVENT",
              payload: {
                name: "pvaSetContext",
                value: {
                   "variableName1": "variableDefinition1",
                   "variableName2": "variableDefinition2"
                }
              },
            });
          }
            return next(action);
        });
    ```
2. Within your `<script>` section, call the `store` when you embed your agent, as in the following example where `store` is called just before where `styleOptions` is called (you must replace the `BOT_ID` with your ID):

    ```html
    const BOT_ID = "12345-5678";
    const theURL = "https://powerva.microsoft.com/api/botmanagement/v1/directline/directlinetoken?botId=" + BOT_ID;

    fetch(theURL)
        .then(response => response.json())
        .then(conversationInfo => {
            window.WebChat.renderWebChat(
                {
                    directLine: window.WebChat.createDirectLine({
                        token: conversationInfo.token,
                    }),
                    store,
                    styleOptions
                },
                document.getElementById('webchat')
            );
        })
        .catch(err => console.error("An error occurred: " + err));
    ```

---

## Authentication-related global variables

Depending on the agent's authentication setup, you have a set of global variables associated with the selected authentication provider. Learn more about which set of variables are available and how to use them in [Add user authentication to topics](advanced-end-user-authentication).

## Related information

- [Work with variables](authoring-variables)
- [Customize the look and feel of an agent](customize-default-canvas)

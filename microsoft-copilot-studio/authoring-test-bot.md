---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-test-bot
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "y/g6zOGJeRX2fr0BNUSnRIcH4E4="
last_modified: Fri, 04 Dec 2026 03:26:30 GMT
learn_updated_at: 2026-11-19T19:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-test-bot
sha256: be0ed73128429fff0e33e9c320ee6033cf110a82e1633a20109e4ddbea3b8de9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Test your agent - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

As you design your agent in Copilot Studio, use the test panel to see how the agent leads a customer through the conversation. It's a good way to make sure your topics work and that conversations flow as you expect.

When you test an agent that uses generative orchestration, you can follow the orchestrator's plan in real time on the [activity map](authoring-review-activity#real-time-activity-map-during-testing). Close the activity map if you want to follow through the conversation path step by step with tracking between topics turned on.

In addition to testing your agent in the **Test your agent** panel, you can create test sets of multiple queries for automated testing. Learn more in [Create test cases to evaluate your agent (preview)](analytics-agent-evaluation-create).

## Use the test chat

# [Web app](#tab/webApp)
Use the **Test your agent** panel to walk through your agent conversations as a user. It's a good way to make sure your topics are working and that conversations flow as you expect.

In addition to testing your agent in the **Test your agent** panel, you can create test sets of multiple queries for [automated testing](analytics-agent-evaluation-create). To start an automated test, select the **Evaluate**![](media/authoring-test-bot/eval-button-in-test-chat.png) icon.

To preview a conversation:

1. If the **Test your agent** panel is hidden, open it by selecting **Test** at the top of any page.
2. In the field at the bottom of the **Test your agent** panel, enter some text. If the text is similar to a trigger phrase for a topic, that topic begins.
3. Select the agent response in the test chat. This action takes you to the topic and the node that sent the response. Nodes that fired have a colored checkmark and a colored bottom border.

    ![Screenshot of a node displaying a colored checkmark and border.](media/authoring-test-bot/colored-checkmark.png)

    As you continue the conversation within the active topic, notice that each node that fires is marked with the checkbox and bottom border, and centered on the canvas.
4. If you want to follow the whole conversation automatically as it moves from topic to topic, select the three dots (**…**) at the top of the test panel and turn on **Track between topics**. For an agent that uses generative orchestration (default), consider turning off **Show activity map when testing** to avoid having to collapse the activity map at every conversation turn.
5. Continue the conversation until you're satisfied that it flows as intended.

Tip

You can update a topic at any time while interacting with the agent. Save your topic to apply changes and continue the conversation with your agent.

Your conversation isn't automatically cleared when you save a topic. If you want your agent to forget the test conversation and start over, select the **Start new test session**![](media/authoring-test-bot/icon-new-test-session-14-pixels.png) icon at the top of the panel.

You can use queries you send in the test chat to [create automated test sets](analytics-agent-evaluation-create) for evaluating your agent.

# [Teams plan](#tab/teamsPlan)
1. If the **Test bot** panel is hidden, select **Test** on the top menu bar.
2. Unless you want to continue an earlier conversation, select the **Reset**![](media/authoring-test-bot/icon-reset-test-bot-20-pixels.png) icon at the top of the **Test bot** panel to clear the previous conversation. Clearing previous conversations makes it easier to see the flow of the topic you want to test.
3. At the **Type your message** prompt at the bottom of the **Test bot** panel, enter a trigger phrase for the topic you want to test. The trigger phrase starts the topic's conversation, and the **Test bot** panel displays the bot responses and any response choices you specified.
4. Continue the conversation and verify that it flows as expected. If you want to follow the conversation automatically as it moves from topic to topic, turn on **Tracking between topics** at the top of the panel. You can turn it off if you prefer to focus on a specific topic.
5. Select any response in the test chat. This action takes you to the originating node in the topic editor. The test panel automatically resets itself when you save changes to a topic.

# [Teams app](#tab/teamsApp)
1. If the **Test bot** panel is hidden, select the **Test your chatbot** icon at the bottom of the left pane.
2. Unless you want to continue an earlier conversation, select the **Reset** icon ![](media/authoring-test-bot/icon-reset-test-bot-20-pixels.png) at the top of the **Test bot** panel to clear the previous conversation. Clearing previous conversations makes it easier to see the flow of the topic you want to test.
3. At the **Type your message** prompt at the bottom of the **Test bot** panel, enter a trigger phrase for the topic you want to test. The trigger phrase starts the topic's conversation, and the **Test bot** panel displays the bot responses and user response choices you specified.
4. Continue the conversation and verify that it flows as expected. If you want to follow the conversation automatically as it moves from topic to topic, turn on **Tracking between topics** at the top of the panel. You can turn it off if you prefer to focus on a specific topic.
5. Select any response in the test chat. This action takes you to the originating node in the topic editor. The test panel automatically resets itself when you save changes to a topic.

---

## Test variable values

You can observe the values of your variables as you test your agent.

1. Select **Variables** on the secondary toolbar. The **Variables** panel appears.
2. Switch to the **Test** tab and expand the desired variable categories. As you proceed with your test conversation, you can monitor the value of the variables in use.

    ![Screenshot of the Test tab of the Variables panel showing one topic variable with a value and one that doesn't have a value.](media/authoring-test-bot/variables-pane-test-tab.png)
3. To inspect variable properties, select the desired variable. The [Variable properties](authoring-variables#variable-properties-panel) panel appears.

## Save conversation snapshots

While you're testing your agent, you can capture the content of the conversation and diagnostics data, and save it. You can then analyze the data to troubleshoot issues, such as the agent not responding in the way you expect.

Warning

The snapshot file contains all your agent content, which might include sensitive information.

# [Web app](#tab/webApp)
1. At the top of the **Test your agent** panel, select the three dots (**…**), and then select **Save snapshot**. A message appears, notifying you that the snapshot file might include sensitive information.
2. Select **Save** to save the agent content and conversational diagnostics in a .zip archive named *botContent.zip*.

    The *botContent.zip* archive contains two files:

    - *dialog.json* contains conversational diagnostics, including detailed descriptions of errors.
    - *botContent.yml* contains the agent's topics and other content, including entities and variables.

# [Teams plan / Teams app](#tab/teamsPlan+teamsApp)
1. At the top of the **Test bot** panel, select the three dots (**⋮**), and then select **Save snapshot**. A message appears, notifying you that the snapshot file might include sensitive information.
2. Select **Save** to save the bot content and conversational diagnostics in a .zip archive named *DSAT.zip*.

    The *DSAT.zip* archive contains two files:

    - *dialog.json* contains conversational diagnostics, including detailed descriptions of errors.
    - *botContent.json* contains the bot's topics and other content, including entities and variables.

---

## Manage connections

If your agent requires [user connections](configure-enduser-authentication), you can manage the connections used by your test chat: Select the three dots (**…**) at the top of the test panel, and then select **Manage connections**.

Important

The **Test your agent** panel is for design-time validation and doesn't fully replicate all published channel behaviors. Timer-based and background-triggered events, including inactivity triggers, might not fire or surface follow-up messages in the test panel even when the agent is configured correctly. To validate inactivity-triggered behavior, publish the agent and test it in a supported channel such as Microsoft Teams. Don't treat the test panel as authoritative validation for inactivity-based scenarios.

## Report issues

Help us improve Copilot Studio by reporting issues. All information collected remains anonymous.

# [Web app](#tab/webApp)
1. At the top of the **Test your agent** pane, select the three dots (**…**), and then select **Flag an issue**.
2. Select **Flag issue**. This action sends your conversation ID to Microsoft. The ID is a unique identifier that Microsoft uses to troubleshoot problems in a conversation. When you report an issue, you don't send other information, such as what is stored in a conversation snapshot file.

# [Teams plan / Teams app](#tab/teamsPlan+teamsApp)
1. Select the **Flag an issue**![](media/authoring-test-bot/icon-flag-issue-teams-plan-20-pixels.png) icon on the **Chat** banner at the top of the **Test bot** panel.
2. Select **Flag issue**. This action sends your conversation ID to Microsoft. The ID is a unique identifier that Microsoft uses to troubleshoot problems in a conversation. When you report an issue, you don't send other information, such as what is stored in a conversation snapshot file.

---

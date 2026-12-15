---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-template-topics
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "w33PP+UVvmft687R+hP5QVtMyaI="
last_modified: Fri, 04 Dec 2026 11:27:30 GMT
learn_updated_at: 2026-08-19T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-template-topics
sha256: edcb9c2acb6791829043bdf7b39fb114867688cc1c4d1a5567de936b7db93746
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Explore lesson topics in classic chatbots - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

Note

This legacy article only applies to classic chatbots created in the Microsoft Copilot Studio app for Microsoft Teams.

The Copilot Studio app for Microsoft Teams includes sample topics with every new agent. These samples range from simple to complex scenarios that use [conditional branching](authoring-using-conditions), [variables](authoring-variables), and [custom entities](advanced-entities-slot-filling).

The topics are functional but aren't designed for production use.

## Available sample topics

Each lesson topic is designed to teach you how to use the authoring canvas to create basic and advanced bot conversations.

You should start with **Lesson 1 - A simple topic** and work through each lesson in order.

### Lesson 1 - A simple topic

This topic responds to questions about store hours.

### Lesson 2 - A simple topic with a condition and variable

This topic shows you how to create a question that asks customers which store they're interested in and keeps the response in a [variable](authoring-variables). In this example, **pva\_StoreLocation** is the variable that stores the customer's response when you ask for their preferred store location. The condition uses this variable to determine which store's hours to return.

### Lesson 3 - A topic with a condition, variables, and a prebuilt entity

This topic asks customers which state they would like their order to be shipped. The chatbot uses the prebuilt **State** [entity](advanced-entities-slot-filling) to recognize the name of a US state in the customer's response, and stores it in the **pva\_State** variable.

A condition uses the **pva\_State** variable to determine which message to send to the customer. Another condition uses the customer's response to a multiple-choice question, stored in the variable **pva\_Item**, to determine which product to order.

When you use entities in your topic, the bot can identify key information from what the user types and automatically stores that information in your variables.

For example, if you type "I want to buy a red car," the bot doesn't need to ask which color car, because the bot recognizes the **Color** entity in what you typed. The bot then skips the question where you asked for color.

### Lesson 4 - A topic with a condition, variables, and a custom entity

This topic has a conditional branch, a variable, and a [custom entity](advanced-entities-slot-filling#custom-entities).

You can see the chatbot bypass a follow-up question. For example, try testing with the phrase "I want a business laptop" in the testing pane.

## Use sample topics to understand how topics work

1. Go to the **Topics** page for your classic chatbot.
2. Select **Lesson 1 - A simple topic**.
3. Select **Details**, and review the title and description that appear on the **Details** panel.

    ![Screenshot that shows where the details button is located and how it reveals the topic name and description.](media/authoring-template-topics/topic-details-teams.png)
4. Select **Trigger phrases**, and review the trigger phrases for this topic.

    ![Screenshot that shows where the Trigger phrases button is located and how it reveals the trigger phrases for this topic.](media/authoring-template-topics/topic-trigger-phrases-teams.png)
5. To review the conversation flow for this classic chatbot, select each topic. The flow includes expected user responses, decision points, and entity references. The following sample is from **Lesson 2 - A simple topic with a condition and variable**.

    [![Screenshot that shows the topic flow overview for Lesson 2.](media/authoring-template-topics/topic-flow-overview.png)](media/authoring-template-topics/topic-flow-overview.png#lightbox)

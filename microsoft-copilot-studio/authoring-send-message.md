---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-send-message
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4yYKDGlph2T64F6doz90ZNtvRWw="
last_modified: Fri, 04 Dec 2026 04:51:25 GMT
learn_updated_at: 2026-11-10T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-send-message
sha256: 95726d45f61942ae507ce628e72f7d22e4b99146947630e643a1ef6ed417a7f7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Send a message - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

The **Message** node, within the flow of a topic, sends a message from the agent to the user. Messages can be simple text messages, but they can also include richer components, such as images, videos, quick replies, and cards.

Tip

The **Question** node has all the capabilities of the **Message** node.

## Send a text message

1. Open the topic you want.
2. Select the **Add node** icon ![](media/authoring-send-message/icon-add-node-20px.png) under the node after which you want your agent to send a message, and select **Send a message**.
3. In the text box, enter the message you want the agent to send.

    ![Screenshot of a Message node on the Copilot Studio authoring canvas.](media/authoring-send-message/message-node.png)
4. Optionally, use the tools on the node's menu bar to add:

    - basic formatting (bold, italic, bulleted, numbered)
    - variables
    - message variations and speech overrides
    - images
    - videos
    - basic cards
    - Adaptive Cards
    - quick replies

Tip

Rename nodes to make them easier to identify. Select the node's name field to update the name directly, or select the three dots (**…**) of the node and select **Rename** from the menu. You can also rename nodes in the [code editor](authoring-create-edit-topics#edit-topics-by-using-the-code-editor).

It's not possible to rename **Trigger** nodes and **Go to step** nodes.

Node names can be up to 500 characters in length.

## Insert a variable in a message

1. Select the message you want.
2. Select the **Insert variable** icon (**{x}**) on the node's menu bar.
3. In **Select a variable**, switch to the tab that matches the scope of the variable you want to use. Learn more in [Variables overview](authoring-variables-about).
4. Select the variable you want. Use the search box if needed.

## Use message variations

When you add message variations, the agent randomly picks one of them to use each time the node is triggered.

### Add a message variation

1. Select **Add** on the node's menu bar, and then select **Message variation**.
2. Enter what you want the agent to say in the text box. Select outside of the **Message** node to add your variation to the list of messages.
3. Repeat these steps to add more variations.

### Remove a message variation

1. Select a **Message** node with a variation.
2. Select the variation you want to remove, and then select the **Remove variation** icon ![](media/authoring-send-message/icon-trash-20px.png) in the corner.

## Add an image

To add an image, you need a URL-hosted image.

1. On the node's menu bar, select **Add** and select **Image**.
2. In the **Image properties** panel, enter the URL of your image.
3. Optionally, enter a title for the image.

## Add a video

1. On the node's menu bar, select **Add**, and then select **Video**.
2. In the **Video properties** panel, under **Media URL**, enter the URL of your video. The URL can either be a direct link to a publicly accessible MP4 file or a YouTube URL.
3. Optionally, enter a **Title**, **Subtitle**, **Image URL** (the URL of a publicly accessible image file), or **Text** to show alongside the video on the card. You can also add buttons, which have the same properties as quick replies.

## Add a basic card

A basic card is a general-purpose card used for adding text, images, and interactive elements to an agent response message.

1. On the node's menu bar, select **Add**, and then select **Basic card**.
2. In the **Basic Card properties** panel, fill in the properties for the content of your card. You can also add buttons, which have the same properties as quick replies.

## Add an Adaptive Card

If a message node informs users of your store's hours, you could, for example, create an [Adaptive Card](adaptive-cards-overview) showing the hours with an image of the store. Adaptive Cards are platform-agnostic cards that you can customize. In the Adaptive Card designer, you can build an Adaptive Card from elements or author the JSON payload for your card directly in the card payload editor.

Note

On Adaptive Cards, images provided through a connector, such as SharePoint, might appear blurred or they might be replaced with a generic icon.

1. On the node's menu bar, select **Add**, and then select **Adaptive card**.
2. In the **Adaptive Card properties** panel, select **Edit adaptive card**. The Adaptive Card designer opens.
3. Enter the JSON literal for your card in the card payload editor pane, and select **Save**. A preview of the card appears on your **Message** node.

## View multiple media cards in the same node and remove a card

If you add two or more media cards to a node, the following display options are available:

- **Carousel** (default) displays one card at a time.
- **List** displays all cards as a vertical list.

To present your cards as a vertical list, select one of the cards and select the **List** icon ![](media/authoring-send-message/icon-list-20px.png) on the menu bar of the node. Proceed in the same fashion, selecting the **Carousel** icon ![](media/authoring-send-message/icon-carousel-20px.png) if you want to present your cards as a carousel.

To remove a card, select it and then select the **Remove** icon ![](media/authoring-send-message/icon-trash-20px.png) in the corner of the card.

## Use quick replies

Important

- Some channels don't support quick replies. In such cases, the quick-reply buttons aren't available during conversations with your agent.
- Some channels limit the number of quick replies shown at once.
- In Microsoft Copilot, quick-reply buttons shown in an earlier turn don't reappear after you leave a conversation and then return to it.

Add quick replies to a message to suggest responses or actions to the customer. Actions taken by the customer go back to the agent.

When the customer selects a quick reply, it appears in the chat history until the agent or the customer sends another activity.

A customer can select a quick reply or type directly in the chat. To require the user to choose an option from a list, use a multiple-choice **Question** node instead.

### Add a quick reply

1. On the node's menu bar, select **Add** and select **Quick reply**.
2. In the **Quick replies** box on the **Message** node, enter the desired quick replies, one by one.

    ![Screenshot of quick replies on a Message node.](media/authoring-send-message/quick-reply.png)

### Change the action type for a quick reply

You can configure quick replies to perform different types of actions.

1. Select the **Quick replies** box to open the **Quick replies properties** panel.

    ![Screenshot of the 'Quick replies properties' panel.](media/authoring-send-message/quick-reply-properties.png)
2. Select the value you want for **Type**:

    - **Send a message** (default): Send a message to the agent and show it in the chat history.
    - **Open URL**: Open a URL. The URL must start with `https://`.
    - **Make a call**: Call a phone number. Enter the prefix `PhoneNumber:` immediately followed by the phone number—for example, `PhoneNumber:1234567890`.
    - **Send a hidden message to the agent**: Send a message to the agent, but hide it from the chat history.

    Different properties appear, depending on the type you select. To see more properties, expand **Advanced options**.

## Add a speech message override

On voice-enabled channels such as Omnichannel for Customer Service, the message text is used for both text display and voice. However, you can override the text message with a different one for speech.

1. Select the **Message** node.
2. In the upper-right corner, expand the selector and select **Speech**.

    ![Screenshot of a Message node, with the Speech option highlighted.](media/authoring-send-message/select-speech-mode-message.png)
3. Enter what you want the agent to say.
4. Optionally, add variations for the speech message.
5. Optionally, add SSML to your speech message (and variations, if any) to control *how* the agent speaks the message.

## Use SSML to customize speech responses

Speech Synthesis Markup Language (SSML) is an XML-based markup language that specifies how text is converted into synthesized speech. SSML is one of the many ways Copilot Studio can make your agent's responses sound like natural speech.

1. Select the speech message you want to customize.
2. On the menu bar, expand **SSML tags**, and then select the tag you want to add.

    | SSML tag | Description |
    | --- | --- |
    | Audio | Add prerecorded audio. |
    | Break | Insert pauses or breaks between words. |
    | Emphasis | Add levels of stress to words or phrases. |
    | Prosody | Specify changes to pitch, contour, range, rate, and volume. |

    You can add multiple tags to a single speech message. You can also manually enter SSML tags that don't appear on the menu. Learn more in [Speech Synthesis Markup Language (SSML) overview](/en-us/azure/ai-services/speech-service/speech-synthesis-markup) in the Microsoft Azure AI Speech service documentation.

    ![Screenshot of a speech message with SSML tags.](media/authoring-send-message/ssml-tagged-speech.png)

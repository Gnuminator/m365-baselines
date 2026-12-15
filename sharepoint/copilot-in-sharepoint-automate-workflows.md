---
source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-automate-workflows
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "u6SNCOGBpK69Vy7bIJAUAeACrOA="
last_modified: Fri, 04 Dec 2026 02:58:18 GMT
learn_updated_at: 2026-09-25T11:57:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/copilot-in-sharepoint-automate-workflows
sha256: b64e75fa3f959b9bc2fc80d105d5a2dbe4a7996f51ee77b2d7593f419691547d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Automate workflows in a SharePoint document library - SharePoint in Microsoft 365

Copilot in SharePoint enables you to set up automations in your document library by describing what you want to happen using natural language. You don't need to know technical terms or navigate complex menus. Simply describe your intent and an appropriate workflow rule is suggested and configured.

## Launch the quick action

1. In the lower-right corner of your document library, select the Copilot in SharePoint icon.
2. From the **quick actions** menu, select **Set up rules**.
3. The chat panel opens and displays a list of suggested actions related to the creation of rules.

    Note

    If this is the first time using Copilot in SharePoint in the library, the system automatically generates up to three suggested columns based on the available files. These columns are auto-populated with metadata and can be useful when creating rules.

## Use a suggested prompt

1. From the chat panel, select an action. For this example, use **Send notification**.
2. In the chat box, review the instruction provided. If needed, modify the text to better suit your intent. When ready, select **Send** (![Screenshot of the send icon in the chat box.](sharepointonline/media/knowledge-agent/chat-box-send-icon.png)) to submit your action.
3. Based on your prompt, the system generates a rule. Review the rule and select **Create** to set up the rule.

    ![Screenshot of the Create a rule page.](sharepointonline/media/knowledge-agent/knowledge-agent-create-a-rule.png)
4. The chat panel summarizes the rule conditions.

    ![Create a rule from the suggested prompt](sharepointonline/media/knowledge-agent-automate-workflows/create-a-rule-from-the-suggested-prompt.jpg)

## Enter a custom prompt

1. In the chat panel's text box, enter your own automation instruction. When requesting a rule, specify the condition in which it should run and the action that should happen. This condition ensures the rule meets your needs.

    ![Create a rule for Serena Ribeiro](sharepointonline/media/knowledge-agent-automate-workflows/create-a-rule-for-serena-ribeiro.jpg)

    Tip

    You can use Copilot in SharePoint to perform four actions: email, move, copy, and set value. Here are some sample prompts:

    - Send an email (for example, "Email me when a contract is approved" or "Notify me when new files are added and the release date is in 2025")
    - Move a file (for example, "Move reviewed invoices to the Verified Expenses folder")
    - Copy a file (for example, "Copy all Northwind Traders invoices to the Northwind folder")
2. Select **Send** (![Screenshot of the send icon in the chat box.](sharepointonline/media/knowledge-agent/chat-box-send-icon.png)) to submit your prompt.
3. Based on your prompt, a rule is generated. Review the rule created and select **Create** to set up the rule.

    ![Screenshot of the Create a rule page showing the generated rule.](sharepointonline/media/knowledge-agent/knowledge-agent-generated-rule.png)
4. The chat panel summarizes the rule conditions.

    ![Create a rule for Serena Ribeiro _ in chat response](sharepointonline/media/knowledge-agent-automate-workflows/create-a-rule-for-serena-ribeiro-in-chat-reponse.jpg)

## Save your changes

1. When you're ready to save the rule you created and any other changes you made, select **Save changes**.
2. On **Save changes to library?**, confirm the changes and then select **Apply changes**.
3. You're returned to the updated library, and the rule runs automatically whenever the defined conditions are met.

    Tip

    If you want to see all of the rules in your document library, from the header select **Automate** &gt; **Rules** &gt; **Manage rules**. ![Screenshot showing the path to view all rules in your library.](sharepointonline/media/knowledge-agent/knowledge-agent-rules-path.png)

## Requirements and limitations

- **Supported rule triggers**: A new item is created, an item is modified, or an item is deleted.
- **Supported rule actions**: Email, move, copy, and set value.
- **Supported languages**: All languages supported through [Microsoft Copilot](https://support.microsoft.com/topic/26de43a1-c176-4908-bef7-29c8c37ac7ce) for text-based prompts and responses, but it can only process files in English.
- **Limitations**:

    - Encrypted files can't be analyzed to run rules.
    - The "date approaches" trigger for rules isn't yet supported by Copilot in SharePoint.
    - The translate and delete rule actions aren't yet supported by Copilot in SharePoint. Organizations with [pay-as-you-go billing](/en-us/microsoft-365/documentprocessing/syntex-azure-billing) set up can translate files using AI capabilities, but they incur costs on their pay-as-you-go meter.
    - Multi-step prompts to create new columns and configure a rule in one step don't yet work for the set value action.
    - You can create up to 15 rules per list or library.
    - You can't apply rules to multi-line text columns.

        - Rules don't support email-enabled security groups for notifications.
- **Notifications**: Copilot sends emails from *no-reply@sharepointonline.com* to specified individuals.

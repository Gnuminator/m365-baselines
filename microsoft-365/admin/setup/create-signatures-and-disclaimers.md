---
source: https://learn.microsoft.com/microsoft-365/admin/setup/create-signatures-and-disclaimers
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "4xJTA2Kxi/Myyjhp/imyl+CaQOI="
last_modified: Tue, 15 Dec 2026 18:11:24 GMT
learn_updated_at: 2026-12-15T17:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/admin/setup/create-signatures-and-disclaimers?view=o365-worldwide
sha256: ee4338c4931ff4b5c410cb0da9f64a8e6bbeb7a0ae01ec09a4d247f1c2f59066
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create Organization-wide Email Signatures and Disclaimers - Microsoft 365 admin

Create organization-wide email signatures in Microsoft 365 to ensure consistent branding and legal compliance across all outgoing messages. You can set up email signatures to apply to all messages or specific messages based on conditions like recipient or content patterns. This guide shows you how to create and manage these signatures using the Exchange admin center.

## Create a signature that applies to all messages

To learn how to [Create a company-wide email signature](https://go.microsoft.com/fwlink/?linkid=2198031), watch the following video.

Organization-wide signatures are called **disclaimers**, regardless of what they include. For example, they can just be a signature, or they can also include your address, legal disclaimer, or other information.

To create a signature that applies to all messages, follow these steps:

1. Sign in to the [Exchange admin center](https://admin.exchange.microsoft.com/#/).

    Tip

    You can also get to the Exchange admin center from the Microsoft 365 admin center. Sign in to the [Microsoft 365 admin center](https://admin.cloud.microsoft/) and then from the left navigation bar, select **… Show all**. Under **Admin centers**, select **Exchange**.
2. From the left navigation bar, select **Mail flow** to expand it.
3. Under **Mail flow**, select **Rules**.
4. In the **Rules** page, select **+ Add a rule**, and then select **Apply disclaimers**.
5. In the **Select rule conditions** page in the **New transport rule** pane:

    1. In the **Name** field, enter a name for the rule.
    2. Select the **Apply this rule** drop-down menu and then select **Apply to all messages**.
    3. Select the **Do the following** drop-down menus and select **Apply a disclaimer to the message** in the left menu and **append a disclaimer** in the right menu.
    4. Under the **Do the following** drop-down menu:

        1. Select the **Enter text** link. In the **specify disclaimer text** pane that opens, enter the text of your disclaimer, and then select **Save**.
        2. Select the **Select one** link. In the **specify fallback option** pane that opens, select **Wrap**, and then select **Save**. This option only applies if the disclaimer can't be added because of encryption or other mail setting that blocks the signature. When **Wrap** is selected, the signature is wrapped in a message envelope.
    5. If desired, select the **Except if** drop-down menus, and then choose whether you want an exception for one of the listed items in the left menu and the condition in the right menu.
    6. Select **Next**.
6. In the **Set rule settings** page in the **New transport rule** pane:

    1. Under **Rule mode**, select **Enforce** to turn on the disclaimer immediately. To test the disclaimer first, select either **Test with Policy Tips** or **Test without Policy Tips** instead.
    2. Select a severity level in the **Severity** drop-down menu.
    3. Select **Activate this rule on** and specify a date to activate the rule.
    4. If desired, select **Deactivate this rule on** and specify a date to deactivate the rule.
    5. If desired, select **Stop processing more rules**. Select this check box to avoid applying additional rules after this rule processes a message.
    6. If desired, select **Defer the message if rule processing doesn't complete**. Select this check box to resubmit the message for processing. By default, the rule is ignored, and delivery of the message continues as normal.
    7. For the **Match sender address in message** drop-down menu, leave it at the default of **Header**. This option isn't relevant in this scenario since the rule applies to all messages.
    8. Select **Next**.
7. In the **Review and finish** page in the **New transport rule** pane, review the settings for the new rule, and then select **Finish**.
8. When the rule finishes saving, select **Done**.

## Limitations of organization-wide email signatures

The following limitations are limitations when managing email signatures in Microsoft 365:

- You can't insert the signature directly under the latest email reply or forward.
- Users can't see server-side email signatures in their **Sent Items** folders.
- You can't embed images in email signatures.
- Rules skip lines that contain variables they can't update. For example, if you use a variable for a user's phone number but the phone number isn't provided for a user, the system skips the line containing the variable.

Tip

Some of these limitations can be overcome by using non-Microsoft tools. To find tools that add capabilities and help manage email signatures and disclaimers, search for `email signature software`. Several of these tools are from Microsoft Gold Partners.

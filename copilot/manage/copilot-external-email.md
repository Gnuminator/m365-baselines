---
source: https://learn.microsoft.com/copilot/manage/copilot-external-email
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "q5oLXdk0BNpOFD17M19P1VcEMzU="
last_modified: Tue, 08 Dec 2026 20:33:32 GMT
learn_updated_at: 2026-12-08T18:49:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/copilot-external-email
sha256: cb3340908b8e6b7b8c3b067b537a40c0cb1130bb85c5284ad324bf0c15bc4a3d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage sending external email from Microsoft Copilot

Copilot Cowork can send, reply to, and forward email for users, both inside and outside your organization. It asks for the user's approval before sending, so nothing goes out without their OK. Scheduled and event-driven tasks carry over the approvals users give when they set them up, so recurring emails can run on their own.

If your organization wants more control over how emails sent to external users are reviewed and approved, use the **External email in Microsoft Copilot** setting in the Microsoft 365 admin center (**Copilot** &gt; **Settings**). You can require user approval for every external email, including every scheduled or event-driven task run, or prevent Cowork from sending external email by having it save messages to the user's Outlook **Drafts** folder instead, with exceptions for trusted domains you choose. The setting applies to everyone in your organization.

Important

Copilot follows your existing Exchange Online and Outlook policies when it sends email. This setting can add restrictions on external email, but it can't allow Copilot to send email that those policies block.

## Before you begin

| Requirement | Details |
| --- | --- |
| Admin role | To change this setting, you need the **AI Administrator** or **Global Administrator** role. If you have the **AI Reader** or **Global Reader** role, you can view the setting but can't change it. For more information, see [About admin roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles). |
| Licenses | The setting appears only if your organization has Microsoft 365 Copilot licenses. |
| Scope | The setting applies to all users in your organization. You can't apply it to specific users or groups. |
| Supported experiences | Copilot Cowork. |

## What counts as external email

Copilot treats a recipient as external when the recipient's email domain isn't one of your organization's [accepted domains in Exchange Online](/en-us/exchange/mail-flow-best-practices/manage-accepted-domains/manage-accepted-domains).

- The setting applies when Copilot sends, replies to, replies all to, or forwards an email.
- If an email has more than one external recipient, Copilot applies the most restrictive result to the whole email. Copilot doesn't remove recipients from an email.

## Options for external email

| Option | What happens |
| --- | --- |
| **Send external email without user approval** (default) | Cowork asks the user before it sends external email. For scheduled and event-driven tasks, the user approves sending once, when they set up the task. |
| **Require user approval before sending external email** | Users approve every external email, including every scheduled or event-driven task run that sends external email. A recurring or automated task completes its other steps, and then waits for the user to approve the email. Nothing goes out without approval. If the user doesn't respond, Cowork saves the email as a draft and marks the run as needing attention. |
| **Save external email as drafts** | Cowork doesn't send external email. Instead, it tells the user that external email needs their review in Outlook and saves it to the user's **Drafts** folder so the user can review and send it. You can add exceptions for specific domains. |

If you never change this setting, Copilot behaves as if **Send external email without user approval** is selected.

[![Screenshot of the External email in Microsoft Copilot settings panel in the Microsoft 365 admin center.](media/copilot-external-email/external-email-copilot.png)](media/copilot-external-email/external-email-copilot.png#lightbox)

## Choose how Copilot handles external email

1. Sign in to the [Microsoft 365 admin center](https://admin.microsoft.com).
2. Go to **Copilot** &gt; **Settings**, and then select **View all**.
3. Select **External email in Microsoft Copilot**.
4. Under **Choose how Copilot handles external email**, select an option.
5. If you selected **Save external email as drafts**, you can add exceptions for specific domains.
6. Select **Save**.

## Add exceptions for specific domains

Domain exceptions are available only when you select **Save external email as drafts**. Use them to create exceptions for trusted domains, so email to those domains isn't held to your most restrictive setting.

1. Select **Allow exceptions to the following added domains**.
2. Under **Send without user approval to these domains**, enter a domain. To add another domain, select **Add row**.
3. Under **Require user approval before sending to these domains**, enter a domain. To add another domain, select **Add row**.
4. Select **Save**.

Email to all other external domains is saved to the user's Outlook **Drafts** folder.

### Domain rules

- Enter one domain per row, such as `contoso.com`. To include its subdomains, enter `*.contoso.com`.
- Enter only the domain name. Don't enter an email address or a URL.
- You can add up to 200 domains to each list.
- A domain can be in only one list. If you add the same domain to both lists, you can't save until you remove it from one list.
- You can enter internationalized domain names, such as `bücher.example`.
- Domains aren't case-sensitive. Blank rows and duplicate domains are ignored when you save.

If you clear **Allow exceptions to the following added domains** or select another option, Copilot stops using the domain lists.

### Example

You select **Save external email as drafts**, add `contoso.com` to **Send without user approval to these domains**, and add `fabrikam.com` to **Require user approval before sending to these domains**.

| Recipient | Result |
| --- | --- |
| user@contoso.com | Copilot sends the email without asking the user. |
| user@fabrikam.com | Copilot asks the user to approve the email before it sends it. |
| user@contoso.com and user@fabrikam.com | Copilot asks the user to approve the email, because the most restrictive result applies. |
| user@contoso.com and any other external recipient | Copilot saves the email to the user's **Drafts** folder, because the most restrictive result applies. |
| Any other external recipient | Copilot saves the email to the user's **Drafts** folder. |

## How this setting works with other controls

- **Exchange Online and Outlook policies**: Your existing policies, such as mail flow rules, still apply. This setting can only add restrictions. For more information, see [Manage mail flow rules in Exchange Online](/en-us/exchange/security-and-compliance/mail-flow-rules/manage-mail-flow-rules).
- **Cowork approvals**: Users approve actions such as sending an email in Cowork. For more information, see [Approve actions](/en-us/copilot/cowork/get-started#approve-actions) and [Set up event-driven tasks](/en-us/copilot/cowork/use-cowork#set-up-event-driven-tasks).
- **Audit**: Cowork activity, including automated task activity, is recorded in the unified audit log. For more information, see [Manage Copilot Cowork for your organization](/en-us/copilot/cowork/cowork-admin-governance#automated-tasks).

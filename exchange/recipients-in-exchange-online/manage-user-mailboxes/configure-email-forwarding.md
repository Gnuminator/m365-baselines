---
source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/configure-email-forwarding
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "8G+a8dcXEKmIdpaKz6HUmMyNbOg="
last_modified: Wed, 09 Dec 2026 22:06:15 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/configure-email-forwarding
sha256: 2e5081cda0152117e3ff1167099703a00104972ff2284bfeb9c4ad66bb7cb31d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure email forwarding for a mailbox in Exchange Online

Email forwarding lets you forward emails sent to a mailbox to another user's mailbox or to an external address.

Tip

You can also use the Microsoft 365 admin center to manage mail forwarding. For more information, see [Configure email forwarding](/en-us/microsoft-365/admin/email/configure-email-forwarding).

Important

Automatic email forwarding to external recipients makes your organization vulnerable to takeover attacks. If you choose to do it anyway, you can create an anti-spam outbound policy that allows it only for users who need it. For more information, see [Control automatic external email forwarding in Microsoft 365](/en-us/defender-office-365/outbound-spam-policies-external-email-forwarding).

## Use the Exchange admin center (EAC) to configure email forwarding

You need to be assigned permissions before you can perform this procedure or procedures. To see what permissions you need, see the "Recipients" entry in the [Feature permissions in Exchange Online](../../permissions-exo/feature-permissions) article.

1. In the EAC, go to **Recipients** &gt; **Mailboxes**.
2. In the list of user mailboxes, click the mailbox that you want to configure mail forwarding for. A display pane is shown for the selected user mailbox.
3. Under **Mailbox** &gt; **Email forwarding**, click the **Manage email forwarding** link.
4. The **Manage email forwarding** display pane is shown. By default the **Forward all emails sent to this mailbox** setting is OFF. Turn it ON.
5. Under **Forwarding address** text box, select the **Search email** button to find and choose an internal recipient to forward messages to. If you want to forward to an external address, then select **Forward to an external email address** and type in the external address.
6. You can select the **Deliver message to both forwarding address and mailbox** option if you wish to keep a copy of the forwarded email.
7. Click **Save** to save your changes. Click **Close** to exit from the **Manage email forwarding** display pane.

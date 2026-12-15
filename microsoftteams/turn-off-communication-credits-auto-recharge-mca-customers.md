---
source: https://learn.microsoft.com/microsoftteams/turn-off-communication-credits-auto-recharge-mca-customers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2rzBo10CIeIygaffCQ7TcF4tU+s="
last_modified: Fri, 04 Dec 2026 09:00:12 GMT
learn_updated_at: 2026-04-30T23:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/turn-off-communication-credits-auto-recharge-mca-customers
sha256: 5da03e00fb82e74611a05769a01da96c6a338d023dc27c166bfac3e4069fc0e3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Turn off Communication Credits auto recharge for Microsoft MCA Customers - Microsoft Teams

Microsoft Customer Agreements (MCA) allow customers to pay for services *after* the services were consumed, also known as post-usage billing.

Because Communication Credits are a prepaid budget to support outgoing minutes, they're not available to purchase for customers with MCA Calling and Audio Conferencing subscriptions.

- For more information about the types of billing accounts, see [Understand your Microsoft business billing account](/en-us/microsoft-365/commerce/manage-billing-accounts).
- To learn how to check if your tenant has an MCA calling subscription, see [View my billing accounts](/en-us/microsoft-365/commerce/manage-billing-accounts#view-my-billing-accounts).

Most customers not using an MCA have the *Automatic Top Up* (ATU) flag enabled within their account. The ATU flag automatically refills your Communication Credit balance to the threshold you selected. **MCA customers need to turn this setting off.**

## How to turn off the auto-recharge setting

When switching to an MCA, you need to disable this ATU option. Otherwise, the Communication Credit balance indefinitely refills itself, and the commerce system doesn't switch to the post-usage mechanism under an MCA.

If you're moving to an MCA subscription, turn off automatic recharge by completing the following steps:

1. Sign in to the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339) with your admin credentials.
2. In the left navigation, go to **Billing** &gt; **Your products**.
3. Select **Communication Credits** in your list of products.
4. On the Communication Credits page, find the **Billing settings** section, and then select **Edit auto recharge settings**.
5. On the Auto-recharge settings page, clear the **Auto recharge** checkbox.
6. Select **Save**.

When this process is complete, you can transition to an MCA before your Communication Credit balance is empty. Even as an MCA customer, the commerce system consumes your Communication Credit balance before changing to post-usage billing. There's no extra action needed by you to ensure this switch happens.

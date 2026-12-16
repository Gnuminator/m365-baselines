---
source: https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-cost
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Sp/DVx22kcV7700XLtfp0DwFlaA="
last_modified: Fri, 04 Dec 2026 02:33:59 GMT
learn_updated_at: 2026-11-17T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-copilot-credits-cost
sha256: e73cf3be7571418b71150c8182f67e81d32dd44e74858aabc9657bb436e18ed9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understand your Copilot Credit usage across usage-based billing features

When you use usage-based features in Microsoft Copilot, that usage is measured in credits. These features are available in experiences such as Chat, Cowork, Code, and Autopilot. Your organization manages the monthly credit limits that apply to your usage.

You can check your credit usage in two ways:

- **Usage**: See your overall credit usage, remaining balance, and session history for the current billing period.
- `/cost`: See the approximate credits used by the current session in a supported experience.

These views help you understand how you're using credits and plan your work within the limits set by your organization.

## Check your overall credit usage

In the Microsoft Copilot app, select **Usage** from the **Settings and more** menu. In experiences that support `/cost`, you can also select **View usage** from the `/cost` result. **Usage** provides an overall view of your Copilot Credit usage for the current billing period. It shows:

- The credits used under your applicable credit policy, your total allocation, and the amount remaining.
- When your credit limit resets.
- Usage over the current period and where those credits were used.
- Session details that help explain where your credits went.

**Usage** can show credit usage across all supported experiences or filter the view to the experience you're using. It also provides session history, giving you a more complete view than `/cost` for the current session.

## Check the current session with `/cost`

In supported Copilot experiences, type `/cost` to see the approximate credits used by the open session during the current billing period. The `/cost` command is available in Chat, Cowork, and Code. The result also shows your overall credits used and remaining under the billing policy for that experience. The `/cost` command itself uses no credits.

The cost shown is the aggregate credit total for all actions within the current session. You can use `/cost` at any time, including when you return to a previous session.

Note

**Usage** and `/cost` show approximate credit usage based on activity logged to date. They aren't authoritative billing records. Usage data can take time to update. For official billing details, use your organization's billing portal or contact the person who manages licensing in your organization.

## Individual and group usage

Your organization might set your monthly usage limit as part of a group usage plan. While you might have an individual monthly credit limit, your limit might also be part of a larger group limit.

Depending on how your organization sets up your usage limits within a group, your available monthly credits might be affected by how other users in your group consume credits. For example, if you're on a group plan, your credits might be drawn from a shared monthly limit. Your usage could show credits remaining, but if the group has reached its overall limit, those credits might not be available.

Direct any questions about how your monthly credit limit is set up to the person in your organization who [manages credit limits and usage](usage-based-billing-manage-copilot-credits).

## Important considerations

**Usage** and `/cost` aren't intended for the following:

- **Official billing or invoice reconciliation**: **Usage** and `/cost` provide in-product estimates, not official billing records for invoices, chargebacks, or budget reconciliation. Use your organization's billing portal or contact your organization for official billing details.
- **Admin or tenant policy management**: To request additional credits, contact the person in your organization who [manages credit limits and usage](usage-based-billing-manage-copilot-credits).
- **Historical usage analytics**: **Usage** and `/cost` show your current billing period only. They don't provide month-over-month trends, usage history across billing periods, or long-range forecasts.

Monthly credit limits reset at the start of the month (00:00 UTC). Unused credits don't carry over to the next month.

## FAQs

### Why does my balance sometimes look lower than expected?

Usage data is near real time, but it might not immediately reflect actions you just completed. Depending on how your organization set up your credit limit, you may be part of a group usage plan where other people in your organization share a set of credits.

Direct questions about how your monthly credit limit is set up to the person in your organization who manages credit limits and usage.

### Do my credits carry over?

No. Credits reset monthly and don't carry over. Any unused credits from the previous month aren't added to your credit limit for the new month.

### What if I run out of credits?

If you reach your credit limit, you can contact your organization to request more. Requests are sent to the person in your organization who manages licensing.

### Can I check the cost before starting a session?

No. Both **Usage** and `/cost` reflect credit usage already recorded. They don't predict or estimate the cost of future work.

## Related resources

- [Copilot Credits licensing guide](https://aka.ms/CopilotCredits/LicensingGuide)
- [Microsoft Copilot Cowork overview](/en-us/microsoft-365/copilot/cowork/index)
- [Usage-based billing setup guidance](usage-based-billing-copilot-credits-setup#getting-started-with-usage-based-billing)
- [Cost management in the Microsoft 365 admin center](../plan/usage-based-billing-overview-copilot-credits#understand-usage-based-billing-and-cost-management-for-copilot-credits)

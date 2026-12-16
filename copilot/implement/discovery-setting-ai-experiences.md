---
source: https://learn.microsoft.com/copilot/implement/discovery-setting-ai-experiences
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "OiR567uqIBeJVl4r+kwzFKO/9xU="
last_modified: Fri, 04 Dec 2026 02:33:59 GMT
learn_updated_at: 2026-11-03T21:58:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/implement/discovery-setting-ai-experiences
sha256: 37e6f5cc074b57afe649b490b1cdb85f498ef73a55184e1c6dce205238b7c4a1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Discovery setting for AI experiences enabled by usage-based billing

Important

The **AI experiences enabled by usage-based billing** setting is deprecated. This setting will be replaced by a new setting that allows admins to control whether users or groups can request access to experiences that require usage-based billing. For more information on the new setting, see [Access requests to usage-based billing experiences](request-access-usage-based-billing-experiences)

The **AI experiences enabled by usage-based billing** setting controls whether users in your organization can see AI experiences that rely on usage-based billing.

This setting provides a central discovery control. Turn it on to promote adoption and awareness of AI experiences. Keep it off to limit exposure until billing and governance are fully set up.

In short, this setting controls visibility, while Cost Management under the Copilot node in the Microsoft 365 admin center controls access and spending. Usage-based billing setup overrides discovery for the specified users that you enable usage-based billing for.

When enabled:

- Users can discover AI experiences (for example, Copilot-powered agents and services like Copilot Cowork) across Microsoft 365.
- To use these experiences, administrators must complete setup in **Copilot &gt; Cost management**, including configuring billing and spending policies. For more information, see [Set up usage-based billing for Copilot Credits](usage-based-billing-copilot-credits-setup).

After the setting is not selected:

- Usage-based AI experiences remain hidden from users, unless you set up usage-based billing for the user.

## Before you begin

To configure the setting in the Microsoft 365 admin center, you need to be assigned to the Global or the AI administrator role.

Important

Use roles with the fewest permissions. Lower permissioned accounts help improve security for your organization. Global Administrator is a highly privileged role. Limit its use to emergency scenarios when you can't use an existing role. For more information, see [About admin roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

## Turn on the setting

1. Sign in to the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339).
2. Go to **Copilot** &gt; **Settings** &gt; **AI experiences enabled by usage-based billing**.
3. In the side panel, select the checkbox **Allow users to discover and use AI experiences enabled by usage-based billing in Microsoft Copilot**.

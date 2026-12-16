---
source: https://learn.microsoft.com/copilot/implement/request-access-usage-based-billing-experiences
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "tk6fdRdMNOLAA+WervKKe1u5Exg="
last_modified: Mon, 14 Dec 2026 21:51:23 GMT
learn_updated_at: 2026-12-14T21:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/implement/request-access-usage-based-billing-experiences
sha256: cc599176a451a1b8cdcebdbef7fff55331daed3f7210976ef3187829566b47e1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Access requests to usage-based billing experiences

Use the **Access requests to usage-based billing experiences** setting to control whether users can request a spending policy when one isn't assigned to them.

This setting controls what happens when a user encounters a Copilot usage-based billing (UBB) experience but does not have a spending policy assigned to them.

The setting lets admins decide whether users can ask an administrator to grant them access.

If admins decide that users cannot request access, users see a Learn More experience.

## Before you begin

To configure the setting in the Microsoft 365 admin center, you need to be assigned to the Global administrator or AI Administrator role.

Important

Use roles with the fewest permissions. Lower permissioned accounts help improve security for your organization. Global Administrator is a highly privileged role. Limit its use to emergency scenarios when you can't use an existing role. For more information, see [About admin roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

## Configure access requests to usage-based billing experiences

1. Sign in to the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339).
2. Go to **Copilot** &gt; **Settings** &gt; **All Settings**.
3. Select **Access to usage-based billing experiences**.
4. In the fly-out pane, under **Choose who can request a spending policy**, the setting **All users** is selected by default, where any user can request access to a spending policy.
5. Under **Choose who can request a spending policy**, select one of the following options:
    - **All users**: Any user without a spending policy can request one. (this option is selected by default)
    - **Specific users and groups**: Only selected users and groups can request a spending policy.
    - **No users**: Users cannot request a spending policy. Instead, they'll be presented with a link to learn more about [Advanced AI experiences that require usage-based billing](https://go.microsoft.com/fwlink/?LinkId=2382749).
6. (Optional) Under **Provide a custom link for more information**, enter a URL that directs users to additional information about your organization's internal policies.
7. Select **Save** to apply your changes.

Note

Changes to this setting might take up to 24 hours to apply.

## Grant access for usage-based billing

After you save the setting, go to **Copilot** &gt; **Cost Management** and complete setup and configuration for [usage-based billing](usage-based-billing-copilot-credits-setup).

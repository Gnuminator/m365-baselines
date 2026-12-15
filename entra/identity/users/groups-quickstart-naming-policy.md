---
source: https://learn.microsoft.com/entra/identity/users/groups-quickstart-naming-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "40OFoEJMPo8FE5FYu+MapVF+D5g="
last_modified: Sat, 05 Dec 2026 09:59:07 GMT
learn_updated_at: 2026-03-25T05:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/users/groups-quickstart-naming-policy
sha256: cd7f207aece7e5604a30c3001c4fda21e7cdd57e82f5ba5e1c8d15d4f81558c1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Group naming policy quickstart - Microsoft Entra ID

## Overview

In this quickstart, in Microsoft Entra ID, part of Microsoft Entra, you set up naming policy in your Microsoft Entra organization for user-created Microsoft 365 groups, to help you sort and search your groups. For example, you could use the naming policy to:

- Communicate the function of a group, membership, geographic region, or who created the group.
- Help categorize groups in the address book.
- Block specific words from being used in group names and aliases.

If you don't have an Azure subscription, [create a free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn) before you begin.

## Configure the group naming policy

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Groups Administrator](../role-based-access-control/permissions-reference#groups-administrator).
2. Select **Microsoft Entra ID**.
3. Select **Groups** &gt; **All groups**, then select **Naming policy** to open the **Naming policy** page.

    ![Screenshot of the Naming policy page in the admin center.](media/groups-quickstart-naming-policy/policy.png)

### View or edit the Prefix-suffix naming policy

1. On the **Naming policy** page, select **Group naming policy**.
2. You can view or edit the current prefix or suffix naming policies individually by selecting the attributes or strings you want to enforce as part of the naming policy.
3. To remove a prefix or suffix from the list, select the prefix or suffix, then select **Delete**. Multiple items can be deleted at the same time.
4. Select **Save** for your changes to the policy to go into effect.

### View or edit the custom blocked words

1. On the **Naming policy** page, select **Blocked words**.

    ![Screenshot of editing and uploading blocked words list for naming policy.](media/groups-quickstart-naming-policy/blockedwords.png)
2. View or edit the current list of custom blocked words by selecting **Download**.
3. Upload the new list of custom blocked words by selecting the file icon.
4. Select **Save** for your changes to the policy to go into effect.

That's it. You've set up your naming policy and added your custom blocked words.

## Clean up resources

To remove the naming policy, use the following steps.

### Remove the naming policy

1. On the **Naming policy** page, select **Delete policy**.
2. After you confirm the deletion, the naming policy is removed, including all prefix-suffix naming policy and any custom blocked words.

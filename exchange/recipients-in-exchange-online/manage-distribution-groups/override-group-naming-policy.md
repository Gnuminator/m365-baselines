---
source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-distribution-groups/override-group-naming-policy
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "0NicrjWii5PRj/BtPma5gBN3Dck="
last_modified: Wed, 09 Dec 2026 23:47:49 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-distribution-groups/override-group-naming-policy
sha256: c9e4cb86fc77da374ccd33223d8e3cf8b26b075100b6ebc32561864b8c7972fe
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Override the distribution group naming policy in Exchange Online

The group naming policy for distribution groups is applied only to groups created by users and to groups created by administrators using the new Exchange admin center (new EAC). When you or other administrators use the classic Exchange admin center (classic EAC) to create distribution groups, the group naming policy is ignored and not applied to the group name.

However, if you use Exchange Online PowerShell to create or rename a distribution group, the group naming policy is applied to groups created by administrators unless you use the *IgnoreNamingPolicy* parameter to override the group naming policy.

## What do you need to know before you begin?

- Estimated time to complete: 2 minutes.
- You need to be assigned permissions before you can perform this procedure or procedures. To see what permissions you need, see the "Recipients" entry in the [Feature permissions in Exchange Online](../../permissions-exo/feature-permissions) topic.
- For information about keyboard shortcuts that may apply to the procedures in this topic, see [Keyboard shortcuts for the Exchange admin center](../../accessibility/keyboard-shortcuts-in-admin-center).

Tip

Having problems? Ask for help in the Exchange Online forum at [Exchange Online](/en-us/answers/tags/11/office-exchange-online).

## Use Exchange Online PowerShell to override the group naming policy when you create a new group

To override the group naming policy, run the following command.

```PowerShell
New-DistributionGroup -Name <Group Name> -IgnoreNamingPolicy
```

For example, if the group naming policy for your organization is DG\_&lt;Group Name&gt;\_Users, run the following command to create a group named All Administrators.

```PowerShell
New-DistributionGroup -Name "All Administrators" -IgnoreNamingPolicy
```

When Microsoft Exchange creates this group, it uses All Administrators for both the *Name* and *DisplayName* parameters.

## Use Exchange Online PowerShell to override the group naming policy when you rename a group

To override the group naming policy when you rename an existing group with Exchange Online PowerShell, run the following command.

```PowerShell
Set-DistributionGroup -Identity <Old Group Name> -Name <New Group Name> -DisplayName <New Group Name> -IgnoreNamingPolicy
```

For example, let's say you created a group naming policy late one night and the next morning you realized you misspelled the text string in the prefix. The next morning, you see that a new group has already been created with the misspelled prefix. You can fix the group naming policy in the EAC, but you have to use Exchange Online PowerShell to rename the group with the misspelled name. Run the following command.

```PowerShell
Set-DistributionGroup -Identity "Government_Contracts_NWRegion" -Name "Government_ContractEstimates_NWRegion" -DisplayName "Government_ContractEstimates_NWRegion" -IgnoreNamingPolicy
```

Important

Be sure to include the *DisplayName* parameter when you rename a group. If you don't, the old name is still displayed in the shared address book on the To:, Cc:, and From: lines in email messages.

## How do you know this worked?

To verify that you've successfully created or renamed a distribution group that ignores the group naming policy, run the following commands.

```PowerShell
Get-DistributionGroup <Name> | Format-List DisplayName
```

```PowerShell
Get-OrganizationConfig | Format-List DistributionGroupNamingPolicy
```

If the format of the display name for the group is different than the one enforced by your organization's group naming policy, it worked.

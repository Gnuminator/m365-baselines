---
source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/modern-dynamic-distribution-groups
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "WLwgN3hwrRfdB1VmgaomjUUHXa8="
last_modified: Fri, 04 Dec 2026 08:32:40 GMT
learn_updated_at: 2026-12-01T12:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/modern-dynamic-distribution-groups
sha256: 1c0b5a85ab76454286aa620c722473d272d13350b7d16eb4579bd16e3e8f0de7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Modern dynamic distribution groups in Exchange Online

Dynamic distribution groups (DDGs) in Exchange Online are modernized to bring a more reliable, predictable, and better performing experience. This change reduces mail delivery latency, improves service reliability, and allows you to see the members of a DDG before sending a message.

The membership list is now stored for each DDG and is updated once every 24 hours. You know exactly to whom the message is being sent, and it also addresses potential compliance issues. Storing the calculated list of members on the DDG object allows messages to be delivered more quickly and improves service reliability.

## DDG behavior changes

The changes in behavior for dynamic distribution groups in Exchange Online are described in the following table:

| Area | Old behavior | New behavior |
| --- | --- | --- |
| Mail delivery latency | Unpredictable. The time it takes to deliver mail to a DDG depends on how complex the filters are on that DDG. | Faster and more predictable overall. You should see delivery times more in line with regular distribution groups. |
| Creation | DDGs could be used immediately after being created. | For DDGs with 5,000 members or fewer, the membership list is populated immediately. For DDGs with more than 5,000 members, initial population can take up to 2 hours. |
| Modification | DDGs could be used immediately after any changes were made | For DDGs with 5,000 members or fewer, membership is recalculated immediately when membership rules are modified. For DDGs with more than 5,000 members, recalculation can take up to 2 hours. The previous membership list remains in use during recalculation. |
| Membership list "freshness" | The list of members was up to date in real time. | The list of members for each DDG is refreshed every 24 hours. |

Important

The list of DDG members might become stale. For example, a user leaves a department used as a filter for the DDG. They might continue to receive mail sent to the DDG for the next 24 hours until the membership list is refreshed.

Mail flow rules (also known as transport rules) are also affected because they use the same membership list, which is refreshed at least once every 24 hours.

## View DDG members

To view the members of a DDG, replace &lt;DDGIdentity&gt; with the name, alias, or email address of the DDG and run the following command in [Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell). The command returns the calculated list of members stored on the dynamic distribution group object.

```PowerShell
Get-DynamicDistributionGroupMember -Identity <DDGIdentity>
```

For detailed parameter and syntax information, see [Get-DynamicDistributionGroupMember](/en-us/powershell/module/exchangepowershell/get-dynamicdistributiongroupmember).

Note

Don't use the old procedure for viewing members of a DDG as described in [View members of a dynamic distribution group in Exchange Online](/en-us/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/view-group-members). The old procedure returns all users that satisfy the DDG filters at the time you run the command. The old procedure doesn't return the calculated list of members that are stored on the DDG object.

## Refresh the membership of a DDG

If your DDG membership list isn't updated after the next 24-hour refresh interval, you can force a membership refresh in [Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell). Replace &lt;DDGIdentity&gt; with the name, alias, or email address of the DDG and run the following command:

```PowerShell
Set-DynamicDistributionGroup -Identity <DDGIdentity> -ForceMembershipRefresh
```

For detailed syntax and parameter information, see [Set-DynamicDistributionGroup](/en-us/powershell/module/exchangepowershell/set-dynamicdistributiongroup)

Note

You can run the refresh command only one hour after the last membership refresh.

---
source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/troubleshoot-ddg-membership-issues
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "rRn0C+dEbzZsLpJDQ/o6yIq+RKQ="
last_modified: Thu, 10 Dec 2026 01:11:36 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/troubleshoot-ddg-membership-issues
sha256: a26d65ca0c9c61c1295df3982691c864dff405fcfefbfc427ccd5d7d0ca24d1b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot dynamic distribution group membership issues

This article describes the remedies that can be applied when troubleshooting issues related to the membership of a dynamic distribution group (DDG).

## There are no members in my dynamic distribution group

If you're not seeing any members in your DDG, it may be because of one of the following reasons:

1. **The initial membership list is still being calculated.** When a DDG is created, a background process calculates the membership list. The calculation can take up to 2 hours to complete for DDGs with more than 5,000 members. During this time, the DDG has no members. For DDGs with 5,000 members or fewer, the membership list is populated immediately.
2. **The membership list is being recalculated.** When the membership rules of an existing DDG are modified, a background process recalculates the membership list. The recalculation can take up to 2 hours (for DDGs with 5,000 or more members) to complete. During recalculation, the DDG continues to use the previous membership list.
3. **No recipients match the membership rules.** Check the membership rules again to see if you need to change them. For information on procedures that tell you how to do this, see [Create a dynamic distribution group](create-manage-dynamic-distribution-groups).

For details on the timing of membership population and recalculation, see [Dynamic distribution group membership lifecycle](create-manage-dynamic-distribution-groups#dynamic-distribution-group-membership-lifecycle).

## The members of my DDG don't match what I expect

If the members of your DDG don't match what you expect, you can verify what the membership rules currently return by previewing them. See [Preview dynamic distribution group membership](create-manage-dynamic-distribution-groups#preview-dynamic-distribution-group-membership).

If the preview returns the recipients you expect but the DDG members don't match, the membership list might be stale (the system refreshes members at least once every 24 hours), or a background process might still be recalculating membership after a recent change to the rules. For details on the timing, see [Dynamic distribution group membership lifecycle](create-manage-dynamic-distribution-groups#dynamic-distribution-group-membership-lifecycle).

If the preview also doesn't return the expected recipients, the membership rules likely need to be adjusted. See [Create a dynamic distribution group](create-manage-dynamic-distribution-groups) for information on managing membership rules.

## When was my dynamic distribution group last refreshed?

You can view the last time your DDG was refreshed by using Exchange admin center (EAC) or by using Exchange Online PowerShell.

- In the EAC, select **Recipients &gt; Groups &gt; Dynamic distribution list**. You can view when each DDG was last refreshed in the **Last refreshed** column.

[![Screenshot that shows the page on which you can view a DDG's last refreshed data.](../../exchangeonline/media/ddg-last-refreshed-data.png)](../../exchangeonline/media/ddg-last-refreshed-data.png#lightbox)

- With Exchange Online PowerShell, use the **Get-DynamicDistributionGroup** command to retrieve the **CalculatedMembershipUpdateTime** property, which indicates when the DDG was last refreshed. Replace `<DDGIdentity>` with the name, alias, or email address of the DDG, and run the following command:

```PowerShell
(Get-DynamicDistributionGroup -Identity <DDGIdentity>).CalculatedMembershipUpdateTime
```

## I want to force refresh the membership list of a dynamic distribution group

You might want to consider forcing a membership refresh on the DDG if:

1. The DDG membership list isn't populated more than 2 hours after the group was created.
2. The DDG membership list isn't recalculated more than 2 hours after you modified the membership rules of the group.
3. The DDG membership list isn't refreshed within the expected 24-hour refresh interval.

To perform a refresh, replace `<DDGIdentity>` with the name, alias, or email address of the DDG in the following command in [Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell?view=exchange-ps&amp;preserve-view=true), and run it:

```PowerShell
Set-DynamicDistributionGroup -Identity <DDGIdentity> -ForceMembershipRefresh
```

Note

You can run the refresh command only after more than 1 hour has passed since the last membership refresh. You can only refresh DDGs using Exchange Online PowerShell. You can't refresh DDGs in EAC.

Having problems? Ask for help in the Exchange Online forum at [Exchange Online](/en-us/answers/tags/11/office-exchange-online).

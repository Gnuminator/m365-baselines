---
source: https://learn.microsoft.com/entra/id-governance/catalog-access-reviews-access-packages
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MkVAobX0bH0nNKJKJJE87abx27M="
last_modified: Sat, 05 Dec 2026 09:51:02 GMT
learn_updated_at: 2026-10-30T22:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/catalog-access-reviews-access-packages
sha256: 680be1477657194f2c115ba64484c282b9f429ea7877360037da160f2675e175
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Include access packages in catalog access reviews (preview) - Microsoft Entra ID Governance

Microsoft Entra ID Governance now supports including access packages in catalog access reviews (preview). When a user has access to Microsoft Entra applications or Microsoft Entra groups through an access package, reviewers see the access package instead of separate entries for each resource it contains.

This article explains how to enable access packages in a catalog access review, who reviews them, and what happens when a reviewer denies an access package.

## Prerequisites

- A Microsoft Entra ID Governance or Microsoft Entra Suite subscription. For more information, see [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals).
- At least the [Identity Governance Administrator](../identity/role-based-access-control/permissions-reference#identity-governance-administrator) role to create the catalog access review.
- A catalog that contains the access packages you want to review.

## Include access packages in a review

Enable the access package preview option when you create the catalog access review.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. Browse to **ID Governance** &gt; **Access reviews** &gt; **New access review**.
3. Select **Review users access across multiple resource types within a catalog**.
4. Enter the basic information for the review, and then select **Next**.
5. On the **Resources** tab, use **Select Catalog** to select the catalog that contains the access packages you want to review.
6. Select **Include access packages (Preview)**.

    ![Screenshot of the Resources tab with the Include access packages (Preview) checkbox selected beneath Select Catalog.](media/catalog-access-reviews/include-access-packages.png)
7. Select **Next**. On the **Reviewers and schedule** tab, choose the reviewers and configure the schedule.

    If you choose resource owners as reviewers, the access package assignment manager for each specific access package reviews that package.
8. Configure the reviewer experience and completion settings, and then select **Create**.

For more information about the review settings, see [Create a catalog access review](catalog-access-reviews#create-a-catalog-access-review).

## Review access package assignments

Reviewers review an access package as a single item, rather than deciding separately on each Microsoft Entra group or application granted through that package.

Note

Only Microsoft Entra applications and Microsoft Entra groups delivered through access packages are consolidated under the access package in the review.

1. Sign in to the [My Access portal](https://myaccess.microsoft.com) as a reviewer.
2. Select **Access reviews**, and then select the **Multi-resource** tab.
3. Open the catalog access review.
4. For each access package, select **Approve** or **Deny**, and provide a justification if required.
5. Select **Submit** to record your decisions.

When a reviewer denies an access package, the user's access package assignment is removed on the review end date. Removing the assignment removes the user's access to all resources granted through that package, not just the Microsoft Entra applications and Microsoft Entra groups consolidated in the review.

---
source: https://learn.microsoft.com/entra/id-governance/create-access-review-pim-for-groups
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZJ6PZNwoajE4Ykrky31t2YuzIEI="
last_modified: Tue, 08 Dec 2026 12:19:08 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/create-access-review-pim-for-groups
sha256: 36f30109607449b2080eebf1295b280d6bbcfa38de2c1cc2962056716a208c22
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create an access review of PIM for Groups (preview) - Microsoft Entra ID Governance

This article describes how to create one or more access reviews for PIM for Groups, including the active and eligible members of the group. Reviews can be performed on both active members of the group, who are active at the time the review is created, and the eligible members of the group.

## Prerequisites

Using this feature requires Microsoft Entra ID Governance or Microsoft Entra Suite licenses. To find the right license for your requirements, see [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals).

## Create a PIM for Groups access review

### Scope

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Identity Governance Administrator](../identity/role-based-access-control/permissions-reference#identity-governance-administrator).
2. Browse to **ID Governance** &gt; **Access Reviews**.
3. Select **New access review** to create a new access review.

    ![Screenshot that shows the Access reviews pane in Identity Governance.](media/create-access-review/access-reviews.png)
4. On the Access reviews template screen, select **Review access to a resource type**. ![Screenshot of the access review templates page.](media/catalog-access-reviews/access-review-templates.png)
5. In the **Select what to review** box, select **Teams + Groups**.

    ![Screenshot that shows creating an access review.](media/create-access-review/select-what-review.png)
6. Select **Teams + Groups** and then select **Select Teams + groups** under **Review Scope**. A list of groups to choose from appears on the screen.

    ![Screenshot that shows selecting Teams + Groups.](media/create-access-review/create-pim-review.png)

Note

When a PIM for Groups is selected, the users under review for the group include all eligible users and active users in that group.

1. Now you can select a scope for the review. Your options are:

    - **Guest users only**: This option limits the access review to only the Microsoft Entra B2B guest users in your directory.
    - **Everyone**: This option scopes the access review to all user objects associated with the resource.
2. If you're conducting group membership review, you can create access reviews for only the inactive users in the group. In the *Users scope* section, check the box next to **Inactive users (on tenant level)**. If you check the box, the scope of the review focuses on inactive users only, users who haven't signed in either interactively or non-interactively to the tenant. Then, specify **Days inactive** with the number of days inactive, up to 730 days (two years). Users in the group inactive for the specified number of days are the only users in the review.

Note

Recently created users aren't affected when configuring the inactivity time. The access review checks if a user has been created in the time frame configured and disregards users who haven’t existed for at least that amount of time. For example, if you set the inactivity time as 90 days and a guest user was created or invited less than 90 days ago, the guest user won't be in scope of the Access Review. This ensures that a user can sign in at least once before being removed.

1. Select **Next: Reviews**.

After you reach this step, you can follow the instructions outlined under **Next: Reviews** in the [Create an access review of groups or applications](create-access-review#next-reviews) article to complete your access review.

Note

For access reviews of PIM for Groups (preview), when selecting the group owner as the reviewer, you must assign at least one fallback reviewer. The review will only assign active owner(s) as the reviewer(s). Eligible owners aren't included. If there are no active owners when the review begins, the fallback reviewer(s) will be assigned to the review.

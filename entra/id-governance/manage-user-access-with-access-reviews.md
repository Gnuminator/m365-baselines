---
source: https://learn.microsoft.com/entra/id-governance/manage-user-access-with-access-reviews
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WUW1pxhfpqnVW5Q8en0Gk8uoqbY="
last_modified: Tue, 08 Dec 2026 19:50:00 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/manage-user-access-with-access-reviews
sha256: 1aa62c3dcc1fcc3b26b7dd7f6afd0564a71d0e152751b4471b44538973162aa7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage user access with access reviews - Microsoft Entra ID Governance

With Microsoft Entra, you can easily ensure that users have appropriate access. You can ask the users themselves or a decision maker to participate in an access review and recertify or attest to users' access. The reviewers can give their input on each user's need for continued access based on suggestions from Microsoft Entra. When an access review is finished, you can then make changes and remove access from users who no longer need it.

Note

If you want to review only guest users' access and not review all types of users' access, see [Manage guest user access with access reviews](manage-guest-access-with-access-reviews). If you want to review users' membership in administrative roles such as Global Administrator, see [Start an access review in Microsoft Entra Privileged Identity Management](privileged-identity-management/pim-create-roles-and-resource-roles-review).

## Prerequisites

- Microsoft Entra ID P2 or Microsoft Entra ID Governance

For more information, see [License requirements](access-reviews-overview#license-requirements).

If you're reviewing access to an application, then before creating the review, see the article on how to [prepare for an access review of users' access to an application](access-reviews-application-preparation) to ensure the application is integrated with Microsoft Entra ID.

## Create and perform an access review

You can have one or more users as reviewers in an access review.

1. Select a group in Microsoft Entra ID that has one or more members. Or select an application connected to Microsoft Entra ID that has one or more users assigned to it.
2. Decide whether to have each user review their own access or to have one or more users review everyone's access in that group or application.
3. As at least a User Administrator, or (Preview) an owner of a Microsoft 365 group or Microsoft Entra security group to be reviewed, go to the [Identity Governance page](https://portal.azure.com/#blade/Microsoft_AAD_ERM/DashboardBlade/).
4. Create the access review. For more information, see [Create an access review of groups or applications](create-access-review).
5. When the access review starts, ask the reviewers to give input. By default, they each receive an email from Microsoft Entra ID with a link to the access panel, where they [review access to groups or applications](perform-access-review).
6. If the reviewers haven't given input, you can configure Microsoft Entra ID to send them a reminder. By default, Microsoft Entra ID automatically sends a reminder halfway to the end date to reviewers who haven't yet responded.
7. After the reviewers give input, stop the access review and apply the changes. For more information, see [Complete an access review of groups or applications](complete-access-review).

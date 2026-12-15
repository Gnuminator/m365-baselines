---
source: https://learn.microsoft.com/entra/id-governance/access-reviews-overview
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "W53qbKmCGXn6v7OCRmMB6JYE3Y0="
last_modified: Tue, 08 Dec 2026 08:44:31 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview
sha256: 73d70c549fd4eb1c09ab857747973d735b37226574b65f549ffa3e0dffb0030e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What are access reviews? - Microsoft Entra - Microsoft Entra ID Governance

Access reviews in Microsoft Entra ID, part of Microsoft Entra, enable organizations to efficiently manage group memberships, access to enterprise applications, and role assignments. User access can be reviewed regularly to make sure only the right people have continued access.

Here's a video that provides a quick overview of access reviews:

## Why are access reviews important?

Microsoft Entra ID enables you to collaborate with users from inside your organization, and with external users. Users can join groups, invite guests, connect to cloud apps, and work remotely from either their work or personal devices. The convenience of using self-service has led to a need for better access management capabilities.

- As new employees join, how do you ensure they have the access they need to be productive?
- As people move teams or leave the company, how do you make sure that their old access is removed?
- Excessive access rights can lead to compromises.
- Excessive access rights can also lead to audit findings as they indicate a lack of control over access.
- You have to proactively engage with resource owners to ensure they regularly review who has access to their resources.

## When should you use access reviews?

- **Too many users in privileged roles:** It's a good idea to check how many users have administrative access, how many of them are Global Administrators, and if there are any invited guests or partners that haven't been removed after being assigned to do an administrative task. You can recertify the role assignment users in [Microsoft Entra roles](privileged-identity-management/pim-perform-roles-and-resource-roles-review?toc=/azure/active-directory/governance/toc.json) such as Global Administrators, or [Azure resources roles](privileged-identity-management/pim-perform-roles-and-resource-roles-review?toc=/azure/active-directory/governance/toc.json) such as User Access Administrator in the [Microsoft Entra Privileged Identity Management (PIM)](privileged-identity-management/pim-configure) experience.
- **When automation is not possible:** You can create rules for dynamic membership groups, security groups, or Microsoft 365 Groups, but what if the HR data isn't in Microsoft Entra ID or if users still need access after leaving the group to train their replacements? You can then create a review on that group to ensure those who still need access keeps access.
- **When a group is used for a new purpose:** If you have a group that is going to be synced to Microsoft Entra ID, or if you plan to enable the application Salesforce for everyone in the Sales team group, it would be useful to ask the group owner to review the dynamic membership group before it's used in a different risk context.
- **Business critical data access:** for certain resources, such as [business critical applications](identity-governance-applications-prepare), it might be required as part of compliance processes to ask people to regularly reconfirm and give a justification on why they need continued access.
- **To maintain a policy's exception list:** In an ideal world, all users would follow the access policies to secure access to your organization's resources. However, sometimes there are business cases that require you to make exceptions. As the IT admin, you can manage this task, avoid oversight of policy exceptions, and provide auditors with proof that these exceptions are reviewed regularly.
- **Ask group owners to confirm they still need guests in their groups:** Employee access might be automated with other identity and access management features such lifecycle workflows based on data from an HR source, but not invited guests. If a group gives guests access to business sensitive content, then it's the group owner's responsibility to confirm the guests still have a legitimate business need for access.
- **Have reviews recur periodically:** You can set up recurring access reviews of users at set frequencies such as weekly, monthly, quarterly or annually, and the reviewers are notified at the start of each review. Reviewers can approve or deny access with a friendly interface and with the help of smart recommendations.

Note

If you're ready to try access reviews, take a look at [Create an access review of groups or applications](create-access-review).

## Where do you create reviews?

Depending on what you want to review, you create your access review in access reviews, Microsoft Entra enterprise apps, PIM, or entitlement management.

| Access rights of users | Reviewers can be | Review created in | Reviewer experience |
| --- | --- | --- | --- |
| Security group members Office group members | Specified reviewers Group owners Self-review | access reviews Microsoft Entra groups | Access panel |
| Assigned to a connected app | Specified reviewers Self-review | access reviews Microsoft Entra enterprise apps | Access panel |
| Microsoft Entra role | Specified reviewers Self-review | [PIM](privileged-identity-management/pim-create-roles-and-resource-roles-review?toc=/azure/active-directory/governance/toc.json) | Microsoft Entra admin center |
| Azure resource role | Specified reviewers Self-review | [PIM](privileged-identity-management/pim-create-roles-and-resource-roles-review?toc=/azure/active-directory/governance/toc.json) | Microsoft Entra admin center |
| Access package assignments | Specified reviewers Group members Self-review | entitlement management | Access panel |
| Access rights from custom data resources (preview) | Managers | access reviews | Access panel |

## License requirements

This feature requires Microsoft Entra ID Governance or Microsoft Entra Suite subscriptions, for your organization's users. Some capabilities, within this feature, may operate with a Microsoft Entra ID P2 subscription. For more information, see the articles of each capability for more details. To find the right license for your requirements, see [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals).

Note

Creating a review on inactive users and with [user-to-group affiliation](review-recommendations-access-reviews#user-to-group-affiliation) recommendations, or an [access review of multiple resources together (preview)](catalog-access-reviews), requires a Microsoft Entra ID Governance license.

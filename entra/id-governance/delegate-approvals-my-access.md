---
source: https://learn.microsoft.com/entra/id-governance/delegate-approvals-my-access
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GVJBFYqF//8G6SIWtJlGl8RSPok="
last_modified: Tue, 08 Dec 2026 12:19:09 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/delegate-approvals-my-access
sha256: 6eccb89cf94fad053dccce260076032845e9081bda89199f64e8bc844db6ca38
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Delegate approvals and access reviews in My Access (Preview) - Microsoft Entra ID Governance

Approval delegation in My Access allows approvers to assign another individual to respond to access package approval requests and multi-resource access reviews on their behalf. This feature helps maintain productivity when approvers are unavailable due to leave, travel, or other commitments.

## License requirements

Using this feature requires Microsoft Entra ID Governance or Microsoft Entra Suite licenses. To find the right license for your requirements, see [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals).

## How delegation works

When an approver sets a delegate, the following happens:

- All approvals explicitly assigned to an approver (not through a group) after delegation are routed to the specified delegate.
- Multi-resource access reviews assigned after delegation are routed to the specified delegate.
- The original approver can still respond to approvals and access reviews during the delegation period.
- Delegations can be time-bound or indefinite.
- Delegates are notified when they're assigned.
- Requestors are notified when their request is approved by a delegate.
- Delegation is always bulk; approvers can't delegate specific approvals or reviews.

Note

Delegation for access reviews applies only to multi-resource (catalog) access reviews. Single-resource access reviews (such as those for a single group or application) aren't included in delegation.

### What delegates can see

**Delegates can**:

- View approvals and multi-resource access reviews assigned to them.
- See who delegated the items.
- Respond to approvals and access reviews during the specified time period.

**Delegates can't**:

- Redelegate approvals or access reviews.
- See items assigned before the delegation was set.

## Limitations

- Delegation is limited to one level. If User A delegates to User B, and User B delegates to User C, User C won't receive approvals from User A.
- Delegation only applies to approvals explicitly assigned to an approver, not those assigned through a group.
- Delegation applies only to items assigned after the delegation is configured.
- Access review delegation applies only to multi-resource access reviews.

## Enable delegate approvals preview

To enable approvers to delegate in My Access, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Identity Governance Administrator](../identity/role-based-access-control/permissions-reference#identity-governance-administrator).
2. Browse to **ID Governance** &gt; **Entitlement Management** &gt; **Preview Features**.
3. Select **Allow users to delegate approvals and access reviews in My Access**.

## Restrict who users can delegate to

Administrators can control who users are allowed to select as a delegate. Configure these restrictions in the Microsoft Entra admin center.

| Restriction | Behavior |
| --- | --- |
| **Direct manager only** | Users can only delegate to their direct manager as defined in Microsoft Entra ID. |
| **Specific groups** | Users can only delegate to members of one or more administrator-defined groups. |
| **Unrestricted** | Users can delegate to any user in the directory. |
| **Limit delegation duration** | Administrators can set a maximum duration for new and updated delegations. Delegations without an expiration date are rejected. |

Note

When both a manager restriction and a group restriction are configured, a user can delegate to anyone who meets either restriction. For example, if an admin sets direct manager and a specific group, the user can delegate to their manager or to any member of that group.

To configure delegation restrictions:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Identity Governance Administrator](../identity/role-based-access-control/permissions-reference#identity-governance-administrator).
2. Browse to **ID Governance** &gt; **Entitlement Management** &gt; **Settings**.
3. Under **Delegate restrictions**, choose the restriction type and configure the allowed groups if applicable.
4. Select **Save**.

## Set up a delegate

With the delegate option enabled, you can set up a delegate to approve access and respond to multi-resource access reviews on your behalf. To set up a delegate, follow these steps:

1. Sign in to the [My Access portal](https://myaccess.microsoft.com).
2. On the left menu, select **Approvals** or **Access reviews**.
3. Select **Delegate approvals and access reviews**.
4. In the dialog box that opens:

    1. In the **User** field, enter the name or email of the person you want to delegate to.
    2. Set the **Start date** for the delegation.
    3. Set the **End date** for the delegation, or select the **No end date** checkbox for an indefinite delegation.
5. Select **Delegate**.

The active delegation appears on both the **Approvals** page and the **Access reviews** page.

### Edit or remove a delegate

#### Edit the delegate

1. Sign in to the [My Access portal](https://myaccess.microsoft.com).
2. On the left menu, select **Approvals** or **Access reviews**.
3. Select the active delegate display that shows your current delegate's name.
4. In the **Edit delegate** dialog box, update the delegate, start date, or end date as needed.
5. Select **Save and apply**.

#### Remove the delegate

1. Sign in to the [My Access portal](https://myaccess.microsoft.com).
2. On the left menu, select **Approvals** or **Access reviews**.
3. Select the active delegate display that shows your current delegate's name.
4. In the **Edit delegate** dialog box, select **Remove delegate**.
5. Select **Confirm**.

After you confirm, the delegate can no longer respond to your approvals and access reviews.

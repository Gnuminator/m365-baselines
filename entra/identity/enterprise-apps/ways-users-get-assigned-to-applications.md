---
source: https://learn.microsoft.com/entra/identity/enterprise-apps/ways-users-get-assigned-to-applications
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "dNTIqY6jCAJuohQi7ijD70yiSl0="
last_modified: Mon, 07 Dec 2026 09:55:16 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/ways-users-get-assigned-to-applications
sha256: cc83e05c872b9a2d1db937cc8174877510e33c52c81d8d6ffb02c27dd07733ed
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understand how users are assigned to apps - Microsoft Entra ID

This article helps you to understand how users get assigned to an application in your tenant.

## How do users get assigned an application in Microsoft Entra ID?

There are several ways a user can be assigned an application. Assignment can be performed by an administrator, a business delegate, or sometimes, the user themselves. Below describes the ways users can get assigned to applications:

- An administrator [assigns a user](assign-user-or-group-access-portal) to the application directly
- An administrator [assigns a group](assign-user-or-group-access-portal) that the user is a member of to the application, including:

    - A group that was synchronized from on-premises
    - A static security group created in the cloud
    - A [dynamic security group](../users/groups-dynamic-membership) created in the cloud
    - A Microsoft 365 group created in the cloud
    - The [All Users](/en-us/entra/fundamentals/how-to-manage-groups) group
- An administrator enables [Self-service Application Access](manage-self-service-access) to allow a user to add an application using [My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510) **Add App** feature **without business approval**
- An administrator enables [Self-service Application Access](manage-self-service-access) to allow a user to add an application using [My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510) **Add App** feature, but only **with prior approval from a selected set of business approvers**
- An administrator enables [Self-service Group Management](../users/groups-self-service-management) to allow a user to join a group that an application is assigned to **without business approval**
- An administrator enables [Self-service Group Management](../users/groups-self-service-management) to allow a user to join a group that an application is assigned to, but only **with prior approval from a selected set of business approvers**
- One of the application's roles is included in an [entitlement management access package](../../id-governance/entitlement-management-access-package-resources), and a user requests or is assigned to that access package
- An administrator assigns a license to a user directly, for a Microsoft service such as [Microsoft 365](https://www.microsoft.com/microsoft-365)
- An administrator assigns a license to a group that the user is a member of, for a Microsoft service.
- A user [consents to an application](user-admin-consent-overview#user-consent) on behalf of themselves.

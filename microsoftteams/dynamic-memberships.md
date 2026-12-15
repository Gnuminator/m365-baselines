---
source: https://learn.microsoft.com/microsoftteams/dynamic-memberships
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UhvlJXTh5IWAvaeKHnUgtls696E="
last_modified: Wed, 09 Dec 2026 13:09:58 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/dynamic-memberships
sha256: d8c75176e57d0eee07c0b50119264ee75e06c2b2937241048cf0d1ebcf62720e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of dynamic membership for teams - Microsoft Teams

Microsoft Teams supports teams associated with Microsoft 365 groups by using *dynamic membership*. Dynamic membership defines membership of a team by one or more rules that check for certain user attributes in Microsoft Entra ID. Users are automatically added or removed to the correct teams as user attributes change or users join and leave the tenant.

With dynamic membership, you can set up teams for certain cohorts of users in your organization. Possible scenarios include:

- A hospital can create distinct teams for nurses, doctors, and surgeons to broadcast communications. This feature is especially important if the hospital relies on temporary employees.
- A university can create a team for all faculty within a particular college, including an adjunct faculty that changes frequently.
- An airline wants to create a team for each flight (like a Tuesday afternoon nonstop from Chicago to Atlanta) and has a frequently changing flight crew automatically assigned or removed as needed.

Dynamic membership allows a team's members to update automatically based on a specific set of criteria, instead of manually managing membership. Using dynamic membership requires Microsoft Entra ID P1 licenses. [Tenant admins assign team membership](/en-us/azure/active-directory/users-groups-roles/groups-dynamic-membership) to a user's Microsoft Entra properties.

Microsoft Teams might take anywhere from a few minutes to up to 2 hours to reflect dynamic membership changes once they take effect in the Microsoft 365 group for a team.

When using teams with dynamic groups:

- Rules can define who is a team member, but not who is a team owner.
- Owners can't add or remove users as members of the team since dynamic group rules define members.
- Teams clients don't allow member management for the team. Options to add members, edit member roles, send and approve join requests, and leave the team are all hidden.

To create a team that uses dynamic membership, start by [creating a dynamic Microsoft 365 group](/en-us/azure/active-directory/users-groups-roles/groups-create-rule) and then [create a team from that group](https://support.microsoft.com/office/create-a-team-from-an-existing-group-24ec428e-40d7-4a1a-ab87-29be7d145865).

You can change an existing team to have a dynamic membership. See [Change static group membership to dynamic in Microsoft Entra ID](/en-us/azure/active-directory/users-groups-roles/groups-change-type) for information.

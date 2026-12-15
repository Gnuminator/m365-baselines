---
source: https://learn.microsoft.com/entra/id-governance/entitlement-management-suggested-access-packages
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+Rl2Vku/VeNiX0ZMbdJoRIu/DiY="
last_modified: Tue, 08 Dec 2026 12:19:13 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-suggested-access-packages
sha256: c546b9bee1d49d489c3dd01439b3bd6331a9c8548caf54ab15e67afb4590490c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Show suggested access packages for My Access in entitlement management - Microsoft Entra ID Governance

In My Access, Microsoft Entra ID Governance users can see a curated list of suggested access packages in My Access. This capability allows users to quickly view the most relevant access packages for them based off their peers' access packages and previous assignments without scrolling through all their available access packages.

The suggested access packages list is created by finding people related to the user (manager, direct reports, organization, team members) and recommending access packages based on what the users’ peers have. The user is also suggested access packages that were previously assigned to them.

## Settings for end users to see their suggested access packages in My Access

Follow these steps to enable suggested access packages in My Access.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Identity Governance Administrator](../identity/role-based-access-control/permissions-reference#identity-governance-administrator).
2. Browse to **ID Governance** &gt; **Entitlement management** &gt; **Control configurations** &gt; **My Access settings for end users**.

    [![Screenshot of opt-in feature selection option.](media/entitlement-management-suggested-access-packages/opt-in-features-selection.png)](media/entitlement-management-suggested-access-packages/opt-in-features-selection.png#lightbox)
3. For Show insights for suggested access packages in My Access, select *Past assignments, Past assignments and peers without names*, or *Past assignments and peers with names*.
4. Select **Save**.
5. Sign in to the My Access portal at https://myaccess.microsoft.com. Select **Access packages** to see your suggested access packages.[![Screenshot of suggested access packages.](media/entitlement-management-suggested-access-packages/suggested-access-packages.png)](media/entitlement-management-suggested-access-packages/suggested-access-packages.png#lightbox)

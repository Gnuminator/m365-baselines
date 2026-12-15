---
source: https://learn.microsoft.com/entra/identity/users/groups-dynamic-rule-member-of
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "V6DtPrZEs6zChKFRBWhLIw0L4So="
last_modified: Sat, 05 Dec 2026 08:40:44 GMT
learn_updated_at: 2026-11-17T18:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-rule-member-of
sha256: 98182068a2131a32b230d384b83cd876f81e56c3b975e849f1d85e1edd3a20ea
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deprecated memberOf preview for dynamic membership groups - Microsoft Entra ID

Important

The earlier `memberOf` preview was deprecated in favor of **MemberOf Next**. The earlier preview ended on **November 3, 2026**. Dynamic membership groups, dynamic administrative units, and entitlement management auto-assignment policies that still used the earlier preview stopped updating and remained in their last known state.

For current capabilities, requirements, and setup instructions, see [Use MemberOf Next and Transitive Reports To in dynamic membership groups (preview)](groups-dynamic-rule-advanced). To move existing groups to MemberOf Next, see [Move existing MemberOf groups to MemberOf Next](groups-dynamic-rule-advanced#move-existing-memberof-groups-to-memberof-next).

The earlier `memberOf` preview in Microsoft Entra ID enabled admins to create dynamic membership groups and administrative units that populated by adding members of other groups. Apps that couldn't read group-based membership previously could read the flattened membership of these `memberOf` groups. These groups could also be used for licensing assignments.

The following diagram illustrates how the earlier preview populated Dynamic-Group-A with direct members of Security-Group-X and Security-Group-Y. Members of nested groups inside Security-Group-X and Security-Group-Y weren't included in Dynamic-Group-A.

![Diagram that shows how the memberOf attribute worked in the deprecated preview.](media/groups-dynamic-rule-member-of/member-of-diagram.png)

The earlier preview was available through the Azure portal, Microsoft Graph, and PowerShell. Source groups could be security groups, Microsoft 365 groups, or groups synced from on-premises Active Directory.

## Preview limitations

The following limitations applied to the deprecated preview. For the limitations of its replacement, see [MemberOf Next and Transitive Reports To preview limitations](groups-dynamic-rule-advanced#preview-limitations).

- The earlier preview was intended only for test environments because it could affect dynamic group processing across the tenant.
- Each Microsoft Entra tenant was limited to 500 dynamic groups that used the `memberOf` attribute. These groups counted toward the total dynamic group quota of 15,000.
- Each dynamic group could reference up to 50 source groups.
- Only direct members of source groups were included. Members of nested groups weren't included.
- A `memberOf` dynamic group couldn't define the membership of another `memberOf` dynamic group.
- The `memberOf` attribute couldn't be combined with other rules or operators.
- The dynamic group rule builder and rule validation weren't supported for `memberOf`.
- Large numbers of groups or frequent membership updates could slow dynamic membership processing for the tenant.
- Membership didn't automatically update when a source group was deleted. Affected users or devices remained members until the rule was modified.
- The earlier preview was available only in the public cloud.

## Move to MemberOf Next

MemberOf Next replaces the earlier preview with separate processing on a twice-daily schedule. It requires Microsoft Entra ID Governance and Standard priority. The name shown in the product and the rule syntax are unchanged.

For migration requirements and instructions, see [Move existing MemberOf groups to MemberOf Next](groups-dynamic-rule-advanced#move-existing-memberof-groups-to-memberof-next). For current setup instructions and guidance for dynamic administrative units, see [Use MemberOf Next and Transitive Reports To in dynamic membership groups (preview)](groups-dynamic-rule-advanced).

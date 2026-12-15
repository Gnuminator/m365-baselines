---
source: https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-resource-roles-overview-dashboards
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NZ8oJnS1JsaTAl+6LJmQ26FmVbI="
last_modified: Sat, 05 Dec 2026 09:51:23 GMT
learn_updated_at: 2026-04-24T05:08:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-resource-roles-overview-dashboards
sha256: c7bda2d5f9af6534c880b25508c13a9ee485055d585a1d7e18e646d1c6d41daf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Resource dashboards for access reviews in PIM - Microsoft Entra ID Governance

## Overview

You can use a resource dashboard to perform an access review in Privileged Identity Management (PIM). The Admin View dashboard in Microsoft Entra ID, part of Microsoft Entra, has three primary components:

- A graphical representation of resource role activations.
- Charts that display the distribution of role assignments by assignment type.
- A data area containing information about new role assignments.

![Screenshot of the Admin View dashboard, showing graphs and charts.](media/pim-resource-roles-overview-dashboards/rbac-overview-top.png)

![Screenshot of the Admin View dashboard, showing data lists.](media/pim-resource-roles-overview-dashboards/role-settings.png)

The graphical representation of resource role activations covers the past seven days. This data is scoped to the selected resource, and displays activations for the most common roles (Owner, Contributor, User Access Administrator), and for all roles combined.

On one side of the activations graph, two charts display the distribution of role assignments by assignment type, for both users and groups. You can change the value to a percentage (or vice versa), by selecting a slice of the chart.

Below the charts are listed the number of users and groups with new role assignments over the last 30 days, and roles sorted by total assignments in descending order.

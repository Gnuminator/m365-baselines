---
source: https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/setup/baseline-setup-tenant-identifier
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "x5E9CayH3uJLRe6jTr7LbMqKVao="
last_modified: Fri, 04 Dec 2026 13:17:56 GMT
learn_updated_at: 2026-11-06T03:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/education/guide/2-baseline/setup/baseline-setup-tenant-identifier
sha256: 41b4704202ee9c3499bace9e1003bfe7ab7c91c13ad65bd427664ec55c508a0a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 8 - Education Tenant Identifier - M365 Education

## Overview

Classify Microsoft Education tenants as either K-12 or Higher Education by using the new Microsoft Education Tenant Identifier. This identifier determines how students are treated by default and how they're granted or denied access to tools and products like Microsoft Copilot. Microsoft recommends every IT admin for a Microsoft 365 Education tenant set and verify their Tenant Identifier correctly.

## Tenant Identifier settings

The Education Tenant Identifier offers four settings. IT admins should pick the setting that best applies to their institution, to ensure appropriate student access to Microsoft Copilot in alignment with Microsoft policy.

![Screenshot showing options for the Tenant Identifier.](../../images/setup/tenant-identifier.png)

- **K-12:** If you're a K-12 school, district, or ministry of education, this setting is for you. When selected, students are treated as minors by default unless or until you set their ageGroup attribute in Microsoft Entra ID to notAdult or adult. Students with ageGroup set to minor aren't allowed to access Microsoft Copilot, regardless of their license assignment.
- **Higher Education:** If you're a college, university, technical school, or any post-secondary institution of higher learning, this setting is for you. When selected, students are treated as adults, unless or until you set their ageGroup attribute in Microsoft Entra ID to state otherwise. Students with ageGroup set to adult are allowed to access Microsoft Copilot, assuming they also have the required license assignment.
- **Other:** If you're a Research Institution, Academic Library, or other educational organization, this setting is for you. When selected, students are treated as adults, unless or until you set their ageGroup attribute in Microsoft Entra ID to notAdult or minor. Students with ageGroup set to adult are allowed to access Microsoft Copilot, if they also have the required license assignment.

## How to set the Education Tenant Identifier

To access the Tenant Identifier, follow these steps:

1. Sign in to the Microsoft 365 Admin Center as a Global Administrator.
2. Go to **Settings** &gt; **Org Settings**.
3. Under the **Services** tab, find **Microsoft Education Tenant Identifier**.
4. On the flyout, select the appropriate setting and select **Save**.

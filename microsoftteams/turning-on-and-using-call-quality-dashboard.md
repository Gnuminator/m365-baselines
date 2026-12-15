---
source: https://learn.microsoft.com/microsoftteams/turning-on-and-using-call-quality-dashboard
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aUQFfjaan4vQi/qj5ta3YA5ANRo="
last_modified: Fri, 04 Dec 2026 05:48:33 GMT
learn_updated_at: 2026-01-13T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/turning-on-and-using-call-quality-dashboard
sha256: ca8663c1949f03fb21ea42a91af459e44b19861cff7ee92f00d35dcbd9c20780
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Call Quality Dashboard (CQD) setup - Microsoft Teams

Open the Microsoft Call Quality Dashboard (CQD) at https://cqd.teams.cloud.microsoft (sign in with your admin credentials). Or go to the Teams admin center and select **Analytics & reports** &gt; **Call Quality Dashboard**.

On the page that opens, select **Sign in** and enter the credentials for an administrator account that has "Activate CQD" privileges. This must be done only the first time your tenant accesses CQD in order to allow users holding less privileged admin roles to log in. CQD shows call and meeting quality at an org-wide level for Microsoft Teams and Skype for Business Server 2019.

Important

To use CQD with Skype for Business Server 2019, you'll have to [Configure Call Data Connector](/en-us/skypeforbusiness/hybrid/configure-call-data-connector). See [Plan Call Data Connector](/en-us/skypeforbusiness/hybrid/plan-call-data-connector) before you start.

## Assign admin roles for access to CQD

Assign [roles](/en-us/microsoft-365/admin/add-users/about-admin-roles) for accessing CQD to the people who need to use it.

If you want non-admin users (such as support engineers and helpdesk agents) to use Call Quality Dashboard, you can assign those users one of the following roles, which gives access to CQD.

Important

Microsoft recommends that you use roles with the fewest permissions. This helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role. To learn more, see [About Admin roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

| - | View reports | View EUII fields | Create reports | Upload building data | Activate CQD |
| --- | --- | --- | --- | --- | --- |
| Global Administrator | Yes | Yes | Yes | Yes | Yes |
| Teams Administrator | Yes | Yes | Yes | Yes | Yes |
| Teams Communications Administrator | Yes | Yes | Yes | Yes | Yes |
| Teams Communications Support Engineer | Yes | Yes | Yes | No | No |
| Teams Communications Support Specialist | Yes | No | Yes | No | No |
| Skype for Business Administrator | Yes | Yes | Yes | Yes | Yes |
| Global Reader | Yes | Yes | Yes | No | No |
| Reports Reader^1^ | Yes | No | Yes | No | No |

^1^ In addition to reading CQD reports, the Reports Reader can view all the [activity reports](https://support.office.com/article/0d6dfb17-8582-4172-a9a9-aed798150263) in the admin center and any reports from the [Microsoft 365 Adoption content pack](https://support.office.com/article/77ff780d-ab19-4553-adea-09cb65ad0f1f).

Note

If you're not seeing [EUII (end-user identifiable information)](cqd-data-and-reports#euii-data) and you have one of the roles that's permitted to see this information, keep in mind that CQD only keeps EUII for 28 days. Anything older than 28 days is deleted. Additionally, users assigned to one or more [Administrative Units](/en-us/azure/active-directory/roles/administrative-units) don't see EUII even if their role would ordinarily allow it.

For more information about these roles, see [About Office 365 admin roles](/en-us/office365/admin/add-users/about-admin-roles).

After the first time you sign in with a role that can activate CQD, CQD will become accessible to admins with the lesser privileged roles as shown in the table.

### Limitations

- CQD does not currently support [delegated administration for Microsoft Partners](/en-us/office365/admin/add-users/about-admin-roles?view=o365-worldwide#delegated-administration-for-microsoft-partners).
- Users assigned to one or more [Administrative Units](/en-us/azure/active-directory/roles/administrative-units) don't see end-user identifying information (EUII) even if their role would ordinarily allow it.

## Use Power BI to analyze CQD data

[Download Power BI query templates for CQD](https://www.microsoft.com/download/details.aspx?id=102291). These are customizable Power BI templates you can use to analyze and report your CQD data.

Read [Use Power BI to analyze CQD data](cqd-power-bi-query-templates) to learn more.

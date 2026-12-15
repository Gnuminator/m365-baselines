---
source: https://learn.microsoft.com/sharepoint/content-management-assessment
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xDCkv+wedz04TNIMuLvRcf2jgSw="
last_modified: Fri, 04 Dec 2026 13:13:28 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/content-management-assessment
sha256: 6d8bb3eaa15b21a11e75a2eefc309b08ff9fe5c807fd491b571eec879676acca
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Assess your organization's content management status - SharePoint in Microsoft 365

[SharePoint Advanced Management](/en-us/sharepoint/advanced-management) (SAM) provides a comprehensive set of tools for assessing and improving your organization's content management practices with actionable insights and recommendations. Content Management Assessment is the hub for these capabilities.

![Screenshot of the SharePoint Advanced Management Content Management Assessment dashboard showing the assessment results with impacted sites on the left and report findings panel on the right.](sharepointonline/media/sam-content-management-assessment/sam-content-management-assessment.png)

## What is Content Management Assessment?

Content Management Assessment is a built-in, easy-to-use feature of SharePoint Advanced Management. With just one click, you can quickly check and improve how your organization manages content within SharePoint environments. Content Management Assessment provides a simple, guided process for administrators to:

- Identify potentially overshared content
- Find issues or risks (such as inactive or ownerless sites)
- Define Copilot readiness for the organization
- Ensure compliance and maintain data integrity
- Receive actionable recommendations for remediation
- Track progress over time with recurring assessments

The assessment uses the SharePoint Advanced Management (SAM) toolkit, running a suite of essential reports to surface key findings and categorize sites that might require attention. It makes content governance accessible and actionable, even for admins who might not have deep technical expertise.

## Included reports

Currently, the Content Management Assessment includes the following reports:

- **[Inactive sites report](/en-us/sharepoint/inactive-site-policy)**: Identifies sites with no activity in the past 180 days.
- **[Site ownership report](/en-us/sharepoint/site-ownership-policy)**: Detects sites without owners or with only one owner.
- **[Broken inheritance report](/en-us/sharepoint/what-is-permissions-inheritance)**: Finds sites where permission inheritance is broken.
- **[Unrestricted internal sharing via EEEU (Everyone Except External Users) report](/en-us/sharepoint/data-access-governance-reports#what-is-the-everyone-except-external-users-eeeu-report)**: Locates content shared with all internal users.
- **[Unrestricted sharing via sharing links](/en-us/sharepoint/data-access-governance-reports#what-is-the-sharing-links-report)**: Discovers content shared through overly permissive sharing links.

Note

- Depending on the size of the tenant, reports can take between 2 hours and 72 hours to run.
- Reports run on all sites across the organization. They don't take any action without the admin's consent.

## Why use Content Management Assessment?

Organizations face increasing complexity in managing content across large Microsoft 365 tenants. Common challenges include:

- Uncertainty about where to start with governance.
- Difficulty identifying whether there are actual problems or risks.
- Lack of clarity on whether existing governance measures are sufficient.
- The need for ongoing monitoring and improvement.

Content Management Assessment addresses these challenges by:

- **Automating discovery**: Automatically discover and categorize potentially impacted sites without manual intervention.
- **Clear, actionable findings**: Provide a clear list of issues with specific recommended next steps for each finding.
- **Eliminating manual work**: Reduce the need for custom scripts or manual audits, which can be time-consuming and error-prone.
- **On-demand reassessment**: Allow administrators to rerun the assessment monthly to ensure continuous improvement and compliance.

## What do you need to access Content Management Assessment?

See [SharePoint Advanced Management prerequisites](sharepoint-advanced-management-prerequisites).

## Where to find Content Management Assessment

You can access Content Management Assessment in the SharePoint Admin Center:

1. Sign in to the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219).
2. In the navigation pane, select **Advanced Management**.
3. Look for the new assessment starting screen, as shown in the following image:

    ![Screenshot of the SharePoint Advanced Management Content Management Assessment dashboard showing the start assessment button.](sharepointonline/media/sam-content-management-assessment/start-content-management-assessment.png)

    (Previously, the menu-based view was available under **All Features**).
4. Select **Start assessment**.

The assessment automatically runs the relevant SAM reports, analyzes the results, and presents findings in a user-friendly dashboard, which includes:

- Visual summary of impacted sites
- Report findings, which list impacted sites, specific findings, and recommended actions for remediation. You can select each of the findings to see more details and related Microsoft Learn documentation to address the issue.
- The latest guidelines and documentation related to these policies.

## Next steps after running the assessment

1. **Review findings**: Examine the list of sites flagged as potentially impacted. The dashboard shows both the number and details of these sites.
2. **Take action**: For each finding, follow the recommended steps provided. These steps might include:

    - Creating or adjusting site policies, such as for potential oversharing, inactivity, or ownership.
    - Using built-in tools to fix problems.
    - Consulting linked documentation for further guidance.
3. **Monitor progress**: Rerun the assessment every 30 days to track improvements and catch new problems.

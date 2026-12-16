---
source: https://learn.microsoft.com/office365/servicedescriptions/project-online-service-description/microsoft-project-online-service-description
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "0/Trk0Fy60XDd3kCGOD08Vrvn6M="
last_modified: Fri, 04 Dec 2026 20:02:52 GMT
learn_updated_at: 2026-12-02T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/project-online-service-description/microsoft-project-online-service-description
sha256: f884633a1003dea91f51c8561ee6d6305d7e1a76321900acbd46014bc3b79688
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Project Online service description - Service Descriptions

Note

Microsoft Project Online will be retired in September 2026. For more information, refer to this announcement: [Microsoft Project Online is retiring: What you need to know](https://techcommunity.microsoft.com/blog/plannerblog/microsoft-project-online-is-retiring-what-you-need-to-know/4450558)

Project Online is a flexible online solution for Project Portfolio Management (PPM) and everyday work. Project Online provides powerful project management capabilities for planning, prioritizing, and managing projects and project portfolio investments—from almost anywhere on almost any device. Project Online can be used by administrators, portfolio managers and viewers, project and resource managers, and team leads and members. Project Online is built on the SharePoint platform, and it stores data in the SharePoint data store.

## Available plans

Project Online is available through two subscriptions: Project Plan 3 and Project Plan 5. For more information on subscriptions that enable users for Project Online, see [Compare Project Management Solutions and Costs | Microsoft Project](https://www.microsoft.com/microsoft-365/project/compare-microsoft-project-management-software).

Team member access is available through Project Online Essentials and Project Plan 1. Find more information on team members here.

Note

Project Online Essentials does not include Project for the web. Project Plan 1 includes both Project for the web and Project Online Essentials.

## Feature availability

The following table lists the major Project Online features available across plans. Features listed in this section and in [Project Online features](/en-us/office365/servicedescriptions/project-online-service-description/project-online-service-description#project-online-features) interact only with data in the Project Online SharePoint data store. This table may change without notice (certain caveats apply). For more information, see the footnotes.

| Feature | Project Plan 3 | Project Plan 5 |
| --- | --- | --- |
| [**Project, task, and time management**](/en-us/projectonline/project-features-descriptions) | Yes | Yes |
| Alerts and reminders^1^ | Yes | Yes |
| Baselines | Yes | Yes |
| Board view | Yes | Yes |
| Critical path | Yes | Yes |
| Deliverable management | Yes | Yes |
| Dependencies | Yes | Yes |
| Gantt view | Yes | Yes |
| Grid view | Yes | Yes |
| Issue and risk management | Yes | Yes |
| Master projects | Yes | Yes |
| Notifications^1^ | Yes | Yes |
| Project Home | Yes | Yes |
| Project versioning | Yes | Yes |
| Summary tasks | Yes | Yes |
| Task scheduling | Yes | Yes |
| Task updates | Yes | Yes |
| Timelines | Yes | Yes |
| Timesheets | Yes | Yes |
| Timesheet approvals | Yes | Yes |
| Non-working time setup | No | Yes |
| [**Collaboration**](/en-us/projectonline/project-features-descriptions) |  |  |
| Attachments | Yes | Yes |
| External team members^4^ | Yes | Yes |
| Project sites | Yes | Yes |
| [**Demand management**](/en-us/projectonline/project-features-descriptions) |  |  |
| Project request approval workflow setup | No | Yes |
| Project request forms creation | No | Yes |
| Project requests | Yes | Yes |
| [**Resource, program, and portfolio management**](/en-us/projectonline/project-features-descriptions) |  |  |
| Project costing and budgeting | Yes | Yes |
| Project team setup | Yes | Yes |
| Resource capacity views | Yes | Yes |
| Resource costing | Yes | Yes |
| Resource engagements (bookings) | Yes^6^ | Yes^7^ |
| Resource capacity planning | No | Yes |
| Roadmaps | Yes | Yes |
| Portfolio analysis and prioritization | No | Yes |
| Dashboards/portals | Yes | Yes |
| Work, generic, and material resources | Yes | Yes |
| [**Reporting**^3^](/en-us/projectonline/project-features-descriptions) |  |  |
| Out-of-box reporting | Yes | Yes |
| Custom reports | Yes | Yes |
| Dashboards and portals | Yes | Yes |
| [**Customization and integration**](/en-us/projectonline/project-features-descriptions) |  |  |
| Custom branding | No | Yes |
| Custom fields | Yes | Yes |
| Formulas | Yes | Yes |
| PowerApps^8^ | Yes | Yes |
| Workflows^9^ | Yes | Yes |
| Microsoft 365 integration^1^ | Yes | Yes |
| Microsoft Planner integration^1^ | Yes | Yes |
| [**Security, user, and service management**](/en-us/projectonline/project-features-descriptions) |  |  |
| Active Directory integration^5^ | Yes | Yes |
| User management | No | Yes |
| Service administration | No | Yes |

### Notes

^1^ Requires an Office or Microsoft 365 commercial subscription.^2^ Azure Boards acquired separately.^3^ Reporting for Project Online using Power BI requires a Power BI license.^4^ Project Online licensing for guests follows the same policy as that for internal users. Any interaction on a Project Online site requires a Project Plan 3 or Project Plan 5 subscription.^5^ Active Directory requires a separate subscription. ^6^ Users with a Project Plan 3 subscription can submit resource engagement requests. They cannot review, fulfill, or approve resource engagement requests. ^7^ Users with a Project Plan 5 subscription can submit, review, fulfill, and approve resource engagement requests.^8^ Building and using separate Power Apps beyond the out-of-the-box Project application that access Project for the web or Project Online customer data requires a separate Power Apps subscription.^9^ Power Automate use within Project is limited to the context of the Project application. What this means is that for both triggers and actions, flow entitlements included with Project can:

- Connect to any data source within the use rights of the Project application:
    - Data sources available via standard connectors
    - Project data via the Microsoft Dataverse connector
- Be triggered directly from within the Project application (via built-in trigger/action)

If the flow is isolated and has nothing to do with the Project application, then a platform license will need to be purchased.

## Learn more

For more information about Project Online, check out the following resources:

### Use of SharePoint Online

Project Online requires the use of SharePoint Online, which is provisioned as part of Project Online. Rights to the SharePoint Online functionality provided with Project Plan 3 or Project Plan 5 subscriptions are limited to storing and accessing data to support Project Online.

### Using Project for the web and Project Online together

Although Project for the web and Project Online are separate applications, you can use them side by side. You can see all your projects from both applications in Project Home. You can use the Project Roadmap capability to build roadmaps that include projects from both applications. And you can use Power BI and the Project for the web Power BI content pack to gain insights into projects and resources across the two applications.^3^

Going forward, Microsoft will focus on Project for the web innovations. However, you can continue using Project Online with confidence as it will continue to receive key performance and security improvements.

### Data backup and retention

Project Online has the same data backup and retention policy as Office 365. For details, see [Data Retention, deletion, and destruction in Microsoft 365](/en-us/compliance/assurance/assurance-data-retention-deletion-and-destruction-overview).

### Data Encryption

To learn more about data encryption in Project Online see [Data Encryption in OneDrive for Business and SharePoint Online - Microsoft 365 Compliance | Microsoft Docs](/en-us/microsoft-365/compliance/data-encryption-in-odb-and-spo)

### Project Online boundaries and limitations

Project Online has some limitations. For more information, see [Project Online: software boundaries and limits](https://support.office.com/article/5A09DBCE-1E68-4A7B-B099-D5F1B21BA489).

### Service considerations

Microsoft Project Online is available in commercial, education and GCC, GCC High and DoD subscriptions.

Learn more about [Office 365 US Government](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/office-365-us-government).

### Team member functionality

Team member functionality for Project Online is available through a Project Online Essentials or Project Plan 1 subscription. Project Online Essentials is a team member add-on subscription for customers who have Project Plan 3 or Project Plan 5 Project Online Essentials. Project Plan 1 subscriptions give team members a web interface to perform task and time updates to projects managed in Project Online.

Team members with Project Online Essentials or Project Plan 1 subscriptions can perform the following Project Online functions:

- Use a web-based interface
- Update tasks, issues, and risks
- Submit timesheets
- Share documents and collaborate with Microsoft Teams or Skype for Business users

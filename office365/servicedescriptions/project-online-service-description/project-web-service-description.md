---
source: https://learn.microsoft.com/office365/servicedescriptions/project-online-service-description/project-web-service-description
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "qMzH0H+GrdnvpTMDTrJ5hhmvIak="
last_modified: Fri, 04 Dec 2026 11:56:29 GMT
learn_updated_at: 2026-12-02T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/project-online-service-description/project-web-service-description
sha256: 295b126eb9917cf9bd4afded1fa76c140bae9a23caaae4d89acdb6805ab82e86
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Project for the web service description - Service Descriptions

Note

**Microsoft Project for the web is retiring on August 1, 2025**. You can continue using most of the Project for the web capabilities in Microsoft Planner once it's rolled out to your organization. Learn more about Planner in [Frequently asked questions about Planner](https://support.microsoft.com/en-us/office/frequently-asked-questions-about-microsoft-planner-d1a2d4e6-a4d7-408c-a48a-31caaa267de5) and [Planner help & learning](https://support.microsoft.com/en-us/planner).

Project for the web is Microsoft's most recent offering for cloud-based work and project management. Project for the web provides simple, powerful work management capabilities to meet most needs and roles. Project managers and team members can use Project for the web to plan and manage work of any size.

Project for the web is built on the Microsoft Power Platform. The Power Platform consists of PowerApps, Power Automate, Power BI, and the Microsoft Dataverse. Project for the web data is stored in the Microsoft Dataverse.

## Available plans

Project for the web is available through three subscriptions: Planner Plan 1, Planner and Project Plan 3, and Planner and Project Plan 5. Features listed in [Project for the web features](/en-us/office365/servicedescriptions/project-online-service-description/project-online-service-description#project-for-the-web-features) interact only with data in the Project for the web data store. For more information on subscriptions that enable users for Microsoft Project for the web, see [Compare project management solutions and costs](https://www.microsoft.com/microsoft-365/project/compare-microsoft-project-management-software).

Features that are included with Planner in M365 aren't included in Planner Plan 1, Planner and Project Plan 3, and Planner and Project Plan 5. Users will need a M365 subscription to access Planner features.

## Feature availability

The following table lists the major Microsoft Project for the web features available across plans. Certain caveats apply. For more information, see the footnotes. This table may change without notice.

| Feature Category | Feature | Office 365 licenses | Plan 1 | Plan 3 | Plan 5 |
| --- | --- | --- | --- | --- | --- |
| [**Project, task, and time management**](/en-us/projectonline/project-features-descriptions) | Project Home | Yes | Yes | Yes | Yes |
|  | Update tasks | Yes^8^ | Yes | Yes | Yes |
|  | Grid view | Yes^8^ | Yes | Yes | Yes |
|  | Board view | Yes^8^ | Yes | Yes | Yes |
|  | Task scheduling | Yes^8^ | Yes | Yes | Yes |
|  | Dependencies | View Only | Yes | Yes | Yes |
|  | Timeline view (Gantt chart) | No | Yes | Yes | Yes |
|  | Create and use task custom fields | View Only | Yes | Yes | Yes |
|  | Subtasks | Yes^8,9^ | Yes | Yes | Yes |
|  | Checklists | Yes^8^ | Yes | Yes | Yes |
|  | Priority | Yes^8^ | Yes | Yes | Yes |
|  | Labels | Yes^8^ | Yes | Yes | Yes |
|  | Milestones | View Only | Yes | Yes | Yes |
|  | Goals | No | Yes | Yes | Yes |
|  | Task History^10^ | No | No | Yes | Yes |
|  | Templates | No | Yes | Yes | Yes |
| [**Collaboration and Agile**](/en-us/projectonline/project-features-descriptions) | Microsoft Teams integration^1^ | Yes | Yes | Yes | Yes |
|  | Task Conversations^1^ | Yes | Yes | Yes | Yes |
|  | Sprints and Backlogs | No | Yes | Yes | Yes |
|  | People view | No | Yes | Yes | Yes |
|  | Guest Users Access | Yes^8^ | Yes | Yes | Yes |
|  | Coauthoring | Yes^8^ | Yes | Yes | Yes |
| [**Advanced Resource and Schedule management**](/en-us/projectonline/project-features-descriptions) | Advanced Dependencies | View only | View only | Yes | Yes |
|  | Roadmaps^11^ | View only | View only | Yes | Yes |
|  | Critical path | No | No | Yes | Yes |
|  | Assignments View | No | No | Yes | Yes |
|  | Create resource requests^2^ | View only | View only | Yes | Yes |
|  | Accept a booking proposal^2^ | View only | View only | Yes | Yes |
|  | Create and update bookings to fulfill the resource requests^2^ | View only | View only | View only | Yes |
|  | Manage skills/proficiencies on your resources | View only | View only | View only | Yes |
| [**Reporting**](/en-us/projectonline/project-features-descriptions)^3^ | Read reports from Project for the web data | Yes | Yes | Yes | Yes |
|  | Charts View | Yes | Yes | Yes | Yes |
|  | Create reports using Project for the web data | No | Yes | Yes | Yes |
| [**Customization**](/en-us/projectonline/project-features-descriptions) | Conditional Coloring | View only | Yes | Yes | Yes |
|  | Custom columns | View only | Yes | Yes | Yes |
|  | Customize views and forms^4^ | View only | Yes | Yes | Yes |
|  | Use Project with custom tables^5^ | View only | 5 | 15 | Unlimited |
| [**Power Automate Workflows and Business Process Flows**](/en-us/projectonline/project-features-descriptions)^6^ | Define and use Power Automate Cloud flows that utilize Project data including custom tables and columns | No | Yes | Yes | Yes |
|  | Define Power Automate Business Process flows that utilize Project data including custom tables and columns. | No | No | Yes | Yes |
|  | Use Power Automate Business Process flows that utilize Project data | No | Yes | Yes | Yes |
| [**Security and user management**](/en-us/projectonline/project-features-descriptions) | Office Modern Groups | Yes | Yes | Yes | Yes |
|  | Third-Party Apps | No | Yes | Yes | Yes |
|  | Connect to *Project for the web* with third-party apps^4^ | View Only^7^ | Yes | Yes | Yes |

^1^ Requires a Microsoft Teams license. ^2^ Customers with a Microsoft Planner and Project Plan 3/5 license(s) are only allowed to use Universal Resource Scheduling to schedule Project and Task tables within the context of a project. ^3^ Reporting for Project for the web using Power BI requires a Power BI license. ^4^ Building and using separate Power Apps beyond the out-of-the-box Project application that access Project for the web or Project Online customer data requires a separate Power Apps subscription. ^5^ Limited to the use of custom tables within the context of Project only. Not for any other M365 or D365 solution that could be deployed in the same environment. ^6^ Power Automate use within Project is limited to the context of the Project application. What this means is that for both triggers and actions, flow entitlements included with Project can:

- Connect to any data source within the use rights of the Project application:
    - Data sources available via standard connectors.
    - Project data via the Microsoft Dataverse connector.
- Be triggered directly from within the Project application (via built-in trigger/action).

^7^ View only entitlements are granted only from within a Power App.^8^ The Office 365 licensed capability varies across projects in default and custom environments. For projects in default environments, users have the listed edit capabilities. For projects in custom environments, users can view the listed capabilities. Office 365 E3 and E5 licensed users in custom environments can update the completion percentage of the task assigned to them.^9^ Users are able to create subtasks from existing subtasks at this time. ^10^ Not available in GCC.^11^ Roadmaps can't be connected to Azure DevOps in GCC as Azure DevOps isn't available in GCC.

## Learn more

### Microsoft Project Resources

#### Architecture

[Project architecture diagram](/en-us/project-for-the-web/project-architecture-overview) shows how Project for the web works with the Power Platform, Power BI, and third-party services. While the Roadmap (Portfolio Service) is only installed in the default environment, the Roadmap can display projects from any environment that the Project app is supported. The Project solution can be installed on the default, production, and sandbox Dataverse environments.

#### Project Roadmap and Power Automate

Project Roadmap requires the use of Power Automate, which is provisioned as part of your Project subscription. Power Automate functionality that comes with Project for the web appears as the **Flow for Project** service plan in the **Apps** section of the Microsoft 365 admin center.

#### Project for the web and Microsoft Dataverse

Project for the web requires the use of the Microsoft Dataverse for storing its data. A Microsoft Dataverse database is provisioned as part of your Project subscription. Rights to Microsoft Dataverse functionality are limited to storing and accessing data to support Project for the web. Microsoft Dataverse functionality required by Project appears as the **Common Data Service for Project** service plan in the **Apps** section of the Microsoft 365 admin center.

For Project Customers with five (5) or more Project for the web licenses, you may deploy Project for the web to Power Platform Production and Sandbox environments. Learn more [here](/en-us/project-for-the-web/deploying-project).

| Capacity Included/Accrued | Plan 1 | Plan 3 | Plan 5 |
| --- | --- | --- | --- |
| Dataverse (formerly Common Data Service) Database: Included/tenant | 3 GB | 5 GB | 5 GB |
| Dataverse Database: Accrued/User Subscription License (USL) | 50 MB | 250 MB | 250 MB |
| Dataverse Log: Included/tenant | 2 GB | 2 GB | 2 GB |
| Dataverse File: Included/tenant | 20 GB | 20 GB | 20 GB |
| Dataverse File: Accrued/USL | 400 MB | 2 GB | 2 GB |

There are additional Microsoft subscriptions beyond Project that entitle Dataverse storage capacity. For other Dataverse storage capacity entitlements, see the [Dynamics 365 Licensing Guide](https://go.microsoft.com/fwlink/?LinkId=866544&amp;clcid=0x409) and the [Power Apps, Power Automate and Power Virtual Agents Licensing Guide](https://go.microsoft.com/fwlink/?LinkId=2085130&amp;clcid=0x409).

#### Data backup and retention

Project for the web has the same data backup and retention policy as Office 365. For details, see [Data Retention, Deletion, and Destruction in Microsoft 365](/en-us/office365/Enterprise/office-365-data-retention-deletion-and-destruction-overview). For more information on how to manage backup and restore, see [Back up and restore environments](/en-us/power-platform/admin/backup-restore-environments). The default environment can’t be deleted and doesn’t support backup and restore. For more information on environments, see [The default environment](/en-us/power-platform/admin/environments-overview#the-default-environment).

#### Data Encryption

To learn more about data encryption in Project for the web, see [Encryption in Microsoft Dynamics 365](/en-us/microsoft-365/compliance/office-365-encryption-in-microsoft-dynamics-365).

#### Project for the web boundaries

Following table describes the boundaries on Project for the web.

| Entity/field | Limit |
| --- | --- |
| **Task** |  |
| Max. hierarchy level for task | 10 levels |
| Max. links (successor + predecessor) for a task | 20 |
| Max. duration of leaf task | 1250 days |
| Max. duration of summary task | 3650 days (10 years) |
| Max. resources that can be assigned to a task | 20 resources |
| Supported date range for task | 1/1/2000 – 12/31/2149 |
| **Project** |  |
| Max. total tasks for the project | 3000 |
| Max. total duration of the project | 3650 days (10 years) |
| Max. total resources for the project | 150 |
| Max. total links (successor only) for the project | 2000 |

#### Additional resources

- [Project for the web get started guide for admins - Project for the web | Microsoft Docs](/en-us/project-for-the-web/project-for-the-web-get-started-guide-for-admins)
- For best practices, news, and trends, go to the [Project blog](https://techcommunity.microsoft.com/t5/project-blog/bg-p/ProjectBlog)

### General Resources

#### Accessibility

Microsoft remains committed to the security of your data and the [accessibility](https://www.microsoft.com/trust-center/compliance/accessibility) of our services. For more information, see the [Microsoft Trust Center](https://www.microsoft.com/trust-center) and the [Office Accessibility Center](https://support.office.com/article/ecab0fcf-d143-4fe8-a2ff-6cd596bddc6d).

#### Messaging

To stay informed of upcoming changes, including new and changed features, planned maintenance, or other important announcements, visit the Message Center. For more information, see [Message center](/en-us/microsoft-365/admin/manage/).

#### Licensing terms

For licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/).

#### Licensing considerations

When your last Planner Plan 1, Planner and Project Plan 3, or Planner and Project Plan 5 subscription expires, your Project for the web instances will not be automatically deleted until you have no active subscriptions that depend on Microsoft Dataverse. For Project for the web trial subscriptions, your trial instances will not be deleted until you have no active subscriptions that depend on Microsoft Dataverse.

#### Service considerations

Project for the web is available in commercial, education and GCC subscriptions. It is not yet available in GCC High, and DoD. We're working on delivering Project for the web to you but are unable to share a firm timeframe currently.

Learn more about Office 365 US Government [here](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/office-365-us-government).

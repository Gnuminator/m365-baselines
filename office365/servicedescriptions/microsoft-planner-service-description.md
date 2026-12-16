---
source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "tvQOJt/KCaDVIF4bK6y64Xkp9GE="
last_modified: Fri, 04 Dec 2026 05:21:26 GMT
learn_updated_at: 2026-11-30T18:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-planner-service-description
sha256: 10bff860def28d0ac233bbfe14485ad20ae932e483c32aab72636e1328b45596
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Planner service description - Service Descriptions

Microsoft Planner is Microsoft’s cloud-based work management solution for planning, managing, and completing work across teams and organizations.

Planner brings together intuitive task management, collaborative planning, and project management capabilities in a web-based experience that integrates with Microsoft 365, including Microsoft Teams. Users can create plans, assign and manage tasks, track progress, and organize work with task cards that include due dates, status, checklists, labels, and file attachments.

Planner supports a range of work management needs, from simple team task tracking to more structured project planning. Project managers, team members, and business users can use Planner to manage work of different sizes and levels of complexity.

## Available plans

Microsoft Planner includes capabilities available through Microsoft 365 and Office 365 suites, with additional capabilities available through Planner Plan 1, Planner and Project Plan 3 subscriptions, and Microsoft 365 Copilot, depending on licensing.

In this service description, Microsoft 365 refers to Planner capabilities included with eligible Microsoft 365 and Office 365 suites for Commercial and Academic audiences.

For more information on subscriptions that enable users for Planner, see [Compare project management solutions and costs](https://www.microsoft.com/microsoft-365/planner/microsoft-planner-business-plans-and-pricing#plans).

## Feature availability

The following table lists the major Microsoft Planner features available across plans. Certain caveats apply. For more information, see the footnotes. This table may change without notice.

| Capability | Feature name | Microsoft Planner Included in Microsoft 365 | Planner Plan 1 | Planner and Project Plan 3 | Microsoft 365 Copilot |
| --- | --- | --- | --- | --- | --- |
| **Task authoring and organization** | Task editing^1^ | Yes^2^ | Yes | Yes | Yes |
|  | Views (Grid, Board, Calendar, and Charts) | Yes^2^ | Yes | Yes | Yes |
|  | My Day and My Tasks | Yes | Yes | Yes | Yes |
|  | Templates and duplicate plan^3^ | Yes | Yes | Yes | Yes |
|  | Task hierarchy^4^ | View only | Yes | Yes | View only |
|  | Finish date | No | Yes | Yes | Yes |
|  | Local custom fields | View only | Yes | Yes | Yes |
|  | Milestones^4^ | View only | Yes | Yes | View only |
|  | Goals | No | Yes | Yes | Yes |
|  | Sprints and Backlogs^4^ | No | Yes | Yes | No |
|  | Connected plans^3^ | View only | View only | Yes | No |
|  | Task scheduling^4^ | No | Yes | Yes | Yes |
|  | Critical path^4^ | No | No | Yes | No |
|  | Baselines^4^ | No | No | Yes | No |
| **Monitoring, tracking, and insights** | Task history | No | No | Yes | Yes |
|  | Timeline (Gantt) view | No | Yes | Yes | No |
|  | Task chat with @Mentions^3^ | Yes | Yes | Yes | Yes |
| **Resource and people management** | Task dependencies (finish-to-start)^4^ | View only | Yes | Yes | Yes |
|  | Advanced dependencies (start-to-start, finish-to-finish, start-to-finish)^4^ | View only | View only | Yes | View only |
|  | Lead and lag^4^ | View only | View only | Yes | View only |
|  | Assignments view^4^ | No | No | Yes | No |
|  | People view^4^ | No | Yes | Yes | No |
|  | Capacity view^3^ | No | No | Yes | No |
|  | Custom calendars^4^ | No | Yes | Yes | No |
| **Plan analysis and reporting** | Export to Excel | Yes | Yes | Yes | Yes |
| Customization | Smart backgrounds^3^ | Yes | Yes | Yes | Yes |
|  | Conditional coloring | View only | Yes | Yes | View only |
|  | Colored buckets | View only | Yes | Yes | View only |
| Extensibility and product integrations | Planner API in Microsoft Graph^5^ | Yes | Yes | Yes | Yes |
|  | Third-party apps^4^ | No^6^ | Yes | Yes | No |
|  | Power Automate cloud flows^7^ | Yes^3^ | Yes | Yes | Yes^3^ |
|  | Power Automate business process flows^7^ | No^6^ | Yes | Yes | No |
|  | Planner MCP Server | No | No | No | Yes |
| Program and portfolio management | Portfolios^4,8^ | No | View only | Yes | No |
| **Frontline empowerment** | Task management for frontline workers^9^ | Yes |  |  | No |

## Entitlements

^1^Simple task editing includes creating and assigning tasks and editing title, bucket, start and due date, priority, status, percent complete, labels, checklists, notes (rich text), attachments and recurrence. For access to premium fields, see the table above.^2^What Microsoft 365 users can do in a premium plan depends on where the plan is stored. For most organizations, plans are stored in the default environment, and users can make the edits listed in the table. If your admin has set up a separate environment for Planner, users can view these capabilities but can't edit them. One exception: users with Microsoft 365 or Office 365 E3 or E5, Microsoft 365 Business Standard, or Microsoft 365 Business Premium can still update the percent complete on tasks assigned to them. Microsoft 365 Business Basic users have view-only access.^3^Currently available only in unified plans. All users with Microsoft 365, Planner Plan 1, Planner and Project Plan 3, or Microsoft 365 Copilot can use unified plans. The features available to each user in a unified plan depend on their license.^4^Currently available only in premium plans. For more information, see [Compare Microsoft Planner basic vs. premium plans](https://support.microsoft.com/planner/compare-microsoft-planner-basic-vs-premium-plans). In premium plans, Microsoft 365 users can use the capabilities included with their license and have view-only access to all other premium capabilities.^5^Some Planner APIs in Microsoft Graph are metered. For more information, see [Microsoft Graph overview](/en-us/graph/overview).^6^View-only entitlements are granted only from within a Power App. Building and using separate Power Apps beyond the out-of-the-box Planner (Power) application that access Planner premium customer data requires a separate Power Apps subscription.^7^Power Automate use within Planner is limited to the context of the Planner application. For both triggers and actions, flow entitlements included with Planner can connect to any data source within the use rights of the Planner application (data sources available through standard connectors, and Project data through the Microsoft Dataverse connector), and can be triggered directly from within the Planner application. Planner Plan 1 users can use existing business process flows but can't create or edit them. Creating and editing business process flows requires Planner and Project Plan 3.^8^Refers to the portfolios feature. For more information, see [Manage multiple plans with portfolios in Microsoft Planner](https://support.microsoft.com/planner/manage-multiple-plans-with-portfolios-in-microsoft-planner).^9^Task management for frontline workers includes task publishing, task list recurrence, form and checklist completion requirements, the Planner Business Scenario API, and app-powered tasks.

## Planner across Microsoft 365

Planner is available across Microsoft 365 surfaces. Capabilities available on each surface depend on the user's license and plan type.

**Microsoft Teams**: Planner is available as an app in Microsoft Teams and can be added as a tab in a channel or chat. Users can view and manage plans and tasks, hold task conversations in channels, and chat about tasks with @mentions in unified plans. Teams integration requires a Microsoft Teams license.

**Microsoft Copilot**: Users with a Microsoft Copilot license can use Copilot capabilities in Planner, including Planner Agent, AI-assisted plan creation and task generation, AI-generated status reports, and Planner in Copilot Chat. For more information, see the Microsoft Copilot service description (/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot).

**SharePoint**: Users can create a new plan or display an existing plan on a SharePoint team site, either by adding a plan to the site or by adding the Planner web part to a site page. The web part shows the plan in Board or Charts view, and users can work with tasks directly on the page. Planner on SharePoint is available only on group-connected team sites. For the full set of Planner capabilities, users can open the plan in the Planner app. For more information, see [Use the Planner web part](https://support.microsoft.com/sharepoint/sites-pages/use-the-planner-web-part).

**Mobile**: Planner is available on iOS and Android through the Microsoft Planner mobile app and the Planner app in Microsoft Teams. For more information, see [Microsoft Planner for iOS help](https://support.microsoft.com/planner/microsoft-planner-for-ios-help) and [Microsoft Planner for Android help](https://support.microsoft.com/planner/microsoft-planner-for-android-help).

## Planner and Project Plan 5

Planner and Project Plan 5 reached end of sale on May 1, 2026. Existing customers may continue to use their subscriptions in line with applicable renewal and lifecycle policies. Project Online, previously included with Plan 5, retired on September 30, 2026.

Plan 5 includes all Planner and Project Plan 3 capabilities, plus the following:

| Feature | Plan 3 | Plan 5 |
| --- | --- | --- |
| Create and update bookings to fulfill resource requests^10^ | View only | Yes |
| Manage skills and proficiencies on resources | View only | Yes |
| Use Planner (Power App) with custom tables^11^ | Up to 15 | Unlimited |

Plan 5 includes the same Dataverse capacity as Plan 3.

^10^Customers with a Microsoft Planner and Project Plan 3 license can use Universal Resource Scheduling only to schedule Project and Task tables within the context of a project.^11^Use of custom tables is limited to the context of Planner premium. It doesn't extend to any other Microsoft 365 or Dynamics 365 solution deployed in the same environment.

Customers moving off Plan 5 can transition to Planner and Project Plan 3.

## Learn more

For more information about Microsoft Planner, check out the following resources:

- [Planner Help and Learning](https://support.microsoft.com/planner)
- [Planner documentation for admins](/en-us/office365/planner/planner-for-admins)
- [Planner API in Microsoft Graph](/en-us/graph/planner-concept-overview)
- [Planner Product Page](https://www.microsoft.com/microsoft-365/business/task-management-software)
- [Planner Blog in Microsoft Tech Community](https://techcommunity.microsoft.com/t5/planner-blog/bg-p/PlannerBlog)

### Licensing terms

For licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/).

### Messaging

To keep track of upcoming changes, including new and changed features, planned maintenance, or other important announcements, visit the Message Center. For more information, see [Message center](/en-us/microsoft-365/admin/manage/message-center).

### Accessibility

Microsoft remains committed to the security of your data and the [accessibility](https://www.microsoft.com/trust-center/compliance/accessibility) of our services. For more information, see the [Microsoft Trust Center](https://www.microsoft.com/trust-center) and the [Office Accessibility Center](https://support.microsoft.com/office/office-accessibility-center-resources-for-people-with-disabilities-ecab0fcf-d143-4fe8-a2ff-6cd596bddc6d).

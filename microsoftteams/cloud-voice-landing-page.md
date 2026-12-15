---
source: https://learn.microsoft.com/microsoftteams/cloud-voice-landing-page
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hrLrWsFnGS5fYnzBafnB6UjywZw="
last_modified: Fri, 04 Dec 2026 08:58:16 GMT
learn_updated_at: 2026-04-30T09:17:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/cloud-voice-landing-page
sha256: 6ea0a9482550edc35a1e7ca4318b096773fcd7bfe24734ce76f47398d310746a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Teams calling and cloud voice overview - Microsoft Teams

**APPLIES TO:**![](/en-us/skypeforbusiness/media/yes.png) 2015 ![](/en-us/skypeforbusiness/media/yes.png) 2019 ![](/en-us/skypeforbusiness/media/yes.png) Subscription Edition

This article is for IT administrators and IT professionals who are researching and planning the calling workloads in Microsoft Teams.

## Native Teams calling

Microsoft Teams is a Microsoft 365 application for communication and collaboration. It includes support for native 1:1 calling *and* group calling, from one Teams client to any other internal or external Teams clients.

Native calls between Teams clients are processed by Microsoft 365 Teams cloud services and include unlimited calling.

The Calls app in Teams allows users to originate calls to other Teams users, view call history, and access voicemail that is automatically set up for all Teams users.

Users can use a wide range of features to call each other. For example, they can select a name in their address book and place Teams calls to that person. They can transfer calls to other users, and set up distinctive rings. They make and receive calls using Teams on their mobile devices, on a laptop or PC with a headset, or one of many certified, third-party phone devices.

With the addition of a Public Switched Telephone Network (PSTN) connection to your tenant and Teams Phone licensing for your users, Teams calling also supports making and receiving external telephone calls and a rich set of enterprise-grade, telephone system features.

For more insight on Teams calling features, see [What is Teams Phone](what-is-phone-system-in-office-365) and [Teams calling features](here-s-what-you-get-with-phone-system).

Note

Calling is controlled at the tenant level, per calling policy with the setting [Make private calls](settings-policies-reference). If the **Make private calls setting** is turned off in the calling policy, users with that policy can't see the **Calls** app in their Teams client, can't escalate Chat conversations to audio calls, and can't receive incoming calls.

With **Make private calls setting** turned on, users can call from the **Calls** app and can escalate Chat conversations to audio calls. By default, Microsoft Teams native calling is turned on via policy for all users.

Note

All users licensed for Teams can make calls to other Teams users. To support users making Teams calls with other Teams users who are *external* to your organization, see [Collaborate with people outside your organization](communicate-with-users-from-other-organizations).

## Administering Teams calling

When planning to support Teams calling in your enterprise, consider the following topics to help you with your administrative duties:

### Administration methods

Delivery of the Teams calling workload is accomplished through the Microsoft 365 cloud service, and administrators manage the delivery of Teams calling and other Teams workloads and features through remote management of that cloud service.

#### Access

You can access your tenant and administer Teams Calling and other Teams related workloads using two methods:

- **Teams admin center**

    - For Commercial and Government Community Cloud (GCC) tenants, access Teams admin center via https://admin.teams.microsoft.com
    - For Government Community Cloud High (GCCH) tenants, access Teams admin center via [https://admin.gov.teams.microsoft.us](https://admin.gov.teams.microsoft.us/)
- **PowerShell**

    - To learn more about connecting to Teams and administering users, policies, and more with Teams PowerShell, see [Teams PowerShell overview](teams-powershell-overview).
- **Microsoft Graph Explorer**

    - To learn more about working with data in Microsoft Graph using Graph Explorer, see [Use Graph Explorer](/en-us/graph/graph-explorer/graph-explorer-overview).

#### Teams admin center overview

To learn more about general guidance for administering the Teams admin center, see the following article.

#### Access permissions

To administer Teams features, you must use a privileged role assigned to the account that's used to access your Teams tenant. To learn more about permissions that allow you to administer your tenant (with Teams admin center and with PowerShell) and about Microsoft's RBAC (Role Based Access Control) for Teams, see the following article.

### Policies

Microsoft Teams Phone supports a wide array of features that you control by policy. For example, traditional calling features, like call hold music, call park, call recording, and more, are all administered through policy. Policies can be applied at a global, group, and user level.

#### Teams policy management

To learn about general Teams policy administration concepts, see the following article.

#### Voice specific policies

For more information about voice settings that you can manage with Teams policy, see the following article.

### Network

For network best practices and to ensure it supports the optimal quality of Teams calls, see the following article.

### Reporting users' call activity

Native Teams *call history* for end-users, like other end-user activity, isn't itemized in usage reports for privacy reasons. However, with Microsoft Purview, Teams call metadata can be logged in eDiscovery investigations. To learn more about content reported in compliance investigations, see [Conduct an eDiscovery investigation of content in Microsoft Teams](/en-us/microsoft-365/compliance/ediscovery-teams-investigation).

For more generic insights, you can report on the overall volume of *call activity* in the following article.

### Reporting call quality performance

Microsoft Teams includes a set of tools that can be used to analyze call quality in real-time for single calls in progress or analyze performance trends of all calls across your organization. For more information on these tools to monitor call performance and quality, see the following article.

### Teams admin training

A wide range of resources are available for Teams administrators to learn more about Teams foundational and advanced topics. To view training resources for Teams admins, see the following article.

## Teams Phone and enterprise telecommunications

In addition to a rich set of native calling capabilities, Teams can also serve as your organization's telecommunications platform, allowing your end users to make and receive domestic and international telephone calls.

To learn more about using Teams as a phone system, see the following article.

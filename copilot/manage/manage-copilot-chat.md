---
source: https://learn.microsoft.com/copilot/manage/manage-copilot-chat
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "e0NWdLwgFsWHOQGXnwAtOLYSixs="
last_modified: Fri, 04 Dec 2026 03:02:27 GMT
learn_updated_at: 2026-11-03T21:58:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/manage-copilot-chat
sha256: f8bdc7274ca3ae625d5f4ce402f2f09265b362b40790a32cd5f30f55ce45a8f4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Copilot Chat

Note

Microsoft 365 Copilot is now named Microsoft Copilot, and Microsoft 365 Copilot Chat is now named Microsoft Copilot Chat. With this change, the primary URL for accessing the updated Copilot app is `copilot.cloud.microsoft`. To help ensure users' connections aren't blocked, see Ensure users can access Microsoft Copilot Chat (in this article).

## Ensure users can access Microsoft Copilot Chat

Note

Copilot Chat is available for students aged 13 and older. To help ensure appropriate access and deployment, see [Microsoft Copilot Chat for Students 13+](https://techcommunity.microsoft.com/blog/EducationBlog/microsoft-365-copilot-chat-for-students-13/4412957).

Users can sign in to the Microsoft Copilot app with a work or school account or a personal Microsoft account. Chats, files, permissions, available experiences, and protections remain separate based on the account used to sign in.

- To help ensure users receive enterprise protections, instruct them to sign in with their work or school account when using Microsoft Copilot Chat. Users see updated visual cues in the app that help identify whether they are in the Microsoft Entra ID (work or school) experience, or the Microsoft account (personal) experience. These include a different background color for each account type, "Work" label under the user profile in the navigation pane, and the green data protection shield in their Microsoft Entra ID experience.
- To manage whether users can sign in with personal accounts, see [Tenant Restrictions v2](/en-us/entra/external-id/tenant-restrictions-v2).
- To help ensure that the current and future Copilot experiences for enterprise tenants aren't affected:
    - Add `*.cloud.microsoft` to your organization's allow lists. Don't block individual domains and URLs under `*.cloud.microsoft`. Microsoft doesn't support allowing partial or only selected Microsoft 365 application URLs within the `*.cloud.microsoft` domain. Allow the entire `*.cloud.microsoft domain` to maintain service reliability and avoid disruptions.
    - Verify that rules, URL category filters, Conditional Access, or app control policies aren't blocking `copilot.cloud.microsoft` or the Copilot app. You can test connectivity to endpoints in the `*.cloud.microsoft` domain by using the [Microsoft 365 Connectivity test tool](https://connectivity.m365.cloud.microsoft/copilot).
    - Confirm that your environment aligns with the [Microsoft 365 and Copilot network requirements](/en-us/copilot/microsoft-365/microsoft-copilot-requirements#network-requirements).

Tip

To help users get started, see [Get started with Microsoft Copilot Chat](https://support.microsoft.com/microsoft-365-copilot/get-started-with-microsoft-365-copilot-chat).

## Manage Copilot Chat in Edge

Users can access Copilot Chat through the Copilot icon in Microsoft Edge when they're signed in with their Entra account. Users signed in with a Microsoft Entra account have [enterprise data protection](../plan/enterprise-data-protection).

### Manage Copilot Chat behaviour in Edge with group policy settings

Admins can use multiple group policy settings to manage the behavior of Copilot Chat in Edge sidebar:

| Behaviour | Policy setting |
| --- | --- |
| To allow or block Copilot Chat in Edge from using browsing context | Use the [EdgeEntraCopilotPageContext policy](/en-us/deployedge/microsoft-edge-policies#edgeentracopilotpagecontext). This policy can prevent Copilot Chat from using webpage or PDF content when it formulates responses to prompts. |
| To disable Copilot Chat in Edge entirely | Use the [HubsSidebarEnabled policy](/en-us/deployedge/microsoft-edge-policies#hubssidebarenabled). Blocking Copilot Chat in Edge automatically blocks all Edge sidebar apps from being enabled. |
| To allow or block Copilot Chat in Edge from using browsing context when users are signed in with their personal MSA Bing account while in the Edge work profile | Use the [CopilotPageContext policy](/en-us/deployedge/microsoft-edge-policies#copilotpagecontext). This policy prevents Microsoft Copilot (personal use) from using webpage or PDF content when it formulates responses to prompts. |

Note

If web search is turned off for Copilot Chat, responses might not be drawing on the most up-to-date or accurate information.

### Show the Copilot button in the toolbar

You can choose to show the Copilot button on the tool bar.

**To turn on or off the Copilot button on the toolbar:**

1. Go to **Microsoft Edge** &gt; **Settings** &gt; **Appearance** &gt; **Copilot and Sidebar**.
2. Under **App specific settings**, select **Copilot**.
3. Toggle on or off **Show Copilot button on the toolbar**.

### Allow or block Copilot from using browser content

You can choose to allow Copilot to use browser content.

**To allow or block Copilot from using browser content:**

1. Go to **Microsoft Edge** &gt; **Settings** &gt; **Appearance** &gt; **Copilot and Sidebar**.
2. Under **App specific settings**, select **Copilot**.
3. Toggle on or off **Allow Copilot to use browser content**.

## Manage Data Loss Prevention in Edge

Microsoft Edge for Business supports built-in Data Loss Prevention (DLP) capabilities that extend your organization's data protection controls to Copilot Chat in Edge. You can configure DLP policies using Microsoft Purview, Microsoft Intune Mobile Application Management (MAM), and Microsoft Defender for Cloud Apps (MDA) to help prevent unauthorized data exposure within Copilot Chat responses.

[Use DLP](/en-us/purview/dlp-microsoft365-copilot-location-learn-about) to prevent items with specific sensitivity labels from being used in the response summarization to prompts in Microsoft Copilot and Copilot Chat. For more information on the document types that Edge has access to, see [Microsoft Edge and access to page content](/en-us/deployedge/edge-learnmore-copilot-page-summary-results).

## Map the Copilot key

Users can access Copilot Chat for work and education in the Microsoft Copilot app. To support this experience, IT admins should remap the Copilot key to open the Microsoft Copilot app. For more information, see [Remap the Copilot key](/en-us/windows/client-management/manage-windows-copilot#policies-to-manage-the-copilot-key).

## Manage Copilot Chat on the web and in Outlook

The Copilot app is an integrated app that provides Copilot Chat via web, in the Microsoft Copilot app (web, desktop, mobile) and in Outlook (web, desktop, mobile).

Admins can deploy the Copilot app or manage its availability. For more information, see [How to manage the availability of an app in your organization](/en-us/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365#how-to-manage-the-availability-of-an-app-in-your-organization).

Note

Turning off the Let users access Microsoft apps in your tenant setting in Integrated Apps won't turn off the Copilot app. You must [manage the Copilot app directly](/en-us/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365#how-to-manage-the-availability-of-an-app-in-your-organization).

For more information on how Teams apps can be extended to Outlook and the Microsoft 365 app and managed, see [Integrated Apps in the Microsoft 365 admin center](/en-us/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365).

## Block users from using Copilot Chat

[Blocking Copilot through Integrated Apps](/en-us/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365#how-to-block-an-app) is a tenant-wide control that you can scope to specific users or groups, including licensed users. This setting blocks Copilot in the Microsoft Copilot app, Teams, Outlook, and Copilot Chat on the web for all users. To remove access to the Copilot app only for unlicensed users while retaining access for licensed users, see Removing access to Copilot Chat.

Users blocked through Integrated Apps see the *Copilot Chat was turned off for your organization* experience when opening Copilot Chat in the Copilot app.

### Provide a company policy URL

Organizations can provide a URL to the company policy or internal guidance page. This link appears on the *Copilot Chat was turned off for your organization* page for users who are blocked from accessing Copilot through the Integrated Apps control.

1. Sign in to the [Microsoft 365 admin center](https://admin.microsoft.com/) with an administrator account.
2. Select **Copilot** and then select **Settings**.
3. Select **View all**.
4. Select **Custom link for blocked Microsoft Copilot app**.
5. Enter a URL to your internal guidance page. Users see the link text **View info from your organization**, which directs them to the URL you configured.

## Manage Copilot Chat in Microsoft Teams

You can manage Copilot Chat in Teams through the Copilot app in the [Teams admin center](/en-us/microsoftteams/manage-apps). As with other Teams apps, a single Copilot app is managed for all users, regardless of license.

To manage Microsoft Copilot Chat, configure access for users without a Microsoft 365 Copilot license, and ensure licensed users are assigned access to the app, see [manage access](/en-us/microsoftteams/teams-app-permission-policies) and [pinning Microsoft Copilot Chat](../implement/pin-copilot-chat-navbar).

## Remove access to Copilot Chat

If you want to prevent access to Copilot Chat for your users, use the following steps:

### Step 1: Unpin Copilot Chat and block web access

To unpin Copilot Chat, see [Pinning options](../implement/pin-copilot-chat-navbar#pinning-options).

Users can still access Copilot Chat from m365.cloud.microsoft/chat even if *Do not pin Copilot Chat in Microsoft 365 apps* is selected. You can manage access to the Copilot app through the Integrated Apps portal in the Microsoft 365 admin center (MAC) as described in Step 2.

### Step 2: Manage Copilot Chat in Copilot app and Outlook

The Copilot app provides Copilot Chat in the Microsoft Copilot app and Outlook across web, desktop, and mobile, and on the web at m365.cloud.microsoft/chat. You manage the app through the Integrated Apps portal in the Microsoft 365 admin center.

To prevent access to the Copilot app for unlicensed users, including US government customers, don't deploy the Copilot app to these users. To prevent the Copilot app from being available in the App store for unlicensed users, select *[Specific users/group in the organization can install](/en-us/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365#controls-for-managing-teams-apps-that-work-on-outlook-and-the-microsoft-365-app)* and assign a group that includes only licensed users. The app is only available to licensed users.

Note

If you block the Copilot app using the Integrated app control, you block the Copilot app tenant-wide across the Microsoft Copilot app, Outlook, and the web, including for users assigned a Microsoft 365 Copilot license.

### Step 3: Only allow Copilot Chat in Teams for licensed users

Only [allow Copilot Chat in Teams](/en-us/microsoftteams/teams-app-permission-policies) for users with a Microsoft 365 Copilot license.

Don't allow access to Copilot Chat and don't pin the Copilot app in app setup policies for unlicensed users. You need to do this even if you selected *Do not pin Microsoft Copilot Chat to the navigation bar* setting in the Copilot page in the Microsoft 365 admin center.

### Step 4: Use the EdgeMicrosoft365CopilotChatIconEnabled policy

Use the *EdgeMicrosoft365CopilotChatIconEnabled* policy to control which sidebar apps, including Copilot Chat, are blocked (except the Search app).

You can find these URLs using edge://sidebar-internals. The sidebar internals JSON file includes a manifest for built-in sidebar apps, including a "target": `{"url": "xyz"}` parameter for each app. You can use these values to configure the policy.

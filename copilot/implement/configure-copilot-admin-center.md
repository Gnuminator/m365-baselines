---
source: https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TE4NAIeWs+bJP9/UXtjOeHYJb98="
last_modified: Fri, 04 Dec 2026 02:58:11 GMT
learn_updated_at: 2026-11-04T18:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/implement/configure-copilot-admin-center
sha256: 4b1ac4b2125e0b5ba5f48fd59ed14a140fdbb193e277fd022c954fd7a43fcd61
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Microsoft Copilot settings in the Microsoft 365 admin center

As an administrator, you can manage many Microsoft Copilot settings from **Copilot** &gt; **Settings** in the [Microsoft 365 admin center](https://admin.microsoft.com). Some settings you configure there, and others link to the admin center or policy service where you make the change.

This article describes settings for user access, data access, Copilot actions, and the Microsoft Copilot app experience. The settings you see depend on your organization's licenses, enabled features, and rollout status. A setting's location or availability might differ from what's described here.

Note

- If you're an end user on a work or school device, your IT admin configures Copilot for your organization. To help you get started, see the [Copilot prompt gallery](https://m365.cloud.microsoft/copilot-prompts).
- If you're an end user on a personal device, you might have Microsoft Copilot as part of your individual Microsoft 365 subscription. See [Microsoft Copilot for individuals](https://www.microsoft.com/microsoft-copilot/for-individuals) and [Get started with the Microsoft Copilot app](https://support.microsoft.com/microsoft-365-copilot/what-is-microsoft-copilot-app).

## Before you begin

**Check permissions for the task.** To manage Copilot settings in the Microsoft 365 admin center, use an appropriate admin role, such as **AI Administrator**. If you have the **Global Reader** role, you can view but not change settings. Controls that open another service require the permissions for that service. For example, creating Cloud Policy settings for Microsoft 365 apps requires the **Office Apps admin** role. Use the least-privileged role that lets you complete the task. For more information, see [About admin roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

**Check licensing and feature availability.** Copilot capabilities and the controls that are available to manage them vary by license and service. For help identifying the experience your organization uses, see [Compare Microsoft 365 Copilot licenses](../plan/copilot-overview#compare-microsoft-365-copilot-licenses).

## Find a Copilot setting

1. Sign in to the [Microsoft 365 admin center](https://admin.microsoft.com).
2. In the left navigation, expand **Copilot**, and then select **Settings**.
3. Browse **User access**, **Data access**, **Copilot actions**, and **Other settings**. Select **View all** or **All settings** when a setting isn't shown in a category.

The following sections distinguish controls you configure in the Microsoft 365 admin center from links to another service. For a setting that opens another service, make the change in that service rather than on the Copilot settings page.

Some settings might or might not appear, depending on your particular tenant, location, license, or Microsoft 365 plan.

## Configure user access

| Setting | What you can manage | Where to make the change |
| --- | --- | --- |
| **Copilot Frontier** | Choose which users or groups can access eligible preview features. | **Copilot** &gt; **Settings** &gt; **View all** &gt; **Copilot Frontier**. See [Get started with the Microsoft Frontier program](/en-us/microsoft-365/admin/manage/get-started-frontier). |
| **Copilot in Bing, Edge, and Windows** | Review access guidance for Copilot Chat in these experiences. | The Copilot settings page provides information; it isn't the configuration location. See [Manage Microsoft Copilot Chat](../manage/manage-copilot-chat) and [Windows and Microsoft Copilot Chat experience](/en-us/windows/client-management/manage-windows-copilot). |
| **Copilot in Edge** | Configure applicable Copilot features in Microsoft Edge. | Follow the link to Microsoft Edge configuration policies, or go to **Settings** &gt; **Microsoft Edge** &gt; **Configuration policies**. See [Get started with Microsoft Edge configuration policies](/en-us/deployedge/microsoft-edge-management-service). |
| **Copilot pay-as-you-go billing** | Set up a billing policy for eligible Copilot Chat usage. | Open **Copilot pay-as-you-go billing**, then use **Billing & usage** &gt; **Pay-as-you-go services**. See [Microsoft Copilot pay-as-you-go overview for IT admins](../plan/pay-as-you-go-overview). |
| **Microsoft Copilot in admin centers** | Manage whether eligible admins can use Copilot in supported admin centers. The Microsoft 365 Admin agent is an assistive, agentic experience that helps IT administrators operate Microsoft 365, Microsoft Copilot, and agents at AI scale. | **Copilot** &gt; **Settings** &gt; **User access** &gt; **Microsoft Copilot in admin centers**. See [Use Microsoft 365 Admin agent](../manage/copilot-ai-admin-agent). |
| **Microsoft Copilot self-service purchases** | Allow trials or purchases, allow trials only, or prevent self-service purchases. | **Copilot** &gt; **Settings** &gt; **User access** &gt; **Microsoft Copilot self-service purchases**. See [Self-service purchase FAQ](/en-us/microsoft-365/commerce/subscriptions/self-service-purchase-faq). |
| **Pin the Microsoft Copilot app to the Windows taskbar** | Make the app easier for users to open from Windows. | Use the taskbar-pinning control in **Copilot** &gt; **Settings** &gt; **User access**. See [Pin Microsoft Copilot app to the Windows taskbar](pin-copilot-taskbar). |
| **Pin Microsoft Copilot Chat** | Control whether Chat is pinned in supported app navigation. | **Copilot** &gt; **Settings** &gt; **User access** &gt; **Pin Copilot Chat**. See [Pin Microsoft Copilot Chat in Microsoft 365 apps](pin-copilot-chat-navbar). |

**Microsoft Security Copilot** is a separate service. If its entry appears in Copilot settings, it opens the [Security Copilot portal](https://securitycopilot.microsoft.com/); you don't configure that service on the Microsoft 365 Copilot settings page. For more information, see [Microsoft Security Copilot overview](/en-us/copilot/security/microsoft-security-copilot).

## Configure data access

| Setting | What you can manage | Where to make the change |
| --- | --- | --- |
| **Agents** | Control access to agents and which agents users can install or use. | **Copilot** &gt; **Settings** &gt; **Data access** &gt; **Agents**. For additional agent management, follow **Manage all agents**. See [Manage agents in the Microsoft 365 admin center](/en-us/microsoft-365/admin/manage/manage-copilot-agents-integrated-apps). |
| **AI providers operating as independent processors** | Manage access to AI models from a third-party that processes data under its own data processing commitments, privacy, compliance, and enterprise terms. | **Copilot** &gt; **Settings** &gt; **Data access** &gt; **AI providers operating as independent processors**. See [Understanding AI functionality and models in Microsoft Online Services](../plan/ai-models-overview#ai-independent-processor). |
| **AI providers operating as Microsoft subprocessors** | Manage access to AI models from a third-party that handles data on Microsoft's behalf and under [Microsoft's Data Protection Addendum (DPA)](https://go.microsoft.com/fwlink/?LinkId=2365802), [Product Terms](https://go.microsoft.com/fwlink/?linkid=2356100), and [enterprise safeguards](../plan/enterprise-data-protection). | **Copilot** &gt; **Settings** &gt; **View all** &gt; **AI providers operating as Microsoft subprocessors**. See [Understanding AI functionality and models in Microsoft Online Services](../plan/ai-models-overview#ai-subprocessor). |
| **Azure DevOps data in Microsoft 365 Copilot** | Choose which users can use the available Azure DevOps integration. | **Copilot** &gt; **Settings** &gt; **All settings** &gt; **Azure DevOps data in Microsoft 365 Copilot**, where available. Review the data-sharing information in the setting before enabling access. See [Set up the remote Azure DevOps MCP Server](/en-us/azure/devops/mcp-server/remote-mcp-server). |
| **Copilot in Power Platform and Dynamics 365** | Manage product-specific Copilot and agent settings. | Follow the shortcut to the [Power Platform admin center](https://admin.powerplatform.microsoft.com/copilot). See [Copilot features in Power Platform](/en-us/power-platform/admin/copilot/copilot-hub). |
| **Data security and compliance** | Configure applicable security, governance, and compliance protections. | Follow the shortcuts to the [Microsoft Purview portal](https://purview.microsoft.com/). See [Microsoft Purview protections for generative AI apps](/en-us/purview/ai-microsoft-purview) and [Secure and governed data foundation for Microsoft Copilot](../plan/secure-govern-copilot-foundational-deployment-guidance). |
| **People Skills in Microsoft Copilot** | Set up and manage People Skills. | Follow the link from **Copilot** &gt; **Settings** &gt; **Data access** &gt; **People Skills in Microsoft Copilot**, or go to **Settings** &gt; **Viva** &gt; **Data management** &gt; **People Skills**. See [Overview of People Skills](../manage/people-skills-overview). |
| **Recommendations for Microsoft Copilot licensing** | Manage licensing recommendations based on eligible Microsoft 365 activity. Use the Microsoft Copilot readiness report to view the recommendations. | **Copilot** &gt; **Settings** &gt; **Data access** &gt; **Recommendations for Microsoft Copilot licensing**. Viewing recommendations also requires permissions to manage user licenses. See [Microsoft Copilot readiness report](/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-readiness). |
| **Web search for Microsoft Copilot and Microsoft Copilot Chat** | Control whether Copilot can use public web content in supported experiences. | Follow the link from Copilot settings to create an **Allow web search in Copilot** cloud policy in the [Microsoft 365 Apps admin center](https://config.office.com/officeSettings/officePolicies). See [Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat](../plan/manage-public-web-access). |

## Configure Copilot actions

| Setting | What you can manage | Where to make the change |
| --- | --- | --- |
| **Copilot image generation** | Allow or prevent supported image-generation experiences. | **Copilot** &gt; **Settings** &gt; **Copilot actions** &gt; **Copilot image generation**. |
| **Screen and camera sharing** | Manage Vision in Microsoft Copilot. | **Copilot** &gt; **Settings** &gt; **Copilot actions** &gt; **Screen and camera sharing**. Turning off this setting doesn't turn off voice. See [How vision in Microsoft Copilot works](https://support.microsoft.com/microsoft-365-copilot/how-vision-microsoft-365-works). |
| **Copilot in Teams meetings** | Manage Copilot behavior for Teams meetings and calls. | Follow the shortcut to the [Teams admin center](https://admin.teams.microsoft.com). See [Microsoft Copilot in Teams meetings and events](/en-us/microsoftteams/copilot-teams-transcription) and [Manage Microsoft Copilot in Teams calls](/en-us/microsoftteams/copilot-teams-calling-transcription). |
| **Advanced package uploads** | Control who in your organization can upload advanced agent and plugin packages in Microsoft Copilot. | For more information, see [Manage advanced package uploads](../manage/configure-copilot-advanced-package-uploads). |

## Configure other settings

- **Copilot custom dictionary:** Go to **Copilot** &gt; **Settings** &gt; **Other settings** &gt; **Copilot custom dictionary** to manage organization-specific vocabulary used in supported Teams experiences. See [Manage custom dictionaries for Microsoft Teams meetings and events](/en-us/microsoftteams/copilot-custom-dictionary).
- **Copilot diagnostics logs:** Go to **Copilot** &gt; **Settings** &gt; **Other settings** &gt; **Copilot diagnostics logs** to submit diagnostic information to Microsoft on behalf of users who can't submit feedback themselves. Submissions can include Copilot prompts and responses, relevant content samples, and log files to help Microsoft investigate issues and improve Copilot experiences. This process temporarily overrides user-level feedback policies. Review the information before submitting it. For more information, see [Manage Microsoft feedback for your organization](/en-us/privacy/microsoft-365/feedback/feedback-manage).

    Note

    For information on how Copilot diagnostic logs and feedback are handled in Microsoft 365 US government environments (GCC, GCC High, and DoD), see [Feedback policies in United States government environments](/en-us/privacy/microsoft-365/feedback/feedback-manage#feedback-policies-in-united-states-government-environments).

## Configure the Microsoft Copilot app experience

Some controls that affect what users see in the Microsoft Copilot app are managed outside **Copilot** &gt; **Settings**. Use the appropriate service or policy for each feature.

| App feature | How to manage it |
| --- | --- |
| **Search** | Configure Microsoft Search under **Settings** &gt; **Search & intelligence** in the Microsoft 365 admin center. You can also manage applicable item-insights settings. See [Set up Microsoft Search](/en-us/microsoftsearch/setup-microsoft-search) and [Item insights in Microsoft 365](/en-us/graph/item-insights-overview). |
| **Chat** | Use **Pin Copilot Chat** to manage supported navigation placement. For other Chat controls, including web search, see [Manage Microsoft Copilot Chat](../manage/manage-copilot-chat). |
| **Agents** | Use the **Agents** controls described under **Data access**. Additional deployment and blocking controls are available under **Settings** &gt; **Integrated apps**. See [Manage agents in the Microsoft 365 admin center](/en-us/microsoft-365/admin/manage/manage-copilot-agents-integrated-apps). |
| **Pages and Notebooks** | Use the applicable Cloud Policy settings to manage whether users can create and view Copilot Pages and Copilot Notebooks. See [Admin policies for Copilot Pages and Copilot Notebooks](/en-us/microsoft-365/loop/cpcn-admin-configuration). |
| **Create** | Built-in Create features aren't configured individually. To make organization brand kits available in Create, set up the applicable Cloud Policy. See [Configure brand kit governance and organizational assets](configure-brand-kit-governance-organizational-assets). |
| **Copilot key** | Use supported Windows policies or the Microsoft Intune settings catalog to manage the keyboard's Copilot key. See [Policies to manage the Copilot key](/en-us/windows/client-management/manage-windows-copilot#policies-to-manage-the-copilot-key). |

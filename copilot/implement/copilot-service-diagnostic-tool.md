---
source: https://learn.microsoft.com/copilot/implement/copilot-service-diagnostic-tool
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2lFgPKxDnqvYmyXqRDU/8/3k0Tw="
last_modified: Fri, 04 Dec 2026 04:19:46 GMT
learn_updated_at: 2026-11-09T21:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/implement/copilot-service-diagnostic-tool
sha256: 2036175daf4ec8fbaa3f2de80bfa999851c410a8badbfc391da708067f90475d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Copilot service plan diagnostic tool and service plans

Microsoft Copilot has different features and capabilities that are available in the service plans associated with a Microsoft Copilot license. If users are missing functionality, it's possible the user is missing a service plan.

In the Microsoft 365 admin center, there's a diagnostic tool that shows the service plans assigned to a user account. The diagnostic tool uses the user's email address or user principal name (UPN) to identify and then list all the Microsoft Copilot service plans assigned.

This article shows you how to access & use the self-help diagnostic tool and lists the service plans that you see in the diagnostic tool. Use this information to troubleshoot missing Copilot functionality by checking if the issue is associated with a missing service plan.

## Prerequisites

To use the feature in this article, you'll need to have an account with **AI administrator** permissions. To learn more, see [Admin roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

## Step 1 - Run the diagnostic tool in the Microsoft 365 admin center

Admins can verify the service plans assigned to a user using the [Run Tests: Copilot Service Plan Diagnostic](https://aka.ms/PillarCopilotServicePlan) in the Microsoft 365 admin center.

The tool identifies and lists all the Microsoft Copilot service plans assigned.

1. Sign into the [Microsoft 365 admin center](https://admin.microsoft.com) as an AI administrator.
2. In the left navigation pane, select **Support** &gt; **Help and support**.
3. In the prompt box, enter `copilot missing`. This step opens the diagnostic tool.

    Or, open the diagnostic tool directly at [Run Tests: Copilot Service Plan Diagnostic](https://aka.ms/PillarCopilotServicePlan).
4. Select **Run diagnostics** &gt; Enter the email address or user principal name (UPN) of the user &gt; **Run tests**.

The output identifies and lists all the Microsoft Copilot service plans assigned to the user.

## Step 2 - Review the Microsoft Copilot service plan names

The following table lists the service plan names you see in the diagnostic tool output.

If one of the following service plans isn't listed in the diagnostic output, then review the [Microsoft Copilot feature availability](/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot#feature-availability). Check if the feature aligns with the missing Copilot functionality you're trying to verify.

| Feature & Service Plan name | Learn more |
| --- | --- |
| Microsoft Copilot Studio **Service plan name**: `Copilot Studio in Copilot for M365` | - [Copilot Studio overview](/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio) - [Get access to Copilot Studio](/en-us/microsoft-copilot-studio/requirements-licensing-subscriptions) |
| Microsoft Graph Connectors **Service plan name**: `Graph Connectors in Microsoft 365 Copilot` | - [Build Microsoft Graph connectors for Microsoft Copilot](/en-us/microsoft-365/copilot/connectors/overview) - [Custom Microsoft Graph connectors for Microsoft Copilot](/en-us/microsoft-365-copilot/extensibility/publish) |
| Intelligent Search **Service plan name**: `Intelligent Search` | [Microsoft Copilot feature availability](/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot#feature-availability) |
| Copilot in SharePoint - Includes SharePoint agents and a [rich text editor](/en-us/power-apps/maker/model-driven-apps/rich-text-editor-control). **Service plan name**: `Microsoft 365 Copilot for SharePoint` | - [Get started with SharePoint agents](https://support.microsoft.com/office/get-started-with-sharepoint-agents-69e2faf9-2c1e-4baa-8305-23e625021bcf) - [Authoring with Copilot in SharePoint: An overview](https://support.microsoft.com/topic/authoring-with-copilot-in-sharepoint-an-overview-a22514c9-7bc5-4c04-a599-455d573a1800) - [Copilot in SharePoint FAQ](https://support.microsoft.com/office/frequently-asked-questions-about-copilot-in-sharepoint-eb1b7668-3d98-4a93-98ef-f0c6dfc694f0) |
| Copilot in Microsoft Teams **Service plan name**: `Microsoft 365 Copilot in Microsoft Teams` | [Overview of AI in Microsoft Teams for IT admins](/en-us/microsoftteams/copilot-ai-agents-overview) |
| Copilot in Microsoft 365 apps **Service plan name**: `Microsoft 365 Copilot in Productivity Apps` | [Copilot features in Microsoft 365 apps](../plan/copilot-overview#copilot-features-in-microsoft-365-apps) |
| Microsoft Copilot Chat - work **Service plan name**: `Microsoft Copilot with Graph-grounded chat` | - [Manage Microsoft Copilot Chat](../manage/manage-copilot-chat)- [Which Copilot is right for me or my organization?](../plan/copilot-overview) |
| Microsoft Copilot Power Platform connectors **Service plan name**: `Power Platform Connectors in Microsoft 365 Copilot` | - [Connectors overview](/en-us/connectors/overview) - [Use Power Platform connectors in Copilot Studio](/en-us/microsoft-copilot-studio/advanced-connectors) |

## Common issues

- The diagnostic tool and the Microsoft 365 admin center can become unsynchronized. For example, the admin center shows a service plan assigned to a user, but the diagnostic tool shows that the service plan isn't assigned.

    This situation typically affects older user accounts with existing subscriptions and then new service plans are added to the subscription.

    To resolve the synchronization issue:

    1. In the [Microsoft 365 admin center](https://admin.microsoft.com), go to the affected user account and uncheck the associated service plans.
    2. Save your changes.
    3. Re-enable the service plan and save the changes.
    4. Rerun the diagnostic tool and verify that the service plan information is successfully synced.
- If the diagnostic output is missing a service plan (listed in Step 2 - Review the Microsoft Copilot service plan names), then review the [Microsoft Copilot feature availability](/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot#feature-availability) list.

    Then:

    - Verify that the Copilot feature is included in your license.
    - Assign the missing service plan to the user account.

---
source: https://learn.microsoft.com/copilot/implement/microsoft-365-ai-disclaimers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "df9Gs1M/egktwENT1Sin/eR4e4Q="
last_modified: Fri, 04 Dec 2026 04:19:38 GMT
learn_updated_at: 2026-11-03T21:58:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/implement/microsoft-365-ai-disclaimers
sha256: 61ce23b75b9db613bf7f039f601924afd5a878b2a10d94ce8d10c4a3f8a952d3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Turn on AI Disclaimers in Microsoft Copilot

As the administrator of a Microsoft 365 organization, you can turn on Microsoft Copilot AI disclaimer messages across supported applications. This helps your organization address regulatory requirements and build user trust by making it clear that AI-generated results may be inaccurate. When you turn on this feature, the disclaimer AI-generated content may be inaccurate is displayed in supported apps. An information icon provides a tooltip explaining the organization's emphasis on accuracy, and admins can add a link to their internal AI policy or use the default Microsoft content.

The AI disclaimer appears in the following apps: Word, Excel, PowerPoint, Outlook, OneNote, and the Microsoft Copilot app. The AI disclaimer won't appear in the following apps: SharePoint, OneDrive, Whiteboard, and Forms. This article provides requirements and step-by-step instructions for turning on the Copilot AI disclaimer in your organization.

## Before you begin

To turn on the Copilot AI disclaimer, you need to be assigned the AI Administrator role. For more information about the types of administrator roles, see [Microsoft Entra built-in roles](/en-us/entra/identity/role-based-access-control/permissions-reference).

Note

Turning on this setting in the Microsoft 365 admin center automatically creates a tenant-level policy named **Copilot AI Disclaimer** in the **Microsoft 365 Apps admin center**. If an existing tenant-level policy group is present, the policy is added to that group; otherwise, a new tenant-level policy group is created.

## Turn on Microsoft Copilot AI disclaimers

1. In the [Microsoft 365 admin center](https://admin.microsoft.com), go to **Copilot** -&gt; **Settings** -&gt; **View all** -&gt; **Copilot AI disclaimer**.
2. On the **Copilot AI disclaimer** page, select **Standard** or **Bold** to select the font for the disclaimer.
3. Optional: Create a page with your organization's internal AI policy and add the URL under **Provide a web address that is available from the tooltip**. Or leave this field blank if you want to keep the default Microsoft Copilot AI disclaimer.
4. Review the disclaimer and select **Save** to apply the setting.

Note

Make sure that your users see the updated disclaimer in the supported apps.

You can use available reporting tools and logs to track user exposure and interactions with the disclaimer for compliance and auditing purposes.

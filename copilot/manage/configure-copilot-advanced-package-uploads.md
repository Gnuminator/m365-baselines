---
source: https://learn.microsoft.com/copilot/manage/configure-copilot-advanced-package-uploads
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "jBl4QyifBzzMWo26DQeCwFgoe00="
last_modified: Tue, 08 Dec 2026 04:59:17 GMT
learn_updated_at: 2026-12-08T03:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/configure-copilot-advanced-package-uploads
sha256: 78c858fbc73aec05c4a737e8699bdadf54fc94dfcc608fa3345dc8b30118a7ed
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage advanced package uploads for Microsoft Copilot

## Overview

You can control who in your organization can upload advanced agent and plugin packages in Microsoft Copilot. An advanced agent is a package that uses either a Declarative Agent with actions or an MCP server. All other packages are considered basic. Basic packages include Declarative Agents with instructions only (no actions). Basic package uploads remain allowed and aren't impacted. This setting only applies to user-uploaded packages by members of your organization and doesn't relate to Microsoft or third-party built agents.

This setting strengthens enterprise governance and manageability by allowing you to limit advanced package uploads to specific users or Microsoft Entra ID groups, while maintaining flexibility if your organization requires broader access. The details page shows the components of the package.

## Prerequisites

To access and manage the Copilot advanced package uploads setting, you need access to the Microsoft 365 admin center and the following administrator role:

- **Edit sharing settings:** AI Admin

For more information, see [About admin roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

## Select who can upload advanced packages

To select who can upload advanced packages:

1. In the [Microsoft 365 admin center](https://admin.microsoft.com), select **Copilot** &gt; **Settings** &gt; **All settings** &gt; **Advanced package uploads**. The **Advanced package uploads** pane is displayed.
2. Select who can upload advanced packages by choosing one of the following options:

    - **All users**: All users can upload advanced agent and plugin packages.
    - **No users**: No users can upload advanced agent and plugin packages.
    - **Specific users or groups**: Only selected users or groups can upload advanced agent and plugin packages.
3. Select **Save**.

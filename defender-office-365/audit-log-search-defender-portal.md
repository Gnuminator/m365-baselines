---
source: https://learn.microsoft.com/defender-office-365/audit-log-search-defender-portal
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "CuSJ7JGjrzzhhwxNFmZBJHWWmMI="
last_modified: Sat, 05 Dec 2026 09:22:58 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-office-365/audit-log-search-defender-portal
sha256: a828cb976d84665a4ee44a77d9f955c03737b2a9058074fa4aa82fff245aa38a
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Audit log search in the Microsoft Defender portal - Microsoft Defender for Office 365

Tip

*Did you know you can try the features in Microsoft Defender for Office 365 Plan 2 for free?* Use the 90-day Defender for Office 365 trial at the [Microsoft Defender portal trials hub](https://security.microsoft.com/trialHorizontalHub?sku=MDO&amp;ref=DocsRef). Learn about who can sign up and trial terms on [Try Microsoft Defender for Office 365](/en-us/defender-office-365/try-microsoft-defender-for-office-365).

## Overview

In all organizations with cloud mailboxes, the unified audit log records supported user and admin operations. Audit records for these events are searchable by security ops, IT admins, insider risk teams, and compliance and legal investigators in the organization. This capability provides visibility into the activities performed across your Microsoft 365 organization.

This article describes how to open and start an audit log search in the Microsoft Defender portal, including the required permissions and links to detailed search instructions. Before you begin, review the prerequisites to verify that you have the necessary permissions.

Tip

Audit log search in Microsoft Defender portal is identical to audit log search in the Microsoft Purview portal at https://purview.microsoft.com/auditlogsearch.

## What do you need to know before you begin?

Review the following prerequisites before you search the audit log.

- You need to be assigned permissions before you can do the procedures in this article. You have the following options:
    - [Exchange Online permissions](/en-us/exchange/permissions-exo/permissions-exo): Membership in the **Organization Management** or **Compliance Management** role groups.
    - [Microsoft Entra permissions](/en-us/entra/identity/role-based-access-control/manage-roles-portal): Membership in the **Global Administrator**^\*^ or **Compliance Administrator** roles gives users the required permissions *and* permissions for other features in Microsoft 365.

        Important

        ^\*^ Microsoft strongly advocates for the principle of least privilege. Assigning accounts only the minimum permissions necessary to perform their tasks helps reduce security risks and strengthens your organization's overall protection. Global Administrator is a highly privileged role that you should limit to emergency scenarios or when you can't use a different role.

## Open audit log search

1. In the Microsoft Defender portal at https://security.microsoft.com, go to **Audit**. Or, to go directly to the **Audit** page, use https://security.microsoft.com/auditlogsearch.
2. On the **Audit** page, create the audit log search. For instructions, see [Audit New Search](/en-us/purview/audit-new-search) or [Use a PowerShell script to search the audit log](/en-us/purview/audit-log-search-script).

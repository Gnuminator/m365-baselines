---
source: https://learn.microsoft.com/defender-office-365/message-trace-defender-portal
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "46Ax4C0x90VSPUsB8kFPvwCABSg="
last_modified: Sat, 05 Dec 2026 09:23:04 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-office-365/message-trace-defender-portal
sha256: 1c107cd2e7c61d8580358176a875209eddf8f15c9fa2d4ab8aa7cddc24dbd016
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Message trace in the Microsoft Defender portal - Microsoft Defender for Office 365

Tip

*Did you know you can try the features in Microsoft Defender for Office 365 Plan 2 for free?* Use the 90-day Defender for Office 365 trial at the [Microsoft Defender portal trials hub](https://security.microsoft.com/trialHorizontalHub?sku=MDO&amp;ref=DocsRef). Learn about who can sign up and trial terms on [Try Microsoft Defender for Office 365](/en-us/defender-office-365/try-microsoft-defender-for-office-365).

In all organizations with cloud mailboxes, message trace follows email messages as they travel through your Microsoft 365 organization. You can determine if a message was received, rejected, deferred, or delivered by the service. Message trace also shows what actions were taken on the message before it reached its final status.

You can use the information from message trace to efficiently answer user questions about what happened to messages, troubleshoot mail flow issues, and validate policy changes.

The **Summary report** in the message trace contains the information that helps you answer user questions and troubleshoot mail flow issues. The **Summary report** can be exported as a file that can be opened in Windows Explorer (also known as File Explorer).

You can use the **View in Explorer** option in the **Message trace search results** page in [Exchange admin center](https://admin.exchange.microsoft.com/). However, to use this option, you must fulfill the following prerequisite:

- You must procure the E5/A5 license to access a feature within the Office 365 Threat Intelligence licensing. The Office 365 Threat Intelligence feature only enables you to use the **View in Explorer** option.

Tip

The **Message trace** page in the Microsoft Defender portal is a really pass through to **Message trace** page in the new Exchange admin center (EAC) at https://admin.exchange.microsoft.com/#/messagetrace.

## What do you need to know before you begin?

- The maximum number of messages that are displayed in the results of a message trace depends on the report type you selected (for example, **Summary**, **Enhanced summary**, or **Extended**). Each report type has different row limits and time ranges. For details, see [Choose report type](/en-us/exchange/monitoring/trace-an-email-message/message-trace-modern-eac#choose-report-type). The [Get-HistoricalSearch](/en-us/powershell/module/exchangepowershell/get-historicalsearch) cmdlet in Exchange Online PowerShell returns all messages in the results.
- You need to be assigned permissions before you can do the procedures in this article. You have the following options:

    - [Exchange Online permissions](/en-us/exchange/permissions-exo/permissions-exo): Membership in the **Organization Management**, **Compliance Management** or **Help Desk** role groups.
    - [Microsoft Entra permissions](/en-us/entra/identity/role-based-access-control/manage-roles-portal): Membership in the **Global Administrator**^\*^ or **Compliance Administrator** roles gives users the required permissions *and* permissions for other features in Microsoft 365.

        Important

        ^\*^ Microsoft strongly advocates for the principle of least privilege. Assigning accounts only the minimum permissions necessary to perform their tasks helps reduce security risks and strengthens your organization's overall protection. Global Administrator is a highly privileged role that you should limit to emergency scenarios or when you can't use a different role.

## Open message trace

In the Microsoft Defender portal at https://security.microsoft.com, go to **Email & collaboration** &gt; **Exchange message trace**.

After you select **Exchange message trace**, the **Message trace** page in the new EAC opens. To go directly to the **Message trace** page in the new EAC, use https://admin.exchange.microsoft.com/#/messagetrace. For more information, see [Message trace in the new Exchange admin center](/en-us/exchange/monitoring/trace-an-email-message/message-trace-modern-eac).

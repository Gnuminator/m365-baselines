---
source: https://learn.microsoft.com/exchange/hybrid-deployment/exchange-hybrid-and-copilot-behaviour
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "IxnVcu5L8shShbavrI5QUnNT2SU="
last_modified: Thu, 10 Dec 2026 01:09:47 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/hybrid-deployment/exchange-hybrid-and-copilot-behaviour
sha256: 847a3b3fa07b2c93eba34c26e5c606923a2e6e4c7b9106adaa0832d054fd43f9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Exchange Hybrid: Microsoft Copilot and on-premises mailboxes

Microsoft Copilot is cloud-based and has no access to on-premises mailboxes. There are hybrid deployment scenarios where a user with a primary mailbox on-premises also has access to Microsoft 365 services and Microsoft Copilot, but in those scenarios, because the primary mailbox is located on-premises and not in the cloud, grounding Copilot with mailbox content, including calendar information, is not supported.

The table that follows details the *Copilot in Outlook* user experience based on Outlook version, license assignment, and location of user mailbox.

| Outlook type | Microsoft 365 license assigned | Microsoft Copilot license assigned | Location of User Mailbox | Copilot Experience in Outlook | Copilot Experience outside Outlook |
| --- | --- | --- | --- | --- | --- |
| Outlook (on-premises version) | N | N | On-premises | Copilot nonexistent | Copilot nonexistent |
| Outlook (on-premises version) | Y | N | On-premises | Copilot nonexistent | Copilot not available |
| Outlook (on-premises version) | Y | Y | On-premises | Copilot nonexistent | Copilot available outside Outlook for cloud content; mailbox grounding not supported |
| Outlook (on-premises version) | Y | N | Cloud | Copilot nonexistent | Copilot not available |
| Outlook (on-premises version) | Y | Y | Cloud | Copilot nonexistent | Copilot available outside Outlook for cloud content; mailbox grounding supported |
| Outlook (Microsoft 365 Apps) | N | N | On-premises | Copilot icon exists but is grayed out and no user experience (UX) can be called | Copilot not available |
| Outlook (Microsoft 365 Apps) | Y | N | On-premises | Copilot icon exists but is dimmed / grayed-out and no UX can be called | Copilot not available |
| Outlook (Microsoft 365 Apps) | Y | Y | On-premises | Copilot icon exists but is dimmed / grayed-out and no UX can be called | Copilot available outside Outlook for cloud content; mailbox grounding not supported |
| Outlook (Microsoft 365 Apps) | Y | N | Cloud | Copilot icon exists and [Copilot Chat](/en-us/copilot/manage#microsoft-365--chat-eligibility) is available in Outlook - see: [Copilot Chat comes to the Microsoft 365 apps](https://techcommunity.microsoft.com/blog/microsoft365copilotblog/copilot-chat-comes-to-the-microsoft-365-apps/4453349) | Copilot Chat available |
| Outlook (Microsoft 365 Apps) | Y | Y | Cloud | Copilot icon exists and Copilot is available in Outlook | Copilot available across all surfaces; mailbox grounding supported |

The text that follows describes Copilot user experience based on Outlook version, license assignment, and location of user mailbox, line-by-line.

1. **Outlook (on-premises version) without Microsoft 365 license or Copilot license assigned, with on-premises mailbox**:
    - **Expected Copilot Behavior in Outlook**: Copilot nonexistent (no icons, user experience (UX), or functions).
    - **Expected Copilot Behavior outside Outlook**: Copilot nonexistent (no icons, UX, or functions).
2. **Outlook (on-premises version) with Microsoft 365 license, but without Copilot license assigned, with on-premises mailbox**:
    - **Expected Copilot Behavior in Outlook**: Copilot nonexistent (no icons, UX, or functions).
    - **Expected Copilot Behavior outside Outlook**: Copilot not available.
3. **Outlook (on-premises version) with both Microsoft 365 and Copilot licenses assigned, with on-premises mailbox**:
    - **Expected Copilot Behavior in Outlook**: Copilot nonexistent (no icons, UX, or functions).
    - **Expected Copilot Behavior outside Outlook**: Copilot available outside Outlook for cloud content; mailbox grounding not supported.
4. **Outlook (on-premises version) with Microsoft 365 license but without Copilot license assigned, Cloud mailbox**:
    - **Expected Copilot Behavior in Outlook**: Copilot nonexistent (no icons, UX, or functions).
    - **Expected Copilot Behavior outside Outlook**: Copilot not available.
5. **Outlook (on-premises version) with both Microsoft 365 and Copilot licenses assigned, Cloud mailbox**:
    - **Expected Copilot Behavior in Outlook**: Copilot nonexistent (no icons, UX, or functions).
    - **Expected Copilot Behavior outside Outlook**: Copilot available outside Outlook for cloud content; mailbox grounding supported.
6. **Outlook (Microsoft 365 Apps) without Microsoft 365 license and without Copilot license assigned, with on-premises mailbox**:
    - **Expected Copilot Behavior in Outlook**: Copilot icon exists but is dimmed / grayed-out and no UX can be called.
    - **Expected Copilot Behavior outside Outlook**: Copilot not available.
7. **Outlook (Microsoft 365 Apps) with Microsoft 365 license but without Copilot license assigned, on-premises mailbox**:
    - **Expected Copilot Behavior in Outlook**: Copilot icon exists but is dimmed/grayed-out and no UX can be called.
    - **Expected Copilot Behavior outside Outlook**: Copilot not available.
8. **Outlook (Microsoft 365 Apps) with both Microsoft 365 and Copilot licenses assigned, on-premises mailbox**:
    - **Expected Copilot behavior in Outlook**: Copilot icon exists but is dimmed / grayed-out and no UX can be called.
    - **Expected Copilot behavior outside Outlook**: Copilot available outside outlook for cloud content; mailbox grounding not supported.
9. **Outlook (Microsoft 365 Apps) with Microsoft 365 license, without Copilot license assigned, Cloud mailbox**:
    - **Expected Copilot behavior in Outlook**: Copilot icon exists and [Copilot Chat](/en-us/copilot/manage#microsoft-365--chat-eligibility) is available in Outlook - see: [Copilot Chat comes to the Microsoft 365 apps](https://techcommunity.microsoft.com/blog/microsoft365copilotblog/copilot-chat-comes-to-the-microsoft-365-apps/4453349).
    - **Expected Copilot behavior outside Outlook**: Copilot Chat available.
10. **Outlook (Microsoft 365 Apps) with both Microsoft 365 and Copilot licenses assigned, Cloud mailbox**:
    - **Expected Copilot behavior in Outlook**: Copilot icon exists and Copilot is available in Outlook.
    - **Expected Copilot behavior outside Outlook**: Copilot available across all surfaces; mailbox grounding supported.

## What's next?

[How does Microsoft Copilot work?](/en-us/microsoft-365/copilot/microsoft-365-copilot-overview)

[Frequently asked questions about Outlook Copilot](https://support.microsoft.com/en-us/office/frequently-asked-questions-about-copilot-in-outlook-07420c70-099e-4552-8522-7d426712917b)

[Troubleshoot a hybrid deployment](troubleshoot-a-hybrid-deployment).

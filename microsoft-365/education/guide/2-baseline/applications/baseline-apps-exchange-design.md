---
source: https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/applications/baseline-apps-exchange-design
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "M+25lD81WZ1oyeqzj4rJUh16sP0="
last_modified: Fri, 11 Dec 2026 12:59:42 GMT
learn_updated_at: 2026-12-10T21:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/education/guide/2-baseline/applications/baseline-apps-exchange-design
sha256: 04ddb17cde8c61b4708f736527af9aef782c110058167b88bd33ef6af8b38319
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 1 - Design a Microsoft Exchange Online deployment in education environments - M365 Education

![](../../images/sections/baselinesm.png)

Microsoft Exchange is a key component of the education offering for the Microsoft ecosystem. Microsoft Exchange Online is a hosted messaging solution that delivers email, calendar, contacts, and tasks from PCs, the web, and mobile devices. It integrates fully with Microsoft Entra ID, enabling administrators to use group policies, as well as other administration tools, to manage Exchange Online features across their environment.

This article is relevant to administrators of Exchange Online and describes requirements and best practices specific to deployment, implementation, and setup in educational environments.

## Roles and responsibilities

- IT Admin
- Identity Admin
- EXO Admin

## Methods to use

Alignment of Exchange Online to best-practice models is best accomplished through Desired State Configuration (DSC). DSC is a declarative PowerShell-driven capability that allows defining how a Microsoft 365 tenant should be configured, automates the deployment of that configuration, monitors, and detects configuration drift. Microsoft365DSC is open-source, GitHub-hosted, led by Microsoft engineers, and maintained by the community. Learn more in the [Microsoft365DSC documentation](https://microsoft365dsc.com). Adding [Azure DevOps](/en-us/azure/architecture/example-scenario/devops/manage-microsoft-365-tenant-configuration-microsoft365dsc-devops) in conjunction with Microsoft365DSC provides a complete Infrastructure as Code solution.

Also, the [Exchange Online PowerShell](/en-us/powershell/exchange/exchange-online-powershell?view=exchange-ps&amp;preserve-view=true) module can be used to enumerate configuration settings. Exchange Online PowerShell V3 (EXO V3) and later use REST API connections for all cmdlets. Microsoft Graph is another API that can manage Exchange Online and is the best alternative to Exchange Web Services (EWS), especially for managing at the object level (mailboxes, contacts, calendars for example). [Learn more about the retirement of EWS.](https://techcommunity.microsoft.com/t5/exchange-team-blog/retirement-of-exchange-web-services-in-exchange-online/ba-p/3924440)

## Exchange Online design decisions

- Microsoft 365 Tenant: Single tenant is recommended.
- Deployment Type: Exchange Online only (hybrid with on-premises Exchange servers isn't recommended).

### Protocols

- The default messaging protocol for the Outlook desktop is MAPI and is recommended.
- IMAP and POP protocols aren't recommended and can be disabled.
- The EWS protocol for programmatic access to mailboxes is being deprecated and replaced by Microsoft Graph.

### Authentication

Basic authentication (ID and password only) in Exchange Online is being [deprecated](/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-basic-authentication-exchange-online) and Modern Authentication will be required.

### Outlook on the Web

- A3 and A5 licensees can disable access via Outlook on the Web. There's no requirement or recommendation to do so; enabling OWA doesn't present any additional security risks.
- A1 licensees can only use Outlook on the Web.

### Journaling

[Journaling](/en-us/exchange/security-and-compliance/journaling/journaling) is the recording of email communications as part of an organization's retention policy. Journaling isn't recommended; retention policies and litigation hold, when necessary, should be used instead.

---
source: https://learn.microsoft.com/microsoftteams/aa-cq-setup-teams-phone-agent-tools-questions-answers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/GBFkVHU+Upz6pKHTCgB32eqsXg="
last_modified: Tue, 08 Dec 2026 20:08:24 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-setup-teams-phone-agent-tools-questions-answers
sha256: ae9c8f21f26c2d0f23ca4ac308b420db882236a013abcf5747ebd5134c42fb8f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Setup - Teams Phone Agent Questions and Answers tools - Microsoft Teams

Important

**Teams Phone Agent is now generally available.**

Submit a brief [Teams Phone & Voice AI Interest](https://go.microsoft.com/fwlink/?LinkId=2375305) intake form to indicate your interest in exploring Teams Phone Agent & Voice AI capabilities for your business.

**We want your feedback**

Help us improve Teams Phone Agent. [Share your feedback](https://go.microsoft.com/fwlink/?LinkId=2375134) on our planning and setup documentation, the Teams admin center experience, Teams Phone Agent features, or tell us about features and improvements you'd like to see.

This article is for IT pros and Teams administrators who want to create **Questions and Answers** tools for use with Teams Phone Agent.

## Planning and licensing review

### Planning

- [Questions and Answers tools for Teams Phone Agent](aa-cq-plan-teams-phone-agent-tools-questions-answers)

### Licensing

- [Auto Attendant and Call Queue](aa-cq-reference-prerequisites-licensing#base-licensing)
- [Teams Phone Agent](aa-cq-reference-prerequisites-licensing#teams-phone-agent)

## Known issues

None.

## What's new in Teams Phone Agent (last six months)

- November 16, 2026
    - Dial by name enhanced search context for [multiple users with the same name](aa-cq-setup-teams-phone-agent#multiple-users-with-the-same-name)
- October 21, 2026
    - [Spam detection](aa-cq-setup-teams-phone-agent-template-spam-detection) can be configured in Teams admin center.
- October 19, 2026
    - [Copilot Credit Estimator](https://nptnlopcost-ppe-h8b6dtchacfcgqhk.b02.azurefd.net/#/estimator) now supports Teams Phone Agent.
- October 14, 2026
    - Teams Phone Agent now supports 42 voices, including 33 new ones.
- September 30, 2026
    - Teams Phone Agent is now generally available to all customers.
    - [Appointment integration with Microsoft Bookings](aa-cq-setup-teams-phone-agent-tools-appointments) can be configured in Teams admin center.
    - [Automatic Recording for Teams Phone Agent](aa-cq-setup-teams-phone-agent-template-recording-automatic) can be configured in Teams admin center.
    - [Maximum call length with configurable disconnect message](aa-cq-setup-teams-phone-agent#whats-new-configurable-call-length) can be configured in Teams admin center.
    - Question and Answers URLs are refreshed daily.
- September 29, 2026
    - [Historical reporting](aa-cq-report-historical) for Teams Phone Agent updated.
- September 1, 2026
    - Appointment integration with Microsoft Bookings can be configured via PowerShell.
- August 31, 2026
    - [AI disclaimer](aa-cq-setup-teams-phone-agent#ai-disclaimer-customization) can be configured in Teams admin center.
    - [Maximum call length](aa-cq-setup-teams-phone-agent#whats-new-configurable-call-length) can be configured in Teams admin center.
- August 17, 2026
    - Automatic Recording for Teams Phone Agent can be configured via PowerShell.
- August 12, 2026
    - Spam detection can be configured via PowerShell.
    - AI disclaimer customization can be configured via PowerShell.
    - Maximum call length can be configured in PowerShell.
- July 20, 2026
    - [Historical reporting](aa-cq-report-historical) for Teams Phone Agent is now available.
- June 15, 2026
    - Entered Frontier Public Preview

## Steps to create a Questions and Answers tool for Teams Phone Agent

To create a **Questions and Answers** tool in the [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851):

1. Expand **Voice**.
2. Select **Templates and resources**.
3. Select **Tools**.
4. Select **Add**.

    [![Screenshot showing Tools being selected on the Templates and resources page.](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-01.png)](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-01.png#lightbox)
5. Enter a **Name** and **Description** for the tool.
6. Select **Questions and Answers** as the tool type.

    [![Screenshot showing the Questions and Answers tool type when creating a new tool.](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-03.png)](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-03.png#lightbox)
7. Select **Knowledge - Document** or **Knowledge - URL**.

    [![Screenshot showing the Questions and Answers tool with the option to select a document or URL.](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-04.png)](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-04.png#lightbox)

    For **Knowledge - Document**:

    [![Screenshot showing the Questions and Answers tool when selecting a document.](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-04-document.png)](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-04-document.png#lightbox)

    Teams Phone Agent Questions and Answers tool articles support the following file types:

    - DOC, DOCX (Microsoft Word)
    - JSON, HTML, XML
    - PDF
    - PPTX (Microsoft PowerPoint)
    - TXT, CSV
    - XLS, XLSX (Microsoft Excel)
    - ZIP (of any of the supported file types)

    Each Questions and Answers tool may contain a maximum of ten files, totaling no more than 5 MB in size.

    The overall size of the ZIP file is still restricted to 5 MB in size; the expanded file sizes can be larger.

    Tip

    Remember to update your Questions and Answers tools as documents are updated so that Teams Phone Agent can continue to provide the most up-to-date information to callers.

    For **Knowledge - URL**:

    [![Screenshot showing the Questions and Answers tool when selecting a URL.](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-04-url.png)](media/aa-cq/aa-cq-setup-teams-phone-agent-tools-questions-answers-04-url.png#lightbox)

    Teams Phone Agent Questions and Answers tool articles support **public facing** web pages (URLs):

    - Teams Phone Agent does not crawl the website. Only the specific page referenced by the URL is used. Links on the page are not followed.
    - Highly interactive pages requiring user input are not suitable.
    - Pages requiring authentication are not supported.
    - Intranet pages that are only accessible within an organization are not supported. All pages must be public facing.

    URLs will be rescanned/refreshed once per day.
8. Select **Save** to save your changes.

## Related Teams Phone Agent setup and configuration articles

- [Appointment](aa-cq-setup-teams-phone-agent-tools-appointments)
- [Agents and Queues](aa-cq-setup-teams-phone-agent-agents-queues)
- [Third-party voice agents](aa-cq-setup-third-party-voice-agents)
- [Holidays](aa-cq-setup-holidays)
- [Teams Phone Agents](aa-cq-setup-teams-phone-agent)

## PowerShell

For instructions on creating a Questions and Answers tool using PowerShell, see [Set up Teams Phone Agent with PowerShell](aa-cq-setup-teams-phone-agent-cmdlets).

---
source: https://learn.microsoft.com/microsoft-365/admin/adoption/adoption-score
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "T4xKy6zOAGoAVlNTqlWdI4D/D0s="
last_modified: Tue, 15 Dec 2026 17:42:07 GMT
learn_updated_at: 2026-12-15T17:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/admin/adoption/adoption-score?view=o365-worldwide
sha256: 76658440348fb07ba22a9b7874ad67875b8e7bf084f2b340375b61bcba944e64
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Adoption Score Report Overview - Microsoft 365 admin

Note

Technology experiences retirement (January 2026) Starting January 22, 2026, the Microsoft 365 admin center retires the **Technology experiences** score and its three categories: **Network connectivity**, **Microsoft 365 Apps health**, and **Endpoint analytics** from the **Adoption Score** report. This change rolls out and completes in February 2026.

After this change, the overall **Adoption Score** equals the People experiences score. The **People experiences** score measures end user progress toward embedding Microsoft 365 and Copilot into day-to-day productivity workflows.

As part of this change, the maximum possible Adoption Score changes from 900 to 600. Admins and report readers who regularly use the **Adoption Score** see a change to the total score value when the update reaches their tenant. This change doesn't impact end users.

The **Adoption Score** supports the journey to digital transformation with insights into how your organization uses Microsoft 365. You can compare your organization's score to baselines from organizations similar in size to yours.

The **Adoption Score** provides:

- **Metrics** to help you see where you are on your digital transformation journey.
- **Insights** about the data to help you identify opportunities to improve productivity and satisfaction in your organization.
- **Recommended actions** you can take to help your organization use Microsoft 365 products efficiently.
- **Categories:** Quantifies how the organization works using Microsoft 365 categories like content collaboration, mobility, communication, meetings, teamwork, and AI adoption.

    For each of the mentioned categories, the score looks at public research to identify some best practices and associated benefits in the form of organizational effectiveness. For example, Forrester research shows that when people collaborate and share content in the cloud (instead of emailing attachments), they can save up to 100 minutes a week. Furthermore, the score quantifies the use of these best practices in your organization to help you see where you are on your digital transformation journey.

    To understand more about options to configure for your organization, see [privacy controls for Adoption Score](privacy).

Note

All insights are calculated using data at the organizational level, not the individual level.

## Adoption Score prerequisites

You must have a Microsoft 365 for business or Office 365 for enterprise subscription.

Note

You don't need a license to Viva Insights to use the Adoption Score features.

The **Adoption Score** report is only available in the Microsoft 365 admin center. You can access the report only if you have one of the following roles:

- Global Administrator
- Exchange Administrator
- SharePoint Administrator
- Skype for Business Administrator
- Teams Service Administrator
- Teams Communications Administrator
- Global Reader
- Reports Reader
- AI Report Reader
- Usage Summary Reports Reader
- User Experience Success Manager
- Organizational Messages Writer Role

Caution

Global Administrators have almost unlimited access to your organization's settings and most of its data. To help keep your organization secure, we recommend that you limit the number of Global Administrators as much as possible.

The role-based access control model for Adoption Score helps organizations further digital transformation efforts with Microsoft 365 by providing the flexibility to assign roles to IT professionals within an organization.

Microsoft is committed to protecting individual privacy. [Privacy controls for Adoption Score](privacy) explains the controls we provide you, as your organization's IT administrator, to ensure that the information is actionable while not compromising the trust you place in Microsoft.

You can access the experience from the Microsoft 365 admin center under **Reports** &gt; **Adoption Score**.

Note

This feature isn't available in GCC High, GCC, and DOD tenants.

## How the score is calculated

Your Adoption Score is based on the combined scores of five categories (six categories if you enabled Copilot licenses). Each category is weighted equally, with a total of 100 points. The highest possible Adoption Score is 600.

### Score categories

- Communication (100 points)
- Meetings (100 points)
- Content collaboration (100 points)
- Teamwork (100 points)
- Mobility (100 points)
- AI Adoption (100 points) if Microsoft Copilot licenses are enabled
- **Total possible = 600 points**

In each score category, the key indicators show how your organization is using Microsoft 365 in its journey towards digital transformation. You can see 28-day and 180-day views of the key activities. The report also includes extra metrics that aren't used in score calculation but help you identify underlying usage statistics and configurations that you can address.

The **Adoption Score** includes data from Exchange, SharePoint, OneDrive, Teams, Word, Excel, PowerPoint, OneNote, Outlook, Viva Engage, and Skype.

Your organization's score is updated daily and reflects user actions completed in the last 28 days (including the current day).

## Understand your organization's Adoption Score

The Adoption Score home page shows your organization's total score and score history. It also shows the primary insight for each category.

[![Screenshot of the Adoption Score page in Microsoft 365 admin center Reports.](../../media/prodscore-landing.png)](../../media/prodscore-landing.png#lightbox)

Note

Adoption Score sub-scores are computed on different schedules. Your score might update over the first few days as all sub-scores become available. This behavior is expected. All sub-scores typically arrive within three days, but occasional delays of four to five days might occur. If a sub-score is delayed beyond seven days, you receive a notification in the **Service Health Dashboard** in the Microsoft 365 admin center.

**Your organization's score** appears as a percentage value and in points. You can see your points in the numerator and the maximum possible points in the denominator.

**Peer benchmarks** show you how your organization's score compares with organizations like yours. The peer benchmark is calculated as the average of measures within a set of similar organizations. The set of organizations is composed of organizations in your region with a similar number of licensed users, types of licenses, industry, and tenure with Microsoft 365.

**Understanding your benchmark position:**

- **At or over the benchmark:** Your organization is performing well relative to peer organizations. Being at the benchmark indicates healthy adoption; exceeding it shows strong digital transformation progress.
- **Under the benchmark:** This status indicates an opportunity to improve adoption. Review recommended actions in each category to understand where your organization might gain productivity improvements.
- **Aiming for 100/100 in each category:** While 100 points in every category represents strong execution, the peer benchmark provides a realistic baseline for similar organizations. Many mature organizations operate effectively at 80–90 points per category. Focus on areas that align with your organization's business goals rather than pursuing maximum scores across all categories equally.
- **Being over the benchmark is beneficial:** There's no threshold where exceeding peer performance is negative. Higher adoption typically correlates with improved productivity and employee satisfaction.

Note

Microsoft uses internal data to determine the industry that an organization maps to. Tenants under a parent organization map to the same industry as the parent organization. Organizations can't view or modify industry mappings.

## Category details pages

Each category details page shows the primary insight and supporting metrics. It also shows related research and actions you can take to drive change in your organization. Research supports the importance and rationale behind the primary insights for each category. For example, Forrester research shows that when people collaborate and share content in the cloud (instead of emailing attachments), they can save time each week.

The details pages are:

- [Content collaboration](content-collaboration)
- [Communication](communication)
- [Meetings](meetings)
- [Mobility](mobility)
- [Teamwork](teamwork)
- [AI adoption](ai-adoption-score)

## Group level aggregates

The group-level filters help admins and adoption strategists understand how different groups, based on data from Microsoft Entra ID, are performing. Use the filters to provide higher granularity of insights and actions.

[Learn more about Group Level Aggregates](group-level-aggregates).

## Adoption Score organizational messages

Organizational Messages is a new feature added to Adoption Score that increases the actionability of admins to reach employees and drive adoption awareness. For example, to improve the content collaboration score, admins can notify users to use cloud attachments in Outlook instead of file attachments. Currently, admins can send messages to drive the adoption scenarios for OneDrive SharePoint, Teams Chat, using @mention in Outlook, and cloud attachments in Outlook.

[Learn more about Adoption Score Organizational Messages](organizational-messages).

## Provide feedback on Adoption Score

Share your thoughts about Adoption Score and your ideas about how to improve it. You can provide feedback in the following ways:

- Use the **Feedback** button within the Adoption Score product pages in the Microsoft 365 admin center.
- Email the Adoption Score team at **adoptscorefeedback@microsoft.com** (note: allow up to 2–3 business days for response).
- If you experience issues contacting the team, verify your email address and spam filters, or use the in-product feedback option as an alternative.

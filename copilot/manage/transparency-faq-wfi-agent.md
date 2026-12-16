---
source: https://learn.microsoft.com/copilot/manage/transparency-faq-wfi-agent
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "s+5vjGETvrfOQk/HoQ+QnQH1cFk="
last_modified: Fri, 04 Dec 2026 04:22:19 GMT
learn_updated_at: 2026-11-18T21:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/transparency-faq-wfi-agent
sha256: 0570e7707bd4eabe82d0e8229d12bdd22288153f7ebcd9d15587774224ea63eb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Workforce Insights Agent Transparency FAQ

## What is the Workforce Insights Agent (Frontier)?

The Workforce Insights Agent is an AI agent in Microsoft 365 Copilot. Admins use it to manage org data, context, guidance, and access. These settings shape answers in supported Copilot experiences. The agent answers questions about organizational structure, staffing, and skills. It uses the data and access rules you set up.

Before you deploy, make sure each user has a Microsoft 365 Copilot license and access to the agent and have your tenant enrolled in Microsoft Frontier program. The agent works in Copilot in Teams and in the Microsoft 365 Copilot web app. People Skills data needs an extra license.

## What data does the agent use?

The agent uses AI to answer questions about organizational data in Microsoft 365. Data sources include:

- Public profile attributes from Microsoft Entra, like name, job title, level, location, hire date, job type, and team
- Reserved and custom organizational attributes from Microsoft 365 Profile, ingested through Microsoft 365 Organizational Data Service and/or Graph connector. They can be public or private, based on your admin’s settings.
- People Skills data, including skills found in Microsoft 365 activity and skills people confirmed in their profiles (needs an extra license)

Your admin sets access for each attribute. Attributes can be Public (all users in scope can see them), Selected Internal (certain groups can see them), Staging (certain groups can see them) or Manager Only (only managers in scope can see them). Leaders can also share their access with people they choose.

## What are the agent's limits?

**AI answers might be wrong.**

AI can give answers that sound right but don't match your data. This is true for the agent too. Microsoft keeps working to improve accuracy. For example, AI-drafted field descriptions help the agent read your data. Check every AI answer before you use it for key decisions.

**Good answers need good data.**

The agent can only answer from the data admins import and set up. Answers might be wrong or missing if organizational data is incomplete or old, or if custom attributes lack clear descriptions. Keep data current and make sure each attribute's name and description is right.

**The agent won't answer questions about protected traits.**

The agent is built to decline questions that link traits like race, religion, sexual orientation, or body type to job performance. It also declines requests for harmful claims about groups. If it doesn't, report it through in-product feedback.

**The agent stays within its purpose.**

Users might try to push the agent past its limits. For example, they might ask it to act as someone else or ignore its rules. The agent is built to resist this. It answers from organizational data only. It can't browse the web, run code, or act outside its purpose.

**Doesn't work with Information Barriers.**

The agent isn't supported in tenants that use Information Barriers.

**Skills data needs an extra license.**

People Skills data needs a license beyond Microsoft 365 Copilot.

**Language support.**

The agent works best in English. It's also tested in Spanish, French, German, Chinese (Simplified), and Japanese. Other languages might be less accurate or not work. We're adding more.

**Not a replacement for human judgment.**

The agent supports human judgment but doesn't replace it. Use its insights along with talks with employees and managers and other context.

## Best practices

- **Check AI answers before you act:** Treat each answer as a starting point, not a final word. AI can be wrong or miss things.
- **Keep data clean:** The agent is only as good as your organizational data. Keep field descriptions clear and data current.
- **Set each field to Public, Selected Internal, Staging, or Manager Only:** This keeps sensitive data away from people who shouldn't see it.
- **Respect privacy:** Use the agent for company-level planning. Don't use it to watch or judge single employees.
- **Send feedback:** If an answer is wrong, odd, or harmful, report it with in-product feedback.

## What's new at the agent (November 2026)?

The agent has these new features in the latest update in November 2026:

- **Agent instruction structure:** The agent's main instructions are now a skill inside the agent. This shouldn't change how it works.
- **Guided administration:** Two admin skills let admins create, view, draft, edit, review, and delete key settings in the agent, including AI disclaimers, org context, org-specific prompts, and field descriptions. The agent shows the exact change first, checks the admin's rights, and saves only after the admin approves. Access rules block changes that aren't allowed. You can still do these tasks in the admin tools.
- **AI-drafted field descriptions:** Admins get AI drafts of descriptions for custom HR fields. Admins must review and approve them before users see them. They help the agent read data more accurately.
- **Org-specific prompts:** You can add up to six custom prompts for your users. They point users to the questions that matter most.

## How was the agent tested?

Microsoft tested the agent with manual and automated tests. Tests covered harmful content, attempts to break its rules, answer accuracy, and language support. Microsoft also uses feedback to keep checking the agent.

## What if an answer is wrong?

Ask users to send in-product feedback via thumbs down when an answer is wrong, odd, or harmful. This includes answers the agent should have declined. Feedback helps Microsoft improve the agent.

## Can I use this data in Copilot and Cowork?

When the Workforce Intelligence (Frontier) plugin is made available in Copilot Cowork by your tenant admin, users see the same data as in the agent. The same access rules, privacy protections, and policies apply. Users can use workforce data in longer, multistep tasks with the same protections.

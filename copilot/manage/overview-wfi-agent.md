---
source: https://learn.microsoft.com/copilot/manage/overview-wfi-agent
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Il38/3CvJvMJzZ0qHtEfBV28y9A="
last_modified: Fri, 04 Dec 2026 04:22:14 GMT
learn_updated_at: 2026-11-18T21:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/overview-wfi-agent
sha256: 049680d43a831a5ae3e2a0bddf3dafd87d374ea0070941ccf6ea610f76c1381a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Workforce Insights Agent overview

## What is the Workforce Insights Agent?

The Workforce Insights Agent (Frontier) helps Copilot understand your organization, not just access its data. Administrators can define business-specific terms, organizational structures, and data definitions, such as who counts toward headcount, how teams are organized, or what internal job classifications mean.

Administrators can also test and validate AI responses to help ensure Copilot accurately interprets organizational data and delivers relevant insights. The agent allows administrators to review existing configurations, draft updates, and preview changes before applying them. Access is role-based, and every change requires administrator confirmation.

## Data and configuration used by Workforce Insights Agent (Frontier)

Admins choose which org data Microsoft 365 and Copilot apps can use. Workforce Insights Agent (Frontier) gets its data from Microsoft 365 Profile. Data you upload through Microsoft Entra or Microsoft 365 Organizational Data Service goes to Microsoft 365 Profile. Then, apps like Copilot and the agent can use it. Admins can also set up attribute descriptions, access policies, org context, org-specific prompts, and a custom AI disclaimer. These settings help the agent read and protect the data. When People Skills is [set up and licensed](/en-us/microsoft-365/copilot/people-skills-setup), the agent can also use skills data.

## How administrators govern data access

Admins use two sets of controls. Admin manages which users can find and use the agent. Admin also manages data access policies about which attributes can be seen by which employee groups in supported Microsoft 365 apps.

Users see only the data they’re allowed to see. The agent applies these rules in the responses. For example, a manager will see public and manager-only data about their team, and an individual contributor will see only public data unless expanded data scope was provided.

## How users interact with Workforce Insights Agent (Frontier)

After admins set up and deploy the agent, users can ask questions about their organization in natural language. Based on their access, users can explore their organizations' structure and workforce data with provided organization context. They can also find skills and people by level, location, title, and other fields if People Skills is enabled in the tenant.

What users see depends on the fields the agent supports. It also depends on their access, license, and admin settings. Other Microsoft 365 and Copilot apps can use the same data rules, but they might support different fields and tasks.

## Data flow

Customers should upload organizational data to Microsoft 365 Organizational Data Service through Microsoft 365 Profile endpoint. The agent then reads the data from Microsoft 365 Profile. To learn more about this path's architecture and data flow in [Introduction to Microsoft 365 Organizational Data Service](/en-us/microsoft-365-apps/org-data-service/organizational-data#architecture-and-data-flow).

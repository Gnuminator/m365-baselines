---
source: https://learn.microsoft.com/microsoftteams/teams-contact-center
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NniPOFrMjsIJJiiDzwCVSE/LvQk="
last_modified: Fri, 04 Dec 2026 03:12:39 GMT
learn_updated_at: 2026-07-29T15:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-contact-center
sha256: 087442c6094ced9e3900bf90e65e3323d5e07d027f920db689f5c8f24b2ce7ff
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Teams Contact Center - Microsoft Teams

This article provides an overview of how contact center solutions can be integrated with Microsoft Teams and the solution providers participating in the Microsoft Teams contact center certification program.

## What is contact center integration for Microsoft Teams?

Microsoft Teams supports customer interaction work streams by acting as the hub for customer connections across its modes of communication including chat, video meetings, and calling. For some organizations, Microsoft Teams’ [cloud calling capabilities](cloud-voice-landing-page), including [auto attendant](aa-cq-plan-overview) and [call queues](aa-cq-plan-overview), meet their needs.

For organizations that want solutions with business tools and workflows to drive the customer journey, integrating a contact center with Teams Phone is supported.

Contact Center as a Service (CCaaS) solution providers support integrations through a variety of certified programs.

## Integration models for solution providers

As a contact center solution provider, there are three integration models to choose from to integrate your connected contact center solution into Teams:

- If you want to use an SDK that enables solution providers to imbed native Teams experiences in their App, see the [Unify integration model](?tabs=unify#steps).
- If you want to use Azure bots and the Microsoft Graph Communication APIs to enable solution providers to create Teams apps, see the [Extend integration model](?tabs=extend#steps).
- If you want to use certified SBCs and Direct Routing to connect a contact center solution to Teams, see the [Connect integration model](?tabs=connect#steps).

# [Unify integration model](#tab/unify)
The Unify integration model enables solution providers to develop native Azure Communication Service-based CCaaS applications using Teams calling infrastructure.

This approach creates intelligent CCaaS solutions that enhance interactions between customers and contact center agents.

The Unify integration model extends Teams Phone system capabilities into CCaaS with the following resources:

- Azure Communication Services -- call automation
- Azure Communication Services -- calling software development kit
- OpenAI
- Other Microsoft tools

# [Extend integration model](#tab/extend)
The Extend integration model integrates with the Teams client using the [Teams client platform](/en-us/microsoftteams/platform/overview), [Teams Graph APIs](/en-us/graph/api/resources/teams-api-overview) and [Cloud Communications API in Microsoft Graph](/en-us/graph/api/resources/communications-api-overview). The Extend integration model also uses the Teams Phone system for all contact center calls and call control experiences, and the contact center solution provider acts as a telephony carrier alongside Microsoft 365.

Agents can use Teams for internal and external communication. They also benefit from dynamic, contextual notes correlating data from multiple systems before starting an engagement, avoiding costly context switching.

Organizations can design workflows and advanced routing configurations down to the individual and measure the quality of their system and interactions.

**Feature highlights:**

While these features aren't a comprehensive list of feature capabilities for this model of integration, the focus areas include:

- Teams Graph APIs and Cloud Communication APIs for integration with Teams
- Teams-based app for agent experiences
- Teams as the primary calling endpoint for the agents
- Teams client calling for all the call controls
- Agent experience app for both Teams web and mobile client
- Analytics, workflow management, role-based experiences for agents in the CCaaS app in Teams
- Chat and collaboration experiences integrated with Teams clients
- Preserve performance and quality of Teams client experiences in all apps

# [Connect integration model](#tab/connect)
The Connect integration model uses Microsoft certified SBCs and Direct Routing to connect contact center solutions to Teams Phone system infrastructure, enabling enhanced routing, configuration, and system insights.

Agents can set up automated virtual assistants and skill-based routing queues to gather information and connect customers with subject matter experts.

**Feature highlights:**

While these features aren't a comprehensive list of feature capabilities for this model of integration, the focus areas include:

- Office 365 authN for agents to connect to their Microsoft tenant from their integrated CCaaS client
- Availability reports of agents with Teams
- Transfers and group call support with Teams
- Teams Graph APIs and Cloud Communication APIs for integration with Teams
- Multitenant SIP trunking to support several customers on solution provider's SBC.
- Solution providers to use [Microsoft certified session border controller (SBC)](direct-routing-border-controllers)

Note

The agent used contact solution doesn't need a phone system license. The Teams user does need a phone system license and a phone number to agent's call transfer.

---

## Contact center for Microsoft Teams certification program

The contact center for Microsoft Teams certification program verifies that each participating provider’s solution provides the quality, compatibility, and reliability they expect from Microsoft solutions.

If you're an organization looking for a certified contact center solution to use with Teams, see [Certified Microsoft Teams solutions for contact centers](https://microsoftpartners.microsoft.com/abs/contact-center-solutions/).

For a list of providers in the process of certification, see Certified Contact Center solutions.

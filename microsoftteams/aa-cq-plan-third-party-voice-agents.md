---
source: https://learn.microsoft.com/microsoftteams/aa-cq-plan-third-party-voice-agents
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Z2nmpvkLoMiw5Z9y2QLJ2P4OGFk="
last_modified: Fri, 04 Dec 2026 02:41:02 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-plan-third-party-voice-agents
sha256: a66cc260c61505f58d6c4134e58f031349cd843d647dfbc77ac27c5774aca442
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Planning - Third-party voice agents - Microsoft Teams

This article is for IT pros and Teams administrators who want to learn about third-party voice agent integration with Teams.

## Third-party voice agents

The [Teams Phone Unify Integration model (Teams Phone extensibility)](/en-us/azure/communication-services/concepts/interop/tpe/teams-phone-extensibility-overview) integration model for third-party voice agents enables organizations to extend Teams Phone with third-party conversational voice agents, whether built in-house or delivered by a partner.

With this integration, these third-party voice agents can answer calls, provide information, authenticate callers, capture intent, and more. Those voice agents can also seamlessly route the call to the right Teams Phone destination, such as voice applications or individual users, handing off the full caller context to whoever picks up next.

Through the Context Pane in the Teams call client, end-to-end context is preserved as the call routes to different destinations. Structured call metadata, including caller identity, intent, call topic, conversation summary, and sentiment, flows automatically between an auto attendant, third-party voice agent, and the receiving call queue representatives (agents) or Teams user, so context is never lost on a handoff and the next person in the chain answers callers fully informed.

There are multiple places where this voice agent integration can be used:

1. Teams Phone Agent or auto attendant routing.
2. Call queue via exception handling routing.
3. Directly to a third-party voice agent.

Through [Tags](aa-cq-plan-templates-resources#tags), third-party voice agents can redirect a live call to any Teams Phone destination (Teams Phone Agent, auto attendant, call queue, or user) the moment the caller asks for it, with no manual transfer required.

## Licensing requirements

- [Auto Attendant and Call Queue](aa-cq-reference-prerequisites-licensing#base-licensing)

Third-party voice agent partners have their own licensing requirements.

## Third-party voice agent partners

Microsoft partners with a growing ecosystem of third-party voice agent providers that deliver solutions based on this extensibility model. This approach lets organizations bring their existing third-party voice agent solutions into Teams Phone without building solutions from scratch.

See [Teams Unify Integration Model for Voice Agent](teams-voice-agents) for more information.

---
source: https://learn.microsoft.com/windows-365/agents/agent-authentication-model
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "80P26ktmarIS+2p+wCTjm6X8AGI="
last_modified: Fri, 04 Dec 2026 09:32:04 GMT
learn_updated_at: 2026-06-03T18:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/agents/agent-authentication-model
sha256: 74cb278427ed6b015a70d69737a38d5d32272a5e01c80fd4822ce0f75e6f93dc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Agent authentication model for Windows 365 for Agents

Windows 365 for Agents uses an authentication model that is tightly integrated with the [agent session lifecycle](agent-session-lifecycle) and Cloud PC architecture.

## Authentication in the session lifecycle

Agent authentication isn't a one-time event. It's woven into every session. When an agent task begins, a Cloud PC is acquired from the pool and an authenticated session is established: a secure channel opens, Microsoft Entra issues and validates tokens, and access is evaluated against identity, device, and policy signals. Authentication is bound to the device, so only authorized agents can connect to the assigned Cloud PC. After the agent connects, all actions execute under the authenticated agent identity with enterprise single sign-on (SSO) to applications and data. This setup lets agents interact with enterprise resources just like a human user, but under a governed identity. When the task completes, the session ends and the Cloud PC is reset.

## Token-based session security

Agent session tokens are cryptographically bound to the device, and session tokens can't be replayed across devices. This approach replaces interactive authentication with strong service-to-service trust, secure token exchange, and policy-based access enforcement.

## Continuous verification

Zero Trust applies throughout the session. Every request is validated by using identity and context signals, risk and device signals are evaluated continuously, and access can be revoked dynamically as conditions change.

## Isolation and reset by design

Identity is reinforced by the ephemeral nature of agent sessions. Each session runs in a dedicated environment. Identity and tokens are scoped to that device, and the Cloud PC is reset before reuse. No credentials persist, and no trust carries across workloads. This "clean boundary" model ensures that every session starts from a known, secure baseline, which minimizes risk from previous activity.

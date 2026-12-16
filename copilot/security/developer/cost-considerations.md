---
source: https://learn.microsoft.com/copilot/security/developer/cost-considerations
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "c6L3K0vygRyCt+jM0EyBFKQ2yfA="
last_modified: Sat, 05 Dec 2026 12:00:49 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/developer/cost-considerations
sha256: 0cc962f32fbc5ca97c4c0b448e268e69cbc3747ae4f60802e283c99526936b88
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Security Copilot cost considerations

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

Before you start building security agents, it's important to understand the associated licensing and consumption costs. This article outlines the cost considerations for Microsoft Security Copilot.

## Security compute units

Security compute units (SCUs) are the required units of resources that are needed for dependable and consistent performance of Microsoft Security Copilot.

The following are the minimum requirements to help you get started to create an agent:

- Security Copilot access that includes needing SCUs. For more information, see [Get started with Security Copilot](../get-started-security-copilot).
- Azure subscription to purchase security compute units.

## Guidance on SCU consumption

This section outlines when SCUs are consumed based on how agents are created, tested, or published.

| Action | SCUs Consumed | Description |
| --- | --- | --- |
| **Creating an agent using natural language (NL2Agent) via Agent builder form** | No | Does not spin SCUs |
| **NL2Agent via MCP** | No | Does not spin SCUs |
| **Agent builder form** | No | Does not spin SCUs |
| **Agent created elsewhere without Security Copilot tools** | No | External agent creation does not trigger SCU consumption |
| **Test agents** | Yes | Always spins SCUs |
| **Publish agents** | No | Does not spin SCUs |

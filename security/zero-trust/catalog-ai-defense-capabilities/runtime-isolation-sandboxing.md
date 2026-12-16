---
source: https://learn.microsoft.com/security/zero-trust/catalog-ai-defense-capabilities/runtime-isolation-sandboxing
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "EISkFz2++302gGynqsUi4Sl/Zgs="
last_modified: Fri, 04 Dec 2026 08:56:11 GMT
learn_updated_at: 2026-08-01T07:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/catalog-ai-defense-capabilities/runtime-isolation-sandboxing
sha256: 77492e79e95cad6c6a51b475024aa4daf61d917791d7ae7085e0d9da25f94b47
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# 6. Runtime Isolation and Sandboxing

## What this group defends against

What the AI and its tools can actually do at execution time. Contains insecure output handling, vulnerable plugins, excessive agency, agent sprawl, and grounding-driven harmful actions.

## Core capabilities

Runtime isolation constrains what an AI system can do when a prompt, model response, plugin, or generated code path behaves unexpectedly. Rather than allowing open-ended access to hosts, networks, files, or APIs, the runtime should expose narrowly defined capabilities inside short-lived, segmented environments. Each tool call should pass through a policy-enforcing mediation layer, and higher-risk actions should require stronger identity checks, approval, and auditable execution.

- **Isolate execution:** run generated code and third-party components in hardened containers, sandboxes, or confidential environments with restricted filesystems, resources, libraries, and lifetimes.
- **Mediate capabilities:** place schemas, argument validation, authorization, quotas, and approval gates in front of plugins and tools instead of exposing general shell, database, or network access.
- **Contain communications:** segment agents, services, and environments; use private connectivity and egress allow lists; and separate development, test, production, internal, and external trust zones.

## Which technologies do we use?

Runtime protection is implemented as a layered execution architecture. The technologies below isolate code and plugins, mediate every API and tool call, protect sensitive computation while data is in use, constrain network paths, and expose only narrowly defined capabilities so a compromised or misdirected agent cannot freely reach the host, network, or downstream systems.

- **Azure Container Instances, Azure Kubernetes Service, and container runtimes** — isolated execution environments for generated code, tools, and plugins. Use non-root identities, read-only filesystems, minimal images, resource limits, short-lived containers, restricted mounts, seccomp, AppArmor or SELinux profiles, image scanning, and workload isolation to constrain compromise.
- **Azure API Management** — a managed API gateway that mediates access to tools and model endpoints. Use Microsoft Entra token validation, client-certificate checks, IP restrictions, request and response transformation, schema and content validation, rate and token limits, quotas, logging, and backend routing to enforce an agent’s allowed actions.
- **Azure Confidential Computing** — hardware-backed trusted execution environments that protect code and data while in use. Confidential virtual machines and confidential containers can reduce exposure of sensitive prompts, model weights, keys, and intermediate data to host administrators or a compromised hypervisor, with attestation used to verify the trusted environment.
- **Azure network security services** — services such as virtual networks, network security groups, Azure Firewall, private endpoints, Private DNS, and service tags. Use them to deny public exposure, segment agents from tools and data stores, restrict east-west traffic, allow-list outbound destinations, and separate development, test, and production trust zones.
- **Sandboxes, API wrappers, and capability mediation** — architectural patterns rather than products. Expose narrow typed operations instead of general shell, filesystem, database, or network access; validate every argument; apply time, memory, recursion, and egress limits; and require approval for high-impact operations.

## Framework mapping

**[OWASP Top 10 for LLM and Generative AI](https://genai.owasp.org/llm-top-10/) (2025)**: Maps to LLM05 Improper Output Handling and LLM06 Excessive Agency by constraining how generated code, plugins, tools, and agents execute. Isolation, capability mediation, egress controls, and approval gates prevent model output or tool calls from becoming uncontrolled production actions.

**[MITRE ATLAS](https://atlas.mitre.org/mitigations)**: Maps directly to AML.M0011 Restrict Library Loading and AML.M0012 Encrypt Sensitive Information. Sandboxing, capability mediation, network segmentation, confidential computing, and controlled deployment paths are complementary implementation controls; the prior reference to AML.M0017 was removed because AI Model Distribution Methods is not a runtime-isolation mitigation.

**[NIST AI RMF 1.0 and NIST AI 600-1](https://www.nist.gov/itl/ai-risk-management-framework)**: Supports **MANAGE** through containment, separation of environments, safe failure modes, resilience boundaries, and controls that limit blast radius when an agent, plugin, generated-code path, or external tool behaves unexpectedly.

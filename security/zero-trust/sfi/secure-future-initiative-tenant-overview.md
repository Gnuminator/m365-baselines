---
source: https://learn.microsoft.com/security/zero-trust/sfi/secure-future-initiative-tenant-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "//rKzEpNed8DXchItGyzlZVAQUU="
last_modified: Fri, 04 Dec 2026 08:56:32 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/sfi/secure-future-initiative-tenant-overview
sha256: 979e481bb128ab205e22bea7bebd63b2fa89dff5feabcc91032a6bda0065c77e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Protect tenants and isolate systems in the Microsoft Secure Future Initiative (SFI)

This pillar focuses on reducing blast radius by enforcing stronger boundaries between tenants, environments, and administrative paths.

## Security outcome Microsoft prioritized

Microsoft prioritized containment of lateral movement and reduction of cross-tenant and cross-environment risk through explicit boundary design and governance.

## What Microsoft prioritized

- Stronger tenant and environment isolation boundaries
- Reduced implicit trust in cross-tenant access paths
- Hardened controls for privileged administration and service identities
- Retirement of legacy systems that weaken boundary security
- Improved consistency of tenant baselines and policy enforcement

## Lessons from SFI implementation

- Boundary controls are most effective when identity, device, and tenant governance are implemented together.
- Legacy dependencies can reintroduce trust paths unless they are actively removed.
- Isolation standards must be continuously validated as environments change.

## Zero Trust and NIST CSF alignment

This pillar primarily applies **Verify explicitly**, **Use least privilege access**, and **Assume breach**.

Representative NIST CSF mappings:

- **Identify (ID)** for tenant and identity inventory
- **Protect (PR)** for boundary, access, and configuration controls
- **Detect (DE)** for lateral movement and policy-violation detection

## Use canonical implementation guidance

Use these resources for implementation details:

- [Cross-tenant access settings](/en-us/entra/external-id/cross-tenant-access-overview)
- [Tenant restrictions v2](/en-us/entra/external-id/tenant-restrictions-v2)
- [Privileged access strategy](/en-us/security/zero-trust/security-adoption-discipline-identity-access-privileged-strategy)
- [Azure security benchmark](/en-us/security/benchmark/azure/)

## Related SFI pattern pages

- [Eliminate identity lateral movement](eliminate-identity-lateral-movement)
- [Remove legacy systems that risk security](remove-legacy-systems-that-risk-security)
- [Higher security for Microsoft Entra ID apps](higher-security-microsoft-entra-id-apps)
- [Secure all tenants and their resources](secure-all-tenants-resources)
- [Secure Admin Workstations (SAW) devices and how they are used](saw-devices)

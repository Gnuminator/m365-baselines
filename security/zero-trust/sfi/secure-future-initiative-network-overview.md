---
source: https://learn.microsoft.com/security/zero-trust/sfi/secure-future-initiative-network-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Q6heVArNU8akAcH437fBxMHDj1w="
last_modified: Fri, 04 Dec 2026 08:56:32 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/sfi/secure-future-initiative-network-overview
sha256: f5719a230d41413c57c83313aa3c9a79f909aff87af24f0bae4fb994cb16354b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Protect networks in the Microsoft Secure Future Initiative (SFI)

This pillar focuses on reducing unauthorized connectivity and limiting lateral movement across Microsoft network environments.

## Security outcome Microsoft prioritized

Microsoft prioritized stronger segmentation, clearer boundary controls, and higher assurance for access to sensitive network paths and management planes.

## What Microsoft prioritized

- Better inventory and governance for production network assets
- Stronger isolation and segmentation controls
- Identity-aware policy enforcement for network access
- Reduced implicit trust in internal network paths
- Stronger monitoring for network boundary violations

## Lessons from SFI implementation

- Segmentation succeeds when inventory quality and ownership are clear.
- Boundary and identity controls are interdependent for practical containment.
- Network hardening has to be treated as a continuous operating process, not a one-time project.

## Zero Trust and NIST CSF alignment

This pillar primarily applies **Verify explicitly**, **Use least privilege access**, and **Assume breach**.

Representative NIST CSF mappings:

- **Identify (ID)** for network asset inventory and classification
- **Protect (PR)** for segmentation, isolation, and policy enforcement

## Use canonical implementation guidance

Use these resources for implementation details:

- [Secure networks with Zero Trust](/en-us/security/zero-trust/deploy/networks)
- [Azure network security architecture](/en-us/azure/architecture/reference-architectures/hybrid-networking/)
- [Azure landing zone network topology and connectivity](/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/network-topology-and-connectivity)

## Related SFI pattern pages

- [Network isolation](network-isolation)
- [Teams end-to-end encryption](teams-end-to-end-encryption)

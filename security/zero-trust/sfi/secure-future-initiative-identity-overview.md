---
source: https://learn.microsoft.com/security/zero-trust/sfi/secure-future-initiative-identity-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "m1mt3ijNw6pgd0w/CnbVCItL7uk="
last_modified: Fri, 04 Dec 2026 08:56:31 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/sfi/secure-future-initiative-identity-overview
sha256: fd827517e5baf3c879f26b9ddf1ffc109580bff9b52d3f2e7a595c4bf1031331
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Protect identities and secrets in the Microsoft Secure Future Initiative (SFI)

This pillar focuses on reducing unauthorized access risk from identity compromise, token abuse, and exposed secrets.

## Security outcome Microsoft prioritized

Microsoft prioritized stronger identity assurance and lower credential risk by reducing dependence on long-lived credentials and tightening controls for privileged access, workload identity, and key management.

## What Microsoft prioritized

- Phishing-resistant authentication for high-impact access paths
- Reduced use of static credentials
- Increased use of managed identities and centralized secrets protection
- Automated key and secret lifecycle controls
- Standardized, supported identity SDK usage
- Faster detection and remediation of exposed credentials

## Lessons from SFI implementation

- Identity and credential controls are foundational risk reducers across all engineering and operations domains.
- Standardization and automation are necessary to reduce systemic identity risk at scale.
- Reducing standing access and long-lived credentials materially lowers blast radius.

## Zero Trust and NIST CSF alignment

This pillar primarily applies **Verify explicitly**, **Use least privilege access**, and **Assume breach**.

Representative NIST CSF mappings:

- **Protect (PR)** for authentication, authorization, and secrets controls
- **Detect (DE)** for credential misuse and token abuse detection

## Use canonical implementation guidance

Use these resources for implementation details:

- [Secure identity with Zero Trust](/en-us/security/zero-trust/deploy/identity)
- [Microsoft Entra architecture](/en-us/entra/architecture/)
- [Workload identities](/en-us/entra/workload-id/workload-identities-overview)
- [Privileged access strategy](/en-us/security/zero-trust/security-adoption-discipline-identity-access-privileged-strategy)
- [Azure Key Vault security baseline](/en-us/security/benchmark/azure/baselines/key-vault-security-baseline)

## Related SFI pattern pages

- [Phishing-resistant MFA](phishing-resistant-mfa)
- [Adopt standard SDKs for identity](adopt-standard-sdk-identity)
- [Least privilege for AI agents](least-privilege-for-ai-agents)
- [Modernizing identity governance with Microsoft Entra ID Governance](migrate-identity-governance)
- [Safe Secrets Standard](safe-secrets-standard)

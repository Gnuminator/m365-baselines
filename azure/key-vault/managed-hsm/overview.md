---
source: https://learn.microsoft.com/azure/key-vault/managed-hsm/overview
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "z1BvNK548eE4Fhv5IF4Q514sqCA="
last_modified: Fri, 04 Dec 2026 03:12:23 GMT
learn_updated_at: 2026-11-12T00:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/overview
sha256: c0e0892c1ff6bf0d11533c231cfc4f9dd346532f11f015dc35be647d806d5bf1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Key Vault Managed HSM Overview - Azure Key Vault Managed HSM

Important

We have updated our HSM fleet to a FIPS 140-3 level 3 validated firmware for both Azure Key Vault Managed HSM and Azure Key Vault Premium. See full details at [Updating Managed HSM Firmware for Enhanced Security and Compliance](firmware-update).

Azure Key Vault Managed HSM (Hardware Security Module) is a fully managed, highly available, single-tenant, standards-compliant cloud service that enables you to safeguard cryptographic keys for your cloud applications, using **FIPS 140-3 Level 3** validated HSMs. It is one of several [key management solutions in Azure](/en-us/azure/security/fundamentals/key-management).

For pricing information, see Managed HSM Pools section on [Azure Key Vault pricing page](https://azure.microsoft.com/pricing/details/key-vault/). For supported key types, see [About keys in Managed HSM](about-keys).

The term "Managed HSM instance" is synonymous with "Managed HSM pool". To avoid confusion, we use "Managed HSM instance" throughout these articles.

Note

[Zero Trust](/en-us/security/zero-trust/zero-trust-overview) is a security strategy comprising three principles: "Verify explicitly", "Use least privilege access", and "Assume breach". Data protection, including key management, supports the "use least privilege access" principle. For more information, see [What is Zero Trust?](/en-us/security/zero-trust/zero-trust-overview)

## Why use Managed HSM?

### Fully managed, highly available, single-tenant HSM as a service

- **Fully managed**: The service handles HSM provisioning, configuration, patching, and maintenance.
- **Highly available**: Each HSM cluster consists of multiple HSM partitions. If the hardware fails, member partitions for your HSM cluster are automatically migrated to healthy nodes. For more information, see [Managed HSM Service Level Agreement](https://azure.microsoft.com/support/legal/sla/key-vault-managed-hsm/v1_0/)
- **Single-tenant**: Each Managed HSM instance is dedicated to a single customer and consists of a cluster of multiple HSM partitions. Each HSM cluster uses a separate customer-specific security domain that cryptographically isolates each customer's HSM cluster.

### Access control, enhanced data protection & compliance

- **Centralized key management**: Manage critical, high-value keys across your organization in one place. With granular per key permissions, control access to each key on the 'least privileged access' principle.
- **Isolated access control**: Managed HSM local RBAC access control model allows designated HSM cluster administrators to have complete control over the HSMs that even management group, subscription, or resource group administrators cannot override.
- **Private endpoints**: Use private endpoints to securely and privately connect to Managed HSM from your application running in a virtual network.
- **FIPS 140-3 Level 3 validated HSMs**: Protect your data and meet compliance requirements with FIPS (Federal Information Protection Standard) 140-3 Level 3 validated HSMs. Managed HSMs use Marvell LiquidSecurity HSM adapters.
- **Monitor and audit**: Fully integrated with Azure Monitor. Get complete logs of all activity via Azure Monitor. Use Azure Log Analytics for analytics and alerts.
- **Data residency**: Managed HSM doesn't store/process customer data outside the region the customer deploys the HSM instance in.
- **Secure Key Release (SKR)**: Release an exportable HSM-protected key only to a workload that presents a valid Microsoft Azure Attestation token satisfying the key's release policy. Works with confidential computing and with Trusted Launch VMs. See [secure key release policy grammar](/en-us/azure/key-vault/keys/policy-grammar) and [the Trusted Launch SKR pattern](/en-us/azure/virtual-machines/secure-key-release-pattern-trusted-launch).

For information about key-operation failures, cached data encryption keys (DEKs), and revocation timing, see [Customer-managed key control, caching, and revocation](/en-us/azure/security/fundamentals/encryption-atrest#customer-managed-key-control-caching-and-revocation).

### Integrated with Azure and Microsoft PaaS/SaaS services

- Generate (or import using [BYOK](hsm-protected-keys-byok)) keys and use them to encrypt your data at rest in Azure services such as [Azure Storage](/en-us/azure/storage/common/customer-managed-keys-overview), [Azure SQL](/en-us/azure/azure-sql/database/transparent-data-encryption-byok-overview), [Azure Information Protection](/en-us/azure/information-protection/byok-price-restrictions), and [Customer Key for Microsoft 365](/en-us/microsoft-365/compliance/customer-key-set-up). For a more complete list of Azure services that work with Managed HSM, see [Data Encryption Models](/en-us/azure/security/fundamentals/encryption-models#supporting-services).

### Uses same API and management interfaces as Key Vault

- Easily migrate your existing applications that use a vault (a multitenant) to use Managed HSMs.
- Use same application development and deployment patterns for all your applications irrespective of key management solution in use: Multitenant vaults or single-tenant Managed HSMs.

### Import keys from your on-premises HSMs

- Generate HSM-protected keys in your on-premises HSM and import them securely into Managed HSM.

### Build artifact transparency through Microsoft's Signing Transparency

Managed HSM is integrated with Microsoft's Signing Transparency (MST), allowing customers to independently inspect and validate its build artifacts. MST enforces that only authenticated and trusted Managed HSM identities can register production build artifacts in an immutable, tamper-evident ledger. This delivers cryptographically verifiable, SCITT-aligned and IETF/COSE-compliant receipts that provide clear visibility into Managed HSM's deployments—strengthening trust, auditability, and regulatory compliance.

For more information about MST, see [About Microsoft's Signing Transparency Ledger](../../confidential-ledger/about-microsoft-signing-transparency-ledger). To validate build artifacts, see [Verify signatures in the ledger](../../confidential-ledger/microsoft-signing-transparency-verify-signatures).

## External key management

**Managed HSM external key management** connects compatible Azure services' customer-managed-key (CMK) encryption at rest to an HSM you operate outside Microsoft infrastructure. The Azure service uses its existing Managed HSM key interface while your key encryption key (KEK) stays in your external HSM. External key management is generally available.

Managed HSM keys provide complete customer sovereignty and the best high-availability experience. External key management is a last-resort option when legal or contractual requirements mandate external key custody. Review the [supported scenarios and deployment limits](external-key-management-overview#scope-and-limitations), including the exclusion of Managed HSM geo-replication with external keys.

The Managed HSM SLA continues to cover the Managed HSM service, but not end-to-end external key availability. Failures in customer-operated external components can interrupt dependent Azure workloads and don't count against the Azure workload SLAs. For details, see [What is Managed HSM external key management?](external-key-management-overview) and [SLA and shared responsibility for Managed HSM external key management](external-key-management-shared-responsibility#sla-implications).

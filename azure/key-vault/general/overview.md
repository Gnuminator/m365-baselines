---
source: https://learn.microsoft.com/azure/key-vault/general/overview
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "VI2L64cLf7zY0gMlK9o8Wvg5tl8="
last_modified: Fri, 04 Dec 2026 03:11:29 GMT
learn_updated_at: 2026-11-17T00:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/key-vault/general/overview
sha256: 985f982db231485e451da9fe4e8e89846e397a5023996b16dc36224873e03701
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Key Vault Overview - Azure Key Vault

Azure Key Vault is one of several [key management solutions in Azure](/en-us/azure/security/fundamentals/key-management), and helps solve the following problems:

- **Secrets Management** - Azure Key Vault can be used to Securely store and tightly control access to tokens, passwords, certificates, API keys, and other secrets
- **Key Management** - Azure Key Vault can be used as a Key Management solution. Azure Key Vault makes it easy to create and control the encryption keys used to encrypt your data.
- **Certificate Management** - Azure Key Vault lets you easily provision, manage, and deploy public and private Transport Layer Security/Secure Sockets Layer (TLS/SSL) certificates for use with Azure and your internal connected resources.

Azure Key Vault offers two service tiers to meet different security and compliance requirements:

- **Standard tier** - Encrypts data using software libraries validated to FIPS 140 Level 1
- **Premium tier** - Offers HSM-protected keys, generated and protected by FIPS 140-3 Level 3 validated Marvell LiquidSecurity HSMs, for the highest level of cryptographic protection

For detailed pricing and feature comparisons between tiers, see the [Azure Key Vault pricing page](https://azure.microsoft.com/pricing/details/key-vault/).

Note

[Zero Trust](/en-us/security/zero-trust/zero-trust-overview) is a security strategy comprising three principles: "Verify explicitly", "Use least privilege access", and "Assume breach". Data protection, including key management, supports the "use least privilege access" principle. For more information, see [What is Zero Trust?](/en-us/security/zero-trust/zero-trust-overview)

## Why use Azure Key Vault?

### Centralize application secrets

Centralizing storage of application secrets in Azure Key Vault allows you to control their distribution. Key Vault greatly reduces the chances that secrets may be accidentally leaked. When application developers use Key Vault, they no longer need to store security information in their application. Not having to store security information in applications eliminates the need to make this information part of the code. For example, an application may need to connect to a database. Instead of storing the connection string in the app's code, you can store it securely in Key Vault.

Your applications can securely access the information they need by using URIs. These URIs allow the applications to retrieve specific versions of a secret. There's no need to write custom code to protect any of the secret information stored in Key Vault.

### Securely store secrets and keys

Access to a key vault requires proper authentication and authorization before a caller (user or application) can get access. Authentication establishes the identity of the caller, while authorization determines the operations that they're allowed to perform.

Authentication is done via Microsoft Entra ID. Authorization may be done via Azure role-based access control (Azure RBAC) or Key Vault access policy. Azure RBAC can be used for both management of the vaults and to access data stored in a vault, while key vault access policy can only be used when attempting to access data stored in a vault.

Azure Key Vault provides multiple layers of security to protect your data. All key vaults are encrypted at rest using keys stored in hardware security modules (HSMs), and Azure safeguards your keys, secrets, and certificates using industry-standard algorithms, key lengths, and cryptographic protection.

For organizations requiring the highest level of security, the Premium tier offers HSM-protected keys—RSA-HSM, EC-HSM, and OCT-HSM (symmetric/AES)—that never leave the HSM boundary. These Premium tier HSMs utilize Marvell LiquidSecurity hardware with FIPS 140-3 Level 3 validation, ensuring the most stringent cryptographic protection available.

Both Standard and Premium tiers use [Federal Information Processing Standard 140 validated software cryptographic modules and HSMs](/en-us/azure/key-vault/keys/about-keys#compliance) to meet rigorous security and compliance standards.

Finally, Azure Key Vault is designed so that Microsoft doesn't see or extract your data.

### Monitor access and use

Once you've created a couple of Key Vaults, you'll want to monitor how and when your keys and secrets are being accessed. You can monitor activity by enabling logging for your vaults. You can configure Azure Key Vault to:

- Archive to a storage account.
- Stream to an event hub.
- Send the logs to Azure Monitor logs.

You have control over your logs and you may secure them by restricting access and you may also delete logs that you no longer need.

### Simplified administration of application secrets

When storing valuable data, you must take several steps. Security information must be secured, it must follow a life cycle, and it must be highly available. Azure Key Vault simplifies the process of meeting these requirements by:

- Removing the need for in-house knowledge of Hardware Security Modules.
- Scaling up on short notice to meet your organization's usage spikes.
- Replicating the contents of your Key Vault within a region and to a secondary region. Data replication ensures high availability and takes away the need of any action from the administrator to trigger the failover.
- Providing standard Azure administration options via the portal, Azure CLI and PowerShell.
- Automating certain tasks on certificates that you purchase from Public CAs, such as enrollment and renewal.

In addition, Azure Key Vaults allow you to segregate application secrets. Applications may access only the vault that they're allowed to access, and they can be limited to only perform specific operations. You can create an Azure Key Vault per application and restrict the secrets stored in a Key Vault to a specific application and team of developers.

### Integrate with other Azure services

As a secure store in Azure, Key Vault has been used to simplify scenarios like:

- [Azure Disk Encryption](/en-us/azure/security/fundamentals/encryption-overview)
- The [always encrypted](/en-us/sql/relational-databases/security/encryption/always-encrypted-database-engine) and [Transparent Data Encryption](/en-us/sql/relational-databases/security/encryption/transparent-data-encryption) functionality in SQL server and Azure SQL Database
- [Azure App Service](/en-us/azure/app-service/configure-ssl-certificate).

Key Vault itself can integrate with storage accounts, event hubs, and log analytics.

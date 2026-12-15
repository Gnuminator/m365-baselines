---
source: https://learn.microsoft.com/windows-365/enterprise/azure-network-connection-domain-credential
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gexIA0ABNqDKEBrvTXWNXnj89f0="
last_modified: Sat, 05 Dec 2026 08:15:57 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/azure-network-connection-domain-credential
sha256: 66b39e19ae582421a0025d11732e534748a47beb5bdc413977ebe042be47f1fa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure network connection domain credential life cycle in Windows 365

When you create an Azure network connection (ANC) using a Microsoft Entra hybrid join type, you must include on-premises domain credential information. This requirement makes it possible for the ANC to communicate with your on-premises resources.

This article describes how Windows 365 protects and manages the on-premises domain credentials during the whole Microsoft Entra hybrid join ANC life cycle:

1. Providing credentials
2. Encrypting credentials
3. Updating credentials
4. Removing credentials

## Provide Microsoft Entra domain credentials

When you [create an ANC](create-azure-network-connection), you must provide credentials of an on-premises Active Directory user account that will be used to domain join Cloud PCs. You provide this information, including the on-premises user account's username and domain password, on the AD domain page:

![Screenshot of the AD domain page.](media/azure-network-connection-domain-credential/azure-ad-page.png)

## Encryption of domain password information

When an ANC is created, information associated with it is stored in the Windows 365 service. The Windows 365 service encrypts the domain password information with a well-protected key before saving it. Encryption details include:

- Encryption type: Azure Key Vault certificate
- Key type: RSA-HSM
- Algorithm: RSAOAEP256

The automated encryption steps proceed as follows:

1. The Windows 365 service checks the service for an existing symmetric key specific to that tenant.
2. If a key isn't present or has expired, Windows 365 generates a new symmetric key for this tenant using a random number generator. Keys are created per tenant.
3. If a key already exists for this tenant, it's used in the following steps.
4. After getting the (new or existing) tenant key, Windows 365 decrypts the key with the Windows 365 dedicated Enterprise CA issued certificate.
5. This certificate is stored in the Azure Key Vault instance managed by Microsoft.
6. Windows 365 service encrypts the password with the decrypted tenant key.
7. The encrypted password is saved to the Windows 365 service.

### Windows 365 Enterprise certificates

Windows 365 service enterprise certificates are generated and renewed automatically by the Azure Key Vault. This certificate expires after one year. The Windows 365 service regularly checks the status of the certificate. Three months before the expiration date, the Windows 365 service automatically regenerates a new certificate. After the new certificate is generated, it's used by the Windows 365 service to re-encrypt the tenant keys.

### Password encryption/decryption algorithm

Windows 365 uses an encrypt-then-MAC approach to encrypt the domain credential with the per tenant key as described in [RFC 7366](https://www.rfc-editor.org/rfc/rfc7366). The same key is used for both encrypting and decrypting the data.

Encryption algorithm details include:

- Encrypt algorithm: Advanced Encryption Standard symmetric-key
- Cipher mode: Cipher-Block-Chaining
- Key length: 256 bit
- Key valid period: 12 months
- Authentication algorithm: HMACSHA256

## Updating credential information

Credentials often change and need updating. Windows 365 doesn’t proactively detect credential changes of the on-premises Active Directory user account associated with ANC. Instead, Windows 365 relies on customers to manually update the ANC with the updated credential information.

When there’s a change to the domain credential of the user account associated with an ANC, the new credential should be manually updated by the Windows 365 administrator. The new credential is then automatically re-encrypted and updated in the Windows 365 service.

Note

If the domain credential is changed in your on-premises Active Directory environment, but you don’t manually update the ANC, Windows 365 will still use the old credential for ANC [health checks](health-checks). Therefore, these health checks will fail because the credentials on record are no longer valid. To make sure such failures don’t happen, [update the Azure network connection](edit-azure-network-connection) configuration with the new credentials immediately.

## Removing credential information

After you [delete an ANC](delete-azure-network-connection), all the data related to the ANC is immediately and permanently removed from the Windows 365 service.

If the tenant account is deactivated without deleting the ANC, the credential information is retained for 29 days. If the tenant is reactivated within 29 days, the ANC and domain credentials are restored. If the tenant isn't reactivated in 29 days, all ANCs and related information, including credentials, are permanently removed.

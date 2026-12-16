---
source: https://learn.microsoft.com/security/zero-trust/develop/identity-non-user-applications
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "rYVhQJ75bNfbLLtNi1fh46atg60="
last_modified: Fri, 04 Dec 2026 08:56:15 GMT
learn_updated_at: 2026-03-26T22:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/develop/identity-non-user-applications
sha256: 1786da8ad6bf40316ab0647d46bcb08fd7422a77da1cb89ab0d04c7d6719e036
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Application identity credentials when there's no user

When you, as a developer, build nonuser applications, you don't have a user whom you can prompt for a username and password or Multifactor Authentication (MFA). You need to provide the application's identity on its own. This article explains why the best Zero Trust client credentials practice for services (nonuser applications) on Azure is [Managed Identities for Azure resources](/en-us/entra/identity/managed-identities-azure-resources/overview-for-developers?tabs=portal%2Cdotnet).

## Issues with service accounts

Use of a *service account* (use of a user account for a service) isn't a good solution. Microsoft Entra ID doesn't have a service account concept. When admins create user accounts for services and then share passwords with developers, it's insecure. It can't be passwordless or have an MFA. Instead of using a user account as a service account, your best solution is to use one of the following client credential options.

## Client credential options

There are four types of client credentials that can identify an application.

- Secret key
- Certificate
- [Managed Identities for Azure resources](/en-us/entra/identity/managed-identities-azure-resources/overview-for-developers?tabs=portal%2Cdotnet)
- [Federated Credentials](/en-us/entra/workload-id/workload-identity-federation)

## Secret key or certificate?

Secret keys are acceptable in sophisticated secrets management infrastructures (such as [Azure Key Vault](/en-us/azure/key-vault/general/overview)). However, you can't properly protect secret keys in scenarios where the IT Pro generates a secret key and then emails it to a developer.

Certificate-based client credentials are more secure than secret keys. You can better manage certificates because they aren't the secret itself. The secret isn't part of a transmission. When you use a secret key, your client sends the actual value of the secret key to Microsoft Entra ID. When you use a certificate, the private key of the certificate never leaves the device. Even if someone intercepts, decodes, and de-encrypts the transmission, the secret is still secure because the intercepting party doesn't have the private key.

## Best practice: use Managed Identities for Azure Resources

When you develop services (nonuser applications) in Azure, Managed Identities for Azure Resources provide an automatically managed identity in Microsoft Entra ID. The app can authenticate to any service that supports Microsoft Entra authentication without managing credentials. You don't need to manage secrets. You don't need to address the possibility of losing or mishandling them. Bad actors can't intercept secrets that don't move across the network. [Managed Identities for Azure resources](/en-us/entra/identity/managed-identities-azure-resources/overview-for-developers?tabs=portal%2Cdotnet) is the best practice when you build services on Azure.

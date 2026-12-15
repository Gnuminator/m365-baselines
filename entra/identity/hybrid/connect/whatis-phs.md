---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/whatis-phs
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "90mwVrmWTVOSSQJQcoq84vhmrbM="
last_modified: Sat, 05 Dec 2026 09:54:22 GMT
learn_updated_at: 2026-02-26T18:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/whatis-phs
sha256: da6e5008deaf259751ae08f0b33c49f244a995f13b96e82dc5f4824844576701
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What is password hash synchronization with Microsoft Entra ID? - Microsoft Entra ID

Password hash synchronization is one of the sign-in methods used to accomplish hybrid identity. Microsoft Entra Connect synchronizes a hash of a user's password from an on-premises Active Directory instance to a cloud-based Microsoft Entra instance.

Password hash synchronization is an extension to the directory synchronization feature implemented by Microsoft Entra Connect Sync. You can use this feature to sign in to Microsoft Entra services like Microsoft 365. You sign in to the service by using the same password you use to sign in to your on-premises Active Directory instance.

![What is Microsoft Entra Connect](media/how-to-connect-password-hash-synchronization/arch1.png)

Password hash synchronization helps by reducing the number of passwords, your users need to maintain to just one. Password hash synchronization can:

- Improve the productivity of your users.
- Reduce your helpdesk costs.

Password Hash Sync also enables [leaked credential detection](../../../id-protection/concept-identity-protection-risks#leaked-credentials) for your hybrid accounts. Microsoft works alongside dark web researchers and law enforcement agencies to find publicly available username/password pairs. If any of these pairs match those of our users, the associated account is moved to high risk.

Note

Only new leaked credentials found after you enable PHS will be processed against your tenant. Verifying against previously found credential pairs is not performed.

Optionally, you can set up password hash synchronization as a backup if you decide to use [Federation with Active Directory Federation Services (AD FS)](how-to-connect-fed-whatis) as your sign-in method.

To use password hash synchronization in your environment, you need to:

- Install the Microsoft Entra Cloud Sync agent.
- Configure directory synchronization between your on-premises Active Directory instance and your Microsoft Entra instance.
- Enable password hash synchronization.

For more information, see [What is hybrid identity?](../whatis-hybrid-identity).

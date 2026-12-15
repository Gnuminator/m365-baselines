---
source: https://learn.microsoft.com/entra/architecture/auth-prov-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "B1YaDxg3S+MX2bToHGWK4mcyjU8="
last_modified: Sat, 05 Dec 2026 09:49:46 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/auth-prov-overview
sha256: c1d666beb5ae382824a8ec48dc0cd7f37921bbd8476bf19d8a04ae7f8bbac635
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra synchronization protocol overview - Microsoft Entra

Microsoft Entra ID enables integration with many synchronization protocols. The synchronization integrations enable you to sync user and group data to Microsoft Entra ID, and then user Microsoft Entra management capabilities. Some sync patterns also enable automated provisioning.

## Synchronization patterns

The following table presents Microsoft Entra integration with synchronization patterns and their capabilities. Select the name of a pattern to see

- A detailed description
- When to use it
- Architectural diagram
- Explanation of system components
- Links for how to implement the integration

| Synchronization pattern | Directory synchronization | User provisioning |
| --- | --- | --- |
| [Directory synchronization](sync-directory) | ![check mark](media/authentication-patterns/check.png) |  |
| [LDAP Synchronization](sync-ldap) | ![check mark](media/authentication-patterns/check.png) |  |
| [System for Cross-Domain Identity Management (SCIM) synchronization](sync-scim) | ![check mark](media/authentication-patterns/check.png) | ![check mark](media/authentication-patterns/check.png) |

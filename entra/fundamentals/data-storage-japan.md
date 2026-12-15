---
source: https://learn.microsoft.com/entra/fundamentals/data-storage-japan
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1tz9TJHLxttfh10Rnuth50mKfxU="
last_modified: Tue, 08 Dec 2026 08:42:19 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/fundamentals/data-storage-japan
sha256: b9cf51026b78ff5e9c299d56761b43126c809665fb0cc7e4940ec4c62d67adc6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Customer data storage for Japan customers - Microsoft Entra

Microsoft Entra ID stores its Customer Data in a geographical location based on the country/region you provided when you signed up for a Microsoft Online service. Microsoft Online services include Microsoft 365 and Azure.

For information about where Microsoft Entra ID and other Microsoft services' data is located, see the [Where your data is located](https://www.microsoft.com/trust-center/privacy/data-location) section of the Microsoft Trust Center.

Additionally, certain Microsoft Entra features do not yet support storage of Customer Data in Japan. For example, Microsoft Entra multifactor authentication stores Customer Data in the US and processes it globally. For more information, see [Data residency and customer data for Microsoft Entra multifactor authentication](../identity/authentication/concept-mfa-data-residency).

Note

Microsoft products, services, and third-party applications that integrate with Microsoft Entra ID have access to Customer Data. Evaluate each product, service, and application you use to determine how Customer Data is processed by that specific product, service, and application, and whether they meet your company's data storage requirements. For more information about Microsoft services' data residency, see the [Where your data is located](https://www.microsoft.com/trust-center/privacy/data-location) section of the Microsoft Trust Center.

## Azure role-based access control (Azure RBAC)

Role definitions, role assignments, and deny assignments are stored globally to ensure that you have access to your resources regardless of the region you created the resource. For more information, see [What is Azure role-based access control (RBAC) (Azure RBAC)?](/en-us/azure/role-based-access-control/overview#where-is-azure-rbac-data-stored).

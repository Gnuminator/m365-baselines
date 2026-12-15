---
source: https://learn.microsoft.com/entra/fundamentals/data-storage-australia-newzealand
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+nlPfA24ftd1EZ90KT3x7zQ1HvE="
last_modified: Sat, 05 Dec 2026 09:50:28 GMT
learn_updated_at: 2026-04-09T22:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/fundamentals/data-storage-australia-newzealand
sha256: bb906e190831029c151292d0e0a52677ab9aec0f2592cee7069b3459231f9f06
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Customer data storage for Australian and New Zealand customers - Microsoft Entra

## Overview

Microsoft Entra ID stores identity data in a location chosen based on the address provided by your organization when subscribing to a Microsoft service like Microsoft 365 or Azure. Microsoft Online Services include Microsoft 365 and Azure.

For information about where Microsoft Entra ID and other Microsoft services' data is located, see the [Where your data is located](https://www.microsoft.com/trust-center/privacy/data-location) section of the Microsoft Trust Center.

From February 26, 2020, Microsoft began storing Microsoft Entra ID's Customer Data for new tenants with an Australian or New Zealand billing address within the Australian datacenters.

Additionally, certain Microsoft Entra features don't yet support storage of Customer Data in Australia. Go to the [Microsoft global datacenters map](https://datacenters.microsoft.com/globe/explore) for information specific to your region. For example, Microsoft Entra multifactor authentication stores Customer Data in the US and processes it globally. For more information, see [Data residency and customer data for Microsoft Entra multifactor authentication](../identity/authentication/concept-mfa-data-residency).

Note

Microsoft products, services, and third-party applications that integrate with Microsoft Entra ID have access to Customer Data. Evaluate each product, service, and application you use to determine how Customer Data is processed by that specific product, service, and application, and whether they meet your company's data storage requirements. For more information about Microsoft services' data residency, see the [Where your data is located](https://www.microsoft.com/trust-center/privacy/data-location) section of the Microsoft Trust Center.

## Azure role-based access control (Azure RBAC)

Role definitions, role assignments, and deny assignments are stored globally to ensure that you have access to your resources regardless of the region where you created the resource. For more information, see [What is Azure role-based access control (RBAC)?](/en-us/azure/role-based-access-control/overview#where-is-azure-rbac-data-stored).

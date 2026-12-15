---
source: https://learn.microsoft.com/compliance/anz/pspf-agrkms-requirements
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "c8NzHrJLLH1qXR0RHI9Z8K7TZ/A="
last_modified: Sat, 05 Dec 2026 08:22:55 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/pspf-agrkms-requirements
sha256: 5ea56dcdc4c1edf1e6f73de62b16c0986846c985851ffd9d489484f514ccfa52
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Australian Recordkeeping Metadata Standard Requirement to Microsoft Purview capability mapping - PSPF

This article is a key component of the [Australian Government Microsoft Purview Information Protection Guide](pspf-overview). It lists [Australian Government Recordkeeping Metadata Standard (AGRkMS)](https://www.naa.gov.au/sites/default/files/2019-09/AGRkMS-Version-2.2-June-2015_tcm16-93990_1.pdf) requirements and provides guidance on how Microsoft Purview and other Microsoft 365 capabilities can be configured to meet these requirements. It also provides links to sections of the guide where these capabilities are further discussed.

The version of the AGRkMS requirements referred to in this guide is AGRkMS V2.2 (June 2015).

The [Australian Government Recordkeeping Metadata Standard (AGRkMS)](https://www.naa.gov.au/sites/default/files/2019-09/AGRkMS-Version-2.2-June-2015_tcm16-93990_1.pdf) and the accompanying [AGRkMS guide](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fwww.naa.gov.au%2Fsites%2Fdefault%2Ffiles%2F2019-09%2Fagrkms-implementation-guidelines_tcm16-93992_0.doc&amp;wdOrigin=BROWSELINK) sets out the type of metadata that Australian Government agencies should include in their business systems and specifies the minimum mandatory requirements.

Among these requirements are metadata properties for *Security Classification* and *Security Caveat*, which align with classification and caveat requirements of the [Protected Security Policy Framework (PSPF)](https://www.protectivesecurity.gov.au/).

The standard includes a statement of purpose for the inclusion of these metadata properties. Their intent aligns with capabilities provided by Microsoft Purview Information Protection and associated Microsoft 365 tools:

| Requirement | Relevant Sections |
| --- | --- |
| 1. To facilitate or restrict access to records, or to particular business functions, activities or transactions, by agency staff or the public (Classification and Caveat). 2. To prevent access to records, or to particular business functions, activities, or transactions, by users with insufficient security permissions (Classification). 3. To enable restriction of access to records by those with insufficient security permissions (Caveat). | [Preventing inappropriate distribution of security classified information](pspf-protecting-classified) [Label guest access settings](pspf-groups-sites#label-external-user-access-settings) [Label sharing configuration](pspf-groups-sites#label-sharing-configuration) [Authentication context](pspf-groups-sites#authentication-context) [Data out of place alerting](pspf-groups-sites#data-out-of-place-alerting) |
| 4. To enable records, business functions, activities or transactions, and mandates with security sensitivities to be appropriately identified and managed (Classification and Caveat). | [Labeling client experience](pspf-overview#labeling-client-experience) [Label content marking](pspf-label-configuration#sensitivity-label-content-marking) [SharePoint location and item sensitivity](pspf-groups-sites#sharepoint-location-and-item-sensitivity) |
| 5. To alert users to security restrictions on access to records and mandates (Classification and Caveat). | [Restricting email distribution of classified information to unauthorized organizations](pspf-protecting-classified#restricting-email-distribution-of-classified-information-to-unauthorized-organizations) [Preventing sharing of security classified information](pspf-protecting-classified#preventing-sharing-of-security-classified-information) |
| 6. To prevent discovery of the nature of the information or activity covered by particular security compartments (Classification and Caveat). | [Compliance boundaries](pspf-managing-metadata#compliance-boundaries) |

These metadata requirements can be met on the Microsoft 365 platform without any advanced metadata manipulation. However, Government organizations aspiring to make use of Microsoft 365 for in-place records management and who want to meet AGRkMS requirements in their entirety should consider the guidance provided in the [managing classification and caveat metadata](pspf-managing-metadata) section of this guide.

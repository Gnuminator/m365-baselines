---
source: https://learn.microsoft.com/compliance/assurance/assurance-exporting-customer-data
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zL/sJ0/acYS77qKwK+P/xP+rYTk="
last_modified: Sat, 05 Dec 2026 08:23:05 GMT
learn_updated_at: 2025-10-08T17:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-exporting-customer-data
sha256: dad26dfe3076330e5e82543a8a0266a985a2196f0d557fb16b2b1d956a7f9998
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Exporting Customer Data and Enabling Cloud Choice - Microsoft Service Assurance

## Microsoft’s commitment to data portability

Microsoft supports customer choice, including enabling customers using connected products (such as Windows) and Online Services (identified in [Product Offerings](https://www.microsoft.com/licensing/terms/productoffering/onlineservices) under Product Terms) to access and export their data into their possession and control at any time. Microsoft provides tools to enable secure data export and effective deletion. This documentation provides details about how customers can export their data and identifies resources and further information.

## What data can I export?

You can export your data that Microsoft holds. This data includes files such as text, sound, image, and video files, unstructured data, database content, or other data constructs like virtual hard drives. This Customer Data is defined in the Product Terms [Glossary](https://www.microsoft.com/licensing/terms/product/Glossary/all).

The data you export might also be personal data. Learn more about personal data and GDPR on the [Microsoft Trust Center](https://www.microsoft.com/trust-center/privacy/gdpr-overview).

Certain data isn't considered Customer Data and isn't exportable. This data includes information used to configure resources in connected products or the Online Services, such as technical settings and resource names. It also includes Microsoft proprietary data protected as trade secrets or by intellectual property rights.

To help maintain the security, integrity, and resiliency of Microsoft services and protect Customer Data, certain types of information aren't eligible for export. This restriction includes data related to the design or operation of Microsoft’s public cloud infrastructure, particularly where such information relates to cybersecurity practices or detection capabilities. These limitations support a secure and trusted environment for all Microsoft customers.

## How can data be exported?

You can export your data from connected products and Online Services in commonly used machine-readable formats by using secure APIs, PowerShell scripts, and browser portal functionality. These export methods support switching (terminating a Microsoft service subscription to switch to other providers) or in-parallel use (using services of other cloud providers in a multicloud approach).

Microsoft offers a range of tools, support, and documentation to help you export data from connected products and our cloud platforms, whether to access your data, switch to a different provider, or implement a multicloud strategy. You have full control of initiating and managing your own data exports. Documentation is available on [Microsoft Learn](/en-us/).

Depending on the product or service, one or more export options are available:

1. Product-specific documentation on Microsoft Learn

    Step-by-step guidance, including instructions, relevant PowerShell commands, and automation scripts, is available on Microsoft Learn.

    To find export and API documentation for your product:

    **How to Find Export or API Documentation on Microsoft Learn:**

    - Go to [Microsoft Learn](/en-us/).
    - Use the search bar to enter a product name (for example, Azure Storage, Microsoft Purview) and press Enter.
    - From the search results, select the official documentation link for your product.
    - From the product’s page:
        - For **API documentation**, look for links labeled **Reference**, **REST API**, or **API Reference**.
        - For **PowerShell**, check the **Reference** or **How-to guides** sections for relevant cmdlets.
2. eDiscovery search is available in [Microsoft Purview](/en-us/purview/edisc).
3. For certain services, the [Microsoft Graph](/en-us/graph) APIs enable customers to export Customer Data.
4. Some Microsoft Online Services also offer built-in export functionalities and data export tools to help you retrieve your Customer Data at any time. (for example, [Azure SQL](/en-us/azure/azure-sql/database/database-export)).

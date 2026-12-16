---
source: https://learn.microsoft.com/security-exposure-management/overview-data-connectors
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YJ5cM0bwUKR2QRifG4jM9jniTdA="
last_modified: Fri, 04 Dec 2026 08:25:45 GMT
learn_updated_at: 2026-10-09T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security-exposure-management/overview-data-connectors
sha256: e5b20c6f7ae854ff155b446187769e9a83e7b9fbda902573f2ba1c8e0ba38dee
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of data connectors in Microsoft Security Exposure Management - Microsoft Security Exposure Management

[Microsoft Security Exposure Management](microsoft-security-exposure-management) consolidates security posture data from all your digital assets across endpoints, cloud environments, operational technology (OT) environments, and external attack surfaces, enabling you to map your attack surface and focus your security efforts on areas at greatest risk. Data from Microsoft Security products like Microsoft Defender for Endpoint, Microsoft Defender for Identity, Microsoft Defender for Cloud (including Azure, AWS, and GCP), Microsoft Entra ID, and others are automatically ingested and consolidated within Exposure Management in the unified portal. You can further enrich and extend this data by connecting to a range of external data sources through Exposure Management data connectors.

To provide coverage of your assets and security signals and to help you establish a comprehensive, single source of truth for your assets, Exposure Management provides data connectors. These connectors ingest data from third-party security tools, including CMDB tools such as ServiceNow, vulnerability management tools such as Tenable, Qualys, and Rapid7, cloud security tools such as Wiz and Palo Alto Prisma, and OT tools such as Armis, Dragos, and Forescout.

These third-party vulnerability management connectors also replace the 'bring your own license' scanners previously available in Microsoft Defender for Cloud in Azure, but they offer significantly more capabilities beyond just that functionality.

Benefits include:

- **Unified visibility**: Previously siloed vulnerabilities and asset information from external sources now appear in the unified Defender portal's Exposure Management inventory
- **Normalized within exposure graph**: All external data is integrated into the enterprise exposure graph and can be explored in the Attack Surface Map for comprehensive analysis
- **Enhanced device inventory**: Enriches the unified inventory with assets and findings from third-party tools
- **Improved critical asset identification**: Asset criticality signals discovered via connectors can be used to automatically apply criticality tags in Exposure Management
- **Mapping relationships**: Creates connections between external assets and existing infrastructure
- **Revealing new attack paths**: Enables discovery of attack paths that include external assets and vulnerabilities
- **Comprehensive attack surface visibility**: Provides end-to-end visibility across Microsoft and third-party security tools
- **Enriched context**: Incorporates asset criticality and business application context from external sources
- **Advanced analytics**: External data can be explored using advanced hunting queries via KQL in the unified experience

The support for external solutions helps to further streamline, integrate, and orchestrate defenses from other security vendors with Exposure Management. This enables security teams to effectively manage their posture and exposure across the entire attack surface.

[![Screenshot of data connectors available in MSEM](media/connect-data-sources/data-connectors.png)](media/connect-data-sources/data-connectors.png#lightbox)

OT data connectors are available in the unified connector catalog in the Microsoft Defender portal. OT connectors use a dedicated setup flow under **System** &gt; **Data management** &gt; **Data connectors**.

[![Screenshot of OT data connectors in the unified connector catalog.](media/connect-data-sources/ot-data-connectors.png)](media/connect-data-sources/ot-data-connectors.png#lightbox)

Data Connectors in Microsoft Security Exposure Management is currently in preview.

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, expressed or implied, with respect to the information provided here.

Note

During the preview phase, use of the data connectors feature is free. Once data connectors become generally available, there will be a consumption-based charge based on data ingested from each third party product. Pricing will be announced before billing of external connectors starts at GA.

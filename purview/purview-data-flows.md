---
source: https://learn.microsoft.com/purview/purview-data-flows
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "2DZd5wxoHsl7PNF1yakPCWfOC0Y="
last_modified: Wed, 09 Dec 2026 06:50:19 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/purview-data-flows
sha256: 219a407de3e4780a3c6813956c495b3fa2829e0516f76e45559270aa82fd096b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How data flows in Microsoft Purview

This article describes how [Microsoft Purview](purview) shares data between Purview solutions. This information supplements the commitments made to you in the relevant sections of the [Microsoft Product Terms](https://www.microsoft.com/licensing/docs/view/Product-Terms) and the [Microsoft Products and Services Data Protection Addendum](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA).

The Data Map provides a unified map of your data assets and can identify the assets’ relationships for effective governance. Microsoft Defender for Cloud Apps gives you full visibility of your SaaS app landscape to help protect your apps.

When you create an enterprise account, either by [upgrading a free tier account](data-governance-free-version-upgrade-to-enterprise) or by creating a new enterprise account, you can register data sources within your data estate. By registering data sources, users in the enterprise account can [scan](data-map-scan-ingestion) the registered data sources. After you complete registration and scan activities for a data source, data flows between [Data Map](data-map) and some Microsoft Purview solutions.

Important

If you don't want to authorize data flows throughout Microsoft Purview, don't register or scan any of the data sources in your data estate into Data Map.

The following table describes how Microsoft Purview solutions share data with Data Map and receive data from Data Map and [Microsoft Defender for Cloud Apps](/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps?toc=/purview/toc.json&amp;bc=/purview/breadcrumb/toc.json).

| Microsoft Purview Solution | What gets shared to Data Map | What is received from Data Map | What is received from Microsoft Defender for Cloud Apps |
| --- | --- | --- | --- |
| Microsoft Purview Audit | N/A | - Service configuration data  - Audited activities data (including audit records and log query permissions)  - Admin operations data | N/A |
| Microsoft Purview Unified Catalog | N/A | - Asset details, including asset metadata, classification data, and label data | N/A |
| Microsoft Purview Data Loss Prevention (DLP) | - DLP policies and configuration | - Classification data  - Policy hit audit events and policy distribution acknowledgment status | N/A |
| Microsoft Purview Information Protection | - Label definitions, policies, and configurations  -Label insights and aggregations for Microsoft 365  - Microsoft Information Protection policies and configurations  - Classification data for Microsoft 365  - Asset metadata for Microsoft 365  - Telemetry data for protection policies and labels | - Label insights and aggregations  - Classification data  - Tenant roles, role groups, and license information  - Scan setup and execution details  - Asset metadata (owner and additional information including name, path, consent status)  - Policy hit audit events and policy distribution acknowledgment status | N/A |
| Microsoft Purview Insider Risk Management | N/A | N/A | - Cloud app events (activity log) and connection status |
| Microsoft Purview Policy | N/A | - Label names, policies and Ids  - Policy definition | N/A |

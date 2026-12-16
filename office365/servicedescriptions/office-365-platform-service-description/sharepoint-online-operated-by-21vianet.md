---
source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/sharepoint-online-operated-by-21vianet
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "62EYWsHdFIDhQc1WhJFczj2ccOQ="
last_modified: Sat, 05 Dec 2026 08:34:14 GMT
learn_updated_at: 2026-12-02T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/sharepoint-online-operated-by-21vianet
sha256: 432894b99af52d16671e2ad35cb4d20552cad5c2534ee45f27733053e885b7f3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sharepoint Online operated by 21Vianet - Service Descriptions

Sharepoint Online operated by 21Vianet is designed to meet the needs for secure, reliable, and scalable cloud services in China. 21Vianet independently operates and transacts the service. This service is powered by technology that Microsoft licensed to 21Vianet.

Microsoft doesn't operate the service itself. 21Vianet operates, provides, and manages delivery of the service. 21Vianet is an Internet data center services provider in China. It provides hosting, managed network services, and cloud computing infrastructure services. By licensing Microsoft technologies, 21Vianet operates local datacenters to provide you with the ability to use Intune service while keeping your data within China. 21Vianet also provides your subscription, billing, and support services.

All Office 365 plans include the SharePoint Online service, but not all plans support all SharePoint features. The following table shows whether a feature is available in a plan.

Note

The Office 365 operated by 21Vianet version of Office 365 is specific to China.

## SharePoint Online features

SharePoint Online is available through the following plans.

| Feature | Microsoft 365 Business Basic operated by 21Vianet | Microsoft 365 Apps for business operated by 21Vianet | Microsoft 365 Business Standard operated by 21Vianet | Office 365 Enterprise E1 operated by 21Vianet | Office 365 Enterprise E3 operated by 21Vianet | Office 365 Enterprise F3 operated by 21Vianet |
| --- | --- | --- | --- | --- | --- | --- |
| **Developer features** |  |  |  |  |  |  |
| App catalog (SharePoint), App deployment: Cloud-hosted apps, App deployment: SharePoint-hosted apps, App Management Service, Browser-based customizations, Client Object Model (OM), Client-side rendering (CSR), JavaScript Object Model, List and Library APIs, REST APIs | Yes | Yes | Yes | Yes | Yes | Yes |
| SharePoint 2013 and SharePoint 2016 workflows, Workload API: Enterprise Content Management (ECM) APIs, Workload API: Search APIs, Workload API: Social APIs, Developer site, Forms-based applications, Remote event receiver, SharePoint Design Manager, SharePoint Designer 2013 | Yes | No | Yes | Yes^4^ | Yes^4^ | Yes |
| Business Connectivity Services (BCS): Alerts for external lists, BCS: App-scoped external content types (ECTs), BCS: Business Data Web Parts, BCS: External list, BCS: OData connector, BCS: Secure Store Service, BCS: Tenant-level external data log | No | No | No | No | Yes | No |
| InfoPath Forms Services | No | No | No | No | No^14^ | No |
| BCS: Profile pages, BCS: Rich client integration, Custom site definitions, Custom site provisioning page, Full-trust solutions, SharePoint Store, SharePoint 2010 workflows (.NET 3.5), SharePoint 2010 workflows (out of the box) | No | No | No | No | No | No |
| **IT Professional features** |  |  |  |  |  |  |
| Active Directory synchronization, Anti-malware protection, Deferred site collection upgrade, Encryption at rest, Improved permissions management, Minimal Download Strategy (MDS), Shredded Storage, Site collection compliance policies, Site collection health checks, Windows PowerShell support, Usage reporting and logging | Yes | Yes | Yes | Yes | Yes | Yes |
| OAuth | Yes^9^ | Yes^9^ | Yes^9^ | Yes^9^ | Yes^9^ | Yes^9^ |
| Service application platform | Yes | No | Yes | Yes | Yes | Yes |
| SharePoint admin center (Office 365) | Yes | Yes | Yes | Yes | Yes | No^4^ |
| Data loss prevention (DLP) for Exchange Online, SharePoint Online, and OneDrive for Business | No | Yes | Yes | No | Yes | No |
| Upgrade evaluation site collections | No | No | No | Yes | Yes | Yes |
| Alternate access mapping (AAM), Analytics platform, Claims-based authentication support, Configuration wizards, Distributed cache, Host header site collections, Improved self-service site creation, Managed accounts, Patch management, Quota templates, Read-only database support, Remote BLOB storage, Request management, Request throttling, Resource throttling, SharePoint Health Analyze, State service, Streamlined central administration, System status notifications, Unattached content database recovery | No | No | No | No | No | No |
| **Content features** |  |  |  |  |  |  |
| Accessibility standards support, Asset library enhancements/video support, Auditing, Auditing & reporting (for example, doc edits, policy edits, deletes), Document sets, Multi-stage disposition, Office for the web (view), Shared content types, Surveys, Unique document IDs | Yes | Yes | Yes | Yes | Yes | Yes |
| eDiscovery search | Yes^6^ | Yes | Yes^6^ | Yes^6^ | Yes^6^ | Yes^6^ |
| External sharing: External access, External sharing: Guest link | Yes^10^ | Yes^10^ | Yes^10^ | Yes^10^ | Yes^10^ | Yes^10^ |
| Hybrid taxonomy and content types | Yes | Yes | Yes | Yes | Yes | Yes^15^ |
| Folder sync | Yes^1,10^ | Yes | Yes^1,10^ | Yes^1^ | Yes | Yes^2,11^ |
| Office for the web (create/edit) | Yes | Yes | Yes | Yes | Yes | Yes^8^ |
| Content Organizer, Design Manager, Managed metadata service, Metadata-driven navigation, Windows Connection Manager (WCM): Designer tools, WCM: Managed navigation, WCM: Mobile and device rendering, WCM: Recommendations, WCM: Search Engine Optimization (SEO), Records management, Related items, Rich media management | Yes | No | Yes | Yes | Yes | Yes |
| Quick Edit, Recycle Bin (SharePoint admin center), Recycle Bin (site collection) | Yes | Yes | Yes | Yes | Yes | No |
| Publishing analytics | Yes | No | Yes | No | Yes | No |
| Image renditions | Yes | No | Yes | No | No | No |
| Office ProPlus (Osub) | No | Yes | No | No | Yes | No |
| eDiscovery hold, eDiscovery export | No^6^ | No | No^6^ | No^6^ | Yes^6^ | No^6^ |
| Preservation hold library, Video search, Catalog, Category page, and catalog item page, Search web parts, Cross-site publishing | No | No | No | No | Yes | No |
| Information Rights Management (IRM) | No | No | No | No | No | No^4^ |
| Faceted navigation | No | No | No | No | No^7^ | No |
| Document translation in Word for the web, Email-enabled lists, and libraries, Hybrid auditing, Information Rights Management (IRM), Office Web Apps Server integration, PowerPoint Automation Services, SharePoint translation services, WCM: Multiple domains, Word Automation Services | No | No | No | No | No | No |
| **Insights features** |  |  |  |  |  |  |
| Calculated measures and members, Data connection library, Decoupled PivotTables and PivotCharts, Field List and field support, Filter enhancements, Filter search, Quick Explore | No | No | No | No | Yes | No |
| Visio for the web^14, 15^ | Yes | Yes | Yes | Yes | Yes | Yes |
| Business Intelligence Center, Excel Services, PerformancePoint Services, PerformancePoint Services (PPS) Dashboard Migration, Power BI, Power Pivot for Excel in SharePoint, Use and interact with Excel workbooks containing data models, Scorecards & dashboards, SQL Server Reporting Services (SSRS) Integrated Mode, Timeline slicer, Visio Services^14^ | No | No | No | No | No | No |
| **Search features** |  |  |  |  |  |  |
| Advanced content processing, Manage search schema, Query rules-add promoted results, Query spelling correction, Query suggestions, Query throttling | Yes | No | Yes | Yes | Yes | Yes |
| Continuous crawls, Deep links, Event-based relevancy, Expertise search, Graphical refiners, Hybrid search, Phonetic name matching, On-hover preview, Refiners, RESTful Query API/Query OM, Search results sorting, Search vertical: "Conversations", Search vertical: "People", "This List" searches | Yes | Yes | Yes | Yes | Yes | Yes |
| Query rules-advanced actions, Search vertical: "Video" | No | No | No | No | Yes | No |
| Ranking models | No^5^ | No | No | No^5^ | No^5^ | No^5^ |
| Result sources | Yes | Yes | Yes | No | No | No |
| Custom entity extraction, Extensible content processing, On-premises search index, Search connector framework | No | No | No | No | No | No |
| **Sites features** |  |  |  |  |  |  |
| Connections to Microsoft Office clients, Cross-browser support, Governance, Large list scalability and management, Permissions management | Yes | Yes | Yes | Yes | Yes | Yes |
| Hybrid app launcher, Hybrid OneDrive Business, and sites | Yes | Yes | Yes | Yes | Yes | Yes^15^ |
| Mobile connectivity | No | Yes^13^ | Yes^12^ | Yes^12^ | Yes^12^ | Yes^12^ |
| Multilingual user interface | Yes^13^ | Yes^13^ | Yes^13^ | Yes^13^ | Yes^13^ | Yes^13^ |
| Change the look, My Tasks, Out-Of-The-Box (OOTB) web parts, Project functionality for team sites, Project site template, Project Summary web part, Project workspace, SharePoint lists, SharePoint ribbon, Document libraries, Task list, Team site: Drag & drop, Team notebook, Team site: Simplified access, Site designs, Site themes (change the look, Work Management Service | Yes | No | Yes | Yes | Yes | Yes |
| Variations | Yes | No | Yes | Yes | Yes | No |
| Custom managed paths, Site usage page | No | No | No | No | No | No |
| **Social features** |  |  |  |  |  |  |
| Newsfeed | Yes | No | Yes | Yes | Yes | No |
| OneDrive for Business | Yes | Yes | Yes | Yes | Yes | Yes^2^ |
| Tasks integrated with Outlook | Yes | Yes | Yes | Yes | Yes | No |
| Ask Me About, Personal blogs, Communities reputation, badging, and moderation, Community, Company feed, Document conversations with Viva Engage, Follow, Microblogging, One-click sharing, People, sites, document recommendations, Personal site, Photos, and presence, Profile, Ratings, Shared with Me, Site feed (classic team site using SharePoint social), Tag profiles, Trending tags, Wikis, Viva Engage | No | No | No | No | No | No |
| **Add-ons** |  |  |  |  |  |  |
| Additional storage, Azure provisioned apps: Access services^3^, Azure provisioned apps: Custom code in Azure Lightweight Web Role (LWR) | Yes | No | Yes | Yes | Yes | Yes |

^1^ To use folder sync, you must have Office 2013 or later (Standard or Professional edition) or a subscription that includes Office applications. Office 365 Business Essentials, Office 365 Enterprise E1, and Office 365 Education plans don't include subscriptions to Office desktop applications. However, you can use folder sync if you have Office 2013 or later installed and subscribe to one of these plans.^2^ OneDrive for Business functionality is limited in kiosk accounts. Kiosk customers can use the OneDrive for Business folder sync client application to sync team site document libraries with a shared computer and access documents offline. But kiosk accounts don't include a OneDrive for Business Personal Site, so they don't benefit from a OneDrive for Business personal library with 1 TB of online storage.^3^ Access 2010 isn't supported.^4^ Because Kiosk users can't be administrators, tenants with Kiosk users need at least one Enterprise user to access the admin center.^5^ SharePoint Online customers need to download and install the free Rank Model Tuning App in order to create and customize ranking models.^6^ When you use eDiscovery features, the licensing requirement for a plan that permits that feature applies to all end users that are part of the eDiscovery action (Search, Hold, Export).^7^ Authenticated SharePoint Online users can access private site collections with faceted navigation.^8^ Kiosk users can't create Office documents using live tiles. To create a document, kiosk users must do so from a SharePoint Online site by selecting **New** and then selecting a file type - Word document, Excel workbook, PowerPoint presentation, OneNote notebook, or Excel survey - from the **Create a new file menu**.^9^ Some providers might be blocked in your country/region.^10^ Sharing a document, library, or site by email with someone outside of your organization. Administrators do have the ability to turn it on, but would get a warning message indicating that it could make shared files accessible outside of your country/region. Users who attempt to share with someone outside of the organization receive the same warning message.^11^ OneDrive for Business functionality is limited in kiosk accounts. Kiosk customers can use the OneDrive for Business folder sync client application to sync team site document libraries with a shared computer and access documents offline. But kiosk accounts don't include a OneDrive for Business Personal Site, so they don't benefit from a OneDrive for Business personal library with 1 TB or 5 TB of online storage.^12^ You can view documents in any Mobile browser. You need to install the Office Mobile app to edit documents. Office Mobile is currently available for Windows phones and tablets, Android phones and tablets, iPhone, and iPad.^13^ Help is available only in Simplified Chinese and English.^14^ Visio for the web consumption (view capability) is available for free. Visio for the web create and edit capabilities require a license. For more information about Visio for the web, see the [Visio for the web service description](/en-us/office365/servicedescriptions/visio-online-service-description/visio-online-service-description).^15^ K1 users can access SharePoint Server in a hybrid setup, but Office 365 K1 doesn't include CAL rights to access the server; these rights must be purchased separately.

## Learn more

For more information about Office 365 operated by 21Vianet, check out the following resources:

- [Service availability within each plan](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-operated-by-21vianet#service-availability-within-each-plan)
- [System requirements](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-operated-by-21vianet#system-requirements)
- **Microsoft Purview:** for 21Vianet see [Microsoft Purview Compliance Portal availability in Office 365 operated by 21Vianet](/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-operated-by-21vianet#microsoft-purview-compliance-portal-availability-in-office-365-operated-by-21vianet).
- **System requirements:** For system requirements for Office 365, see [System requirements for Office](https://www.microsoft.com/microsoft-365/microsoft-365-and-office-resources?rtc=1) on the [office.com](https://www.office.com/) products site.
- **Licensing terms:** For licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/).
- **Messaging:** To stay informed of upcoming changes, including new and changed features, planned maintenance, or other important announcements, visit the Message Center. For more information, see [Message center](/en-us/microsoft-365/admin/manage/message-center).
- **Accessibility:** Microsoft remains committed to the security of your data and the [accessibility](https://www.microsoft.com/trust-center/compliance/accessibility) of our services. For more information, see the [Microsoft Trust Center](https://www.microsoft.com/trust-center) and the [Office Accessibility Center](https://support.office.com/article/ecab0fcf-d143-4fe8-a2ff-6cd596bddc6d).

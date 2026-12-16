---
source: https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "211s5MsoBcku5KWPM5j+OSSq91M="
last_modified: Fri, 04 Dec 2026 02:49:30 GMT
learn_updated_at: 2026-10-07T20:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits
sha256: 0ad0e8e272514f971a4c76e45da4cf3aa09a60c40cab788f324cabb54b68283d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# SharePoint limits - Service Descriptions

Learn about the service limits in SharePoint for Microsoft 365.

## Limits by plan

| Plan Category | Microsoft 365 Business (Basic, Standard, Premium) Teams Essentials, (MSA & Microsoft Entra ID)^6^ | Microsoft 365 Enterprise (E3, E5, A3, A5, G3, G5) | Office 365 (E1, E3, E5, A1, A3, A5, G1, G3, G5) | Microsoft 365 F1/F3, Office 365 F3 | SharePoint Plan 1 or 2 |
| --- | --- | --- | --- | --- | --- |
| Included in Microsoft 365/Office 365 | Yes | Yes | Yes | Yes | No |
| Standalone Option | No | No | No | No | Yes |
| Total storage per organization^1,2,4,7,8,9^ | 1 TB + 10GB per license purchased^3^ | 1 TB + 10GB per license purchased^3^ | 1 TB + 10GB per license purchased^3^ | 1TB^3^ | 1 TB + 10GB per license purchased^3^ |
| Max storage per site (site collection) | 25 TB | 25 TB | 25 TB | 25 TB | 25 TB |
| Sites (site collection) per organization | 2 million^5^ | 2 million^5^ | 2 million^5^ | 2 million^5^ | 2 million^5^ |
| Number of licensed users | Up to 300 Designed for SMB | 1-500,000^5^Enterprise-grade features | 1-500,000^5^Legacy plans | 1-500,000^5^Frontline workers | 1-500,000^5^Standalone SharePoint Online plans |
| Extra storage | 1 GB^3^Increments per tenant | 1GB^3^ | 1GB^3^ | 1GB^3^ | 1GB^3^ |

^1^[Learn how to find the total and available storage for your organization](/en-us/sharepoint/manage-site-collection-storage-limits). You can purchase an unlimited amount of more SharePoint storage. See [Add storage space for your subscription](/en-us/office365/admin/subscriptions-and-billing/add-storage-space). ^2^ We recommend monitoring the sites Recycle Bin and emptying it regularly. The storage space it uses is part of the organization's total storage limit. ^3^ If you have a Microsoft 365 subscription and an Office 365 Extra File Storage add-on, the storage amounts are added. OneDrive standalone plans will contribute to 0.50 GB per license to tenant limits. SharePoint storage is calculated in binary Gigabytes (GB), where 1 GB = 2^30 bytes. ^4^ Not including the OneDrive created for each licensed user. ^5^ If you have more than 500,000 users, contact a Microsoft representative. ^6^ Microsoft Teams Essentials: 10-GB storage is available per user. For more information regarding Teams Essentials (compared with Microsoft 365 Business Basics), see [Microsoft Teams Essentials QuickStart guide for small businesses - Microsoft Teams | Microsoft Docs](/en-us/MicrosoftTeams/get-started-with-teams-essentials). ^7^ Storage allocations in Education tenants might be limited. Please see [Office 365 Education service description](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-education) for details. ^8^ The total storage for your tenant isn't unlimited. It's the sum of the base storage allocation plus the additional storage provided by each user. For example, if your plan includes a base storage of 1 TB and you have 100 users, your storage would be 2 TB (1 TB base + 1 TB from users). If your tenant continues to operate above your storage limits, you are at a risk of your environment being put into ‘read-only’ mode. This means that users may be unable to add or modify content until storage usage is reduced or additional capacity is purchased. ^9^ If your tenant is placed in read-only mode, you can restore editing by reducing storage usage, purchasing additional SharePoint storage, or purchasing eligible licenses. If you’ve completed a purchase and Confirm purchase is available, select it to temporarily remove read-only mode for up to 14 days while the new capacity is applied. Confirm purchase can be used only once in a 365-day period. For more information, please see [Add more OneDrive and SharePoint storage to your Microsoft 365 subscription](/en-us/microsoft-365/commerce/add-storage-space).

## Service limits for all plans

### File size and file path length

- **250 GB - File upload limit.** Applies to each individual file uploaded to Microsoft Teams Files tab, SharePoint document libraries, OneDrive folders, and Viva Engage conversations.
- **250 MB - File attached to a list item.** Applies to Microsoft Lists and SharePoint lists - both based on same lists platform.
- **20 GB - ZIP downloads.** Applies to the autogenerated ZIP when downloading multiple files.
- The entire decoded file path, including the file name, can't contain more than 400 characters for OneDrive, OneDrive for work or school and SharePoint in Microsoft 365. The limit applies to the combination of the folder path and file name after decoding. For more information, go to [File name and path lengths](https://support.microsoft.com/office/restrictions-and-limitations-in-onedrive-and-sharepoint-64883a5d-228e-48f5-b3d2-eb39e07630fa#filenamepathlengths).

To learn more about restrictions and limits when using the new OneDrive sync app (OneDrive.exe), see [Invalid file names and file types](https://support.office.com/article/64883a5d-228e-48f5-b3d2-eb39e07630fa).

### Items in lists and libraries

A list can have up to 30 million items and a library can have up to 30 million files and folders. When a list, library, or folder contains more than 100,000 items, you can't break permissions inheritance on the list, library, or folder. You also can't reinherit permissions on it. However, you can still break inheritance on the individual items within that list, library, or folder, up to the maximum number of unique permissions in the list or library (see the next section). To learn more about other restrictions for viewing large lists, see [Manage large lists and libraries in Office 365](https://support.office.com/article/b4038448-ec0e-49b7-b853-679d3d8fb784).

### Lists and libraries

2,000 lists and libraries combined per site collection.

### Subsites

2,000 per site (site collection). We recommend creating sites and organizing them into hubs instead of creating subsites. If you do use subsites, we recommend limiting their number (especially on heavily trafficked sites). In addition, all navigation types (site, hub, global, and footer) are limited to 500 child links at each level. Extra nodes added after the limit has been reached will receive an error.

Note

Your organization is limited to 2,000 hub sites. You might not need a hub site for every function and it's important to do some planning before you create hubs. For more information, see [Planning your SharePoint hub sites](/en-us/sharepoint/planning-hub-sites).

### Users

2 million per site collection.

Note

There's no distinct limit to the number of guests you can invite to SharePoint sites. For more information about external sharing, see [External sharing overview](/en-us/sharepoint/external-sharing-overview).

### SharePoint groups

A user can belong to 5,000 groups per site (site collection), and each group can have up to 5,000 users. You can have up to 10,000 groups per site (site collection).

Note

For Microsoft Entra group limits, see [Microsoft Entra service limits and restrictions](/en-us/azure/active-directory/users-groups-roles/directory-service-limits-restrictions) as such limits can impact public and private group sites membership management.

### Unique security scopes per list or library

The supported limit of unique permissions for items in a list or library is 50,000. However, the recommended general limit is 5,000.

### Versions

50,000 major versions and 511 minor versions.

### SharePoint hosted applications

20,000 instances per organization.

### SharePoint workflow

SharePoint 2013 workflows can run in perpetuity by design if there's no end condition or explicit stop action.

### Visio and Project Online Plans

Visio Plan 2 and Project Plan 3/5 rely on SharePoint for backend file storage and collaboration. While they don’t significantly increase tenant storage like E3/E5 licenses, they do:

- Enable access to SharePoint-hosted content.
- Contribute approximately 10 GB per license to the SharePoint tenant pool.
- Consume storage through usage (e.g., diagrams, project files in SPO libraries).

### Dynamics 365 Subscriptions

D365 licenses (Sales, Customer Engagement, Finance & Operations) primarily contribute to Dataverse storage, not SharePoint:

- Dataverse entitlements include Database, File, and Log storage.
- Sales and CE may integrate with SharePoint for document storage, which counts against the SharePoint pool.
- Finance & Operations uses its own storage model and doesn't directly impact SharePoint.

### Managed metadata

1 million total terms, having a total of 2 million term labels and 1 million term properties (these limits are for global & site-level terms combined). 1,000 global term sets and 1,000 global groups.

Recommendation is to have at maximum of 50 Terms as Default on MMD Column. While it can be observed that the form allows more than 50 Terms to be set as default and also tags them against new list item or document, it isn't guaranteed that downstream experiences (like Search) to work if more than the recommended limit is configured.

### Overall site metadata

1000 GB per site (metadata rarely reaches this size).

### Hold limits

Holds include eDiscovery case holds and Microsoft 365 retention policies for SharePoint and OneDrive. These count towards the 10,000 per tenant maximum for compliancy policies that also include policies for Microsoft Purview Data Loss Prevention, Microsoft Purview Information Barriers, and sensitivity labels.

Maximum number of holds supported:

- SharePoint or OneDrive (all sites automatically included): 13
- SharePoint or OneDrive (specific locations included or excluded): 2,600

### Sync

- For optimum performance, we recommend **syncing** no more than 300,000 files in a single OneDrive or team site library.
- Additionally, relevant to OneDrive Sync, the same performance issues can occur if you have 300,000 items or more across all libraries you're **syncing**, even if you aren't syncing all items in those libraries. The 300K file “soft” limit for OneDrive Sync also applies to shortcut folders. For more information, see [Restrictions and limitations in OneDrive and SharePoint (microsoft.com)](https://support.microsoft.com/en-us/office/restrictions-and-limitations-in-onedrive-and-sharepoint-64883a5d-228e-48f5-b3d2-eb39e07630fa?ui=en-us&amp;rs=en-us&amp;ad=us#numberitemscanbesynced).

### Moving and copying across sites and containers

Total File Size: No more than 100 GB total file size Number of Files: No more than 30,000 files Specific Settings or Configurations:

- OneNote Files: 2 GB limit
- Cross-Geo Copy or Move: 15 GB file size limit^1^

If you're experiencing issues with moving or copying files across SharePoint sites or SharePoint Embedded containers might still be due to specific settings or configurations in your organization's SharePoint environment. It's advisable to check with your SharePoint admin or SharePoint Embedded admin for more details.

^1^ Limit increases may be based on tenant configurations or updates. Check with your organization to verify higher file size limits.

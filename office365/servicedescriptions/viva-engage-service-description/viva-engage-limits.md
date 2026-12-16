---
source: https://learn.microsoft.com/office365/servicedescriptions/viva-engage-service-description/viva-engage-limits
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "+qkQnHeVqJhUIlDzw0YRX5fN6Jw="
last_modified: Sat, 05 Dec 2026 08:34:18 GMT
learn_updated_at: 2026-12-02T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/viva-engage-service-description/viva-engage-limits
sha256: 059b1426d5d2f618f3a965805c2f53c1010d7a564ce7231261e7b6a6c184f672
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Limits in Yammer - Service Descriptions

[![Banner that states Yammer is evolving into Viva Engage.](../media/viva-banner-3.jpg)](/en-us/viva/engage/overview)

Learn about the service limits in Yammer for Microsoft 365.

## Network limits

| Feature | Details |
| --- | --- |
| Native Mode | [Native mode](/en-us/yammer/configure-your-yammer-network/overview-native-mode) is recommended for the best support over the long term. Yammer networks in Microsoft 365 Native mode have different features than legacy Yammer networks. |
| Bulk Update for Network Admins | Bulk updates to users are supported for non-Native Mode networks of 2000 users or less. |
| Home Networks | Home networks can’t be deleted and recreated. |

## File limits

| Feature | Details |
| --- | --- |
| Maximum file size and storage | Migrating to Microsoft 365 Native Mode for Yammer is recommended to ensure all files are stored in SharePoint Online. For Yammer files stored in SharePoint: <br>- The maximum size for a single file attachment is 15 gigabytes (GB).<br>- There are no dimension limitations for images, but the SharePoint maximum size settings in your organization apply.<br>- Any file type can be added, but preview and editing are limited to certain file types.<br><br>[SharePoint limits](/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits) apply to Microsoft 365 [connected communities](/en-us/yammer/manage-yammer-groups/yammer-and-office-365-groups) in Yammer. For files stored in Yammer file storage: <br>- The maximum size for a single file attachment is 5 gigabytes (GB) for Yammer Enterprise networks and 100 megabytes (MB) for Yammer Basic networks.<br>- The maximum dimensions are 7,680 pixels wide and 4,320 pixels high, and the maximum image size is 10 megabytes (MB).<br><br>For more information on image use, including templates and dimensions for cover photos, see [Yammer Adoption Resources](https://adoption.microsoft.com/yammer/). |
| Number of file attachments per post | Each post can have a maximum of 100 files. |
| Supported video formats | The following video types are supported for inline playback: .wmv, .avi, .mpeg, .3gp, .flv, .mov, .mp4, .mpg, .ogm, .mkv, .ogv, and .ogg. Yammer uses Azure Media Services to display videos uploaded in Yammer. |
| Inline video playback | Microsoft Stream, SharePoint Online, YouTube, and Vimeo are supported for inline playback. |
| Guest access | Microsoft 365 Native Mode for Yammer is required for full guest support. Legacy network-level guests may experience file access issues. |
| Link previews (Open Graph objects) | Links to internal systems that can’t be publicly resolved, or requiring authentication won't display valid previews because metadata can’t be extracted. |
| Stories File Upload | 3 minute video |
| Storyline Attachments | The limit is associated with the type of file uploaded to a person's storyline, for example images 5GB and other attachments 15GB. |

## Yammer live event limits

| Feature | Details |
| --- | --- |
| Number of live event viewers | Currently, the limit is 10,000 participants. For events of a higher size, work through the [Live Events Assistance Program](https://resources.techcommunity.microsoft.com/live-events/assistance/). |
| Live event creation permissions | Permission to create live events in Stream is required. Community admins in Yammer can create or schedule live events. |
| Guest access | Members of your canonical network can create or attend live events in Yammer. |
| Closed captioning | Closed captions aren't available for live events in Yammer. A future update will add support for closed captions. |
| Duration of event | 4 hours |
| Concurrent live events running in Microsoft 365 or Office 365 organization | 50 events per tenant |
| Limit of presenters? | 100 presenters |

For more limits regarding Microsoft Teams live events and meetings, see [Teams Live Events](/en-us/microsoftteams/limits-specifications-teams#teams-live-events).

## Yammer community limits

| Feature | Details |
| --- | --- |
| Number of members in a community | Varies based on whether community is [connected to a Microsoft 365 group](/en-us/yammer/manage-yammer-groups/yammer-and-office-365-groups), is a [dynamic community](/en-us/yammer/manage-yammer-groups/create-a-dynamic-group), or is the [All Company](/en-us/yammer/manage-yammer-groups/yammer-all-company-yammer-community) community. Dynamic community membership limit: 500K |
| Number of communities you can be a member | 7,000 communities in total. However, we recommend the users to be a member of 200 or less **private** communities, else the performance will be impacted. |
| Number of updates via Address book import to add multiple users at once | 200 community member per batch upload. |
| Limit of dynamic communities | No limit |
| Number of admins per community | In native mode, admins can set a minimum. Non-native mode networks have a limit of 100 admins per community. |
| Number of network admins | Varies depending on Native mode configuration. No limit of network admins. |
| Connected Communities and Microsoft Entra ID Sync | Latency with sync may occur with a community membership over 100K. |
| Members in All Company | Includes all users in the tenant. |
| Number of Official Communities | No limit |
| Number of favorites communities | 10 |
| Community name character limit | Depends on the naming convention of the network. Maximum 255 characters including any prefix. |
| Community description character limit | 150 characters |
| Community info length | No character limit (up to 1 GB) |
| Limit of pinned resources | No limit |
| Limit of related communities | No limit for normal communities but best practices are 3-5 related communities. Related communities aren't available for All Company. |
| Limit on pending members for private communities | No limit. |
| Limits on community management in Native Mode | Connected groups should be managed using tools designed to update Microsoft 365 groups, including the Microsoft 365 admin portal, Microsoft Entra admin center, and the Azure AD PowerShell module. |
| Post by email | No limit |

## Yammer messaging limitations

| Feature | Details |
| --- | --- |
| Character limit per message | 10K character limit |
| Deleting conversations | Deleting an entire thread requires all messages to be deleted. Deleting the conversation starter will promote the first reply to become the thread starter. Network admins can delete messages from any conversation thread if [Private Content Mode](/en-us/yammer/manage-security-and-compliance/monitor-private-content) is enabled. Community admins can delete messages in the community they administer. Original author can only delete their own posts. |
| Message limit per conversation thread | A conversation can have up to 10,000 posts. |
| Link Previews (Open Graph metadata) | - Previews of link content can only be generated for public content and some supported Microsoft 365 resources.<br>- Preview generation depends on successful metadata extraction at the time of posting which can vary based on the availability of the site being linked to.<br>- Links to systems inside the organizations firewall or requiring authentication aren't supported.<br>- Link preview metadata may not be updated after the first usage of the link within the network. |
| Private content mode | Verified admins can’t access private content by default. Private content mode must be enabled to access private messages and private communities. |
| Nested Replies and legacy threads | Legacy threads will allow creation of new nested replies. The older ‘in reply to’ messages would stay as top level comments, for now. |

## External Network limits

| Feature | Details |
| --- | --- |
| External Networks | Limitation of 5 external networks that an administrator can create if those 5 external networks have a single member (usually, that one member is the network’s creator).  If there is at least one other user in an external network, it doesn’t count towards that limit. |
| Files | Files are stored in Yammer storage and aren't accessible through SharePoint. |
| Communities | Communities aren't connected to Microsoft 365 Groups. |
| Native Mode | [Native mode features and restrictions](/en-us/yammer/configure-your-yammer-network/overview-native-mode) don't apply to external networks. |

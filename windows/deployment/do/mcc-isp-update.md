---
source: https://learn.microsoft.com/windows/deployment/do/mcc-isp-update
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZZA6zZL49Lo6m1bA4v6DV0lWQyk="
last_modified: Sat, 05 Dec 2026 09:00:02 GMT
learn_updated_at: 2025-10-01T02:59:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/mcc-isp-update
sha256: 235267bfe5fd5bc4ab7dd3ba923f34af09a83bd25f4833fbc40d73c0863e9bbc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Update or uninstall your cache node

This article details how to update or uninstall your cache node.

## Update cache node

Microsoft will release updates for Microsoft Connected Cache periodically to improve performance, functionality, and security. Updates won't require any action from the customer. Instead, when an update is available, your cache node will automatically update during low traffic hours with minimal to no impact to your end customers.

To view which version your cache nodes are currently on, navigate to the **Cache nodes** tab to view the versions in the list view.

## Uninstall cache node

There are two main steps required to uninstall your cache node:

1. Remove your cache node from Azure portal
2. Run the uninstall script to cleanly remove Microsoft Connected Cache from your server

You must complete both steps to ensure a clean uninstall of your cache node.

### Remove your cache node from Azure portal

Within the [Azure portal](https://www.portal.azure.com), navigate to **Cache Nodes**, then select the cache node you wish to delete. Once selected, select **Delete** on the top bar to remove this cache node from your account.

### Run the uninstall script to cleanly remove Microsoft Connected Cache from your server

In the installer zip file, you'll find the file **uninstallmcc.sh**. This script uninstalls Microsoft Connected Cache and all the related components. Only run it if you're facing issues with Microsoft Connected Cache installation.

The **uninstallmcc.sh** script removes the following components:

- IoT Edge
- Edge Agent
- Edge Hub
- Connected Cache
- Moby CLI
- Moby engine

To run the script, use the following commands:

```bash
sudo chmod +x uninstallmcc.sh
sudo ./uninstallmcc.sh

```

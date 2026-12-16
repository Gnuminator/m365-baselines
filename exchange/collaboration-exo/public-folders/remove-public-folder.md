---
source: https://learn.microsoft.com/exchange/collaboration-exo/public-folders/remove-public-folder
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "X2SlSSYAH/tUscyuajHUzCSAGYs="
last_modified: Wed, 09 Dec 2026 23:06:47 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/collaboration-exo/public-folders/remove-public-folder
sha256: 8c84467e7f78e18c2553e93e7305f954ac2d377e67463aea07477bd7e23d1e29
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remove a public folder in Exchange Online

You may need to remove public folders that are no longer being used in your organization. To help determine which public folders should be removed, see [View statistics for public folders and public folder items](view-public-folder-statistics).

## What do you need to know before you begin?

- Estimated time to complete: 5 minutes.
- You need to be assigned permissions before you can perform this procedure or procedures. To see what permissions you need, see the "Public folders" entry in the [Feature permissions in Exchange Online](../../permissions-exo/feature-permissions) topic.
- You can't delete a mail-enabled public folder. Before you can delete it, you must first disable email for the public folder. For more information, see [Mail-enable or mail-disable a public folder](enable-or-disable-mail-for-public-folder).
- For information about keyboard shortcuts that may apply to the procedures in this topic, see [Keyboard shortcuts for the Exchange admin center](../../accessibility/keyboard-shortcuts-in-admin-center).

## Use the EAC to remove a public folder

1. Go to **Public folders** &gt; **Public folders**.
2. In the list view, select the public folder you want to delete. You can click **Open a public folder**![](../../exchangeonline/media/openafolder.jpg) to open the subfolders of that folder, where you can click to select a specific subfolder to remove.

    To delete a folder or subfolder, select the checkbox of the intended folder and click **Delete**![Delete icon.](../../exchangeonline/media/itpro_eac_deleteicon.gif). If you click the underlined name of the folder, the **Delete** option won't be available to select.

    ![Screenshot that shows openapublicfolder](../../exchangeonline/media/publicfolders.png)
3. A warning message displays asking if you're sure you want to delete the public folder. Click **Confirm** to continue.

## Use Exchange Online PowerShell to delete a public folder

This example deletes the public folder Help Desk\Resolved. This command assumes that the Resolved public folder doesn't have any subfolders.

```PowerShell
Remove-PublicFolder -Identity "\Help Desk\Resolved"
```

This example tests the previous command without making any modifications.

```PowerShell
Remove-PublicFolder -Identity "\HelpDesk\Resolved" -WhatIf
```

This example removes the public folder Marketing and all its subfolders because the command runs recursively.

```PowerShell
Remove-PublicFolder -Identity "\Marketing" -Recurse:$True
```

For detailed syntax and parameter information, see [Remove-PublicFolder](/en-us/powershell/module/exchangepowershell/remove-publicfolder).

---
source: https://learn.microsoft.com/sharepoint/governance/configure-the-maximum-number-of-co-authoring-authors
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "If9Vk2sWJ2BRxV0JSuXccRDlb2A="
last_modified: Fri, 04 Dec 2026 19:27:16 GMT
learn_updated_at: 2025-11-12T09:56:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/governance/configure-the-maximum-number-of-co-authoring-authors
sha256: 98385e58e05876831082765159472b9380a9cfb3848c876e42bd702c66b96448
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the maximum number of co-authoring authors in SharePoint Server - SharePoint Server

**APPLIES TO:**![yes-img-13](../sharepointserver/media/yes.png)2013 ![yes-img-16](../sharepointserver/media/yes.png)2016 ![yes-img-19](../sharepointserver/media/yes.png)2019 ![yes-img-se](../sharepointserver/media/yes.png)Subscription Edition ![no-img-sop](../sharepointserver/media/no.png)SharePoint in Microsoft 365

The CoauthoringMaxAuthors property lets you specify the maximum number of users who can co-author a Word document or PowerPoint presentation at the same time in SharePoint Server 2013. This article describes how to configure the CoauthoringMaxAuthors property by using Microsoft PowerShell.

## Configure the maximum number of co-authoring authors for SharePoint 2013

You can limit the number of users who can co-author a document at the same time by setting the CoauthoringMaxAuthors property. This property only applies to Word 2010, Word 2013, Word Web App, PowerPoint 2010, PowerPoint 2013, and PowerPoint Web App documents. There's no upper limit to the number of users who can co-author OneNote notebooks.

**To configure the maximum number of co-authoring users for Word documents and PowerPoint presentations by using Windows PowerShell (save as script and run script)**

1. Verify that you have the following memberships:

- **securityadmin** fixed server role on the SQL Server instance.
- **db\_owner** fixed database role on all databases that are to be updated.
- Administrators group on the server on which you're running PowerShell cmdlets.

    An administrator can use the **Add-SPShellAdmin** cmdlet to grant permissions to use SharePoint Server 2013 cmdlets.

    Note

    If you don't have permissions, contact your Setup administrator or SQL Server administrator to request permissions. For more information about PowerShell permissions, see Permissions and [Add-SPShellAdmin](/en-us/powershell/module/sharepoint-server/Add-SPShellAdmin?view=sharepoint-ps&amp;preserve-view=true).

1. Paste the following code into a text editor, such as Notepad:

```
$siteurl = "<ServerName>"
$mysite=new-object Microsoft.SharePoint.SPSite($siteurl)
$mysite.WebApplication.WebService.CoauthoringMaxAuthors = <MaxAuthors>
$mysite.WebApplication.WebService.Update()
```

1. Replace:

- *&lt;ServerName&gt;* with the name of the server.
- *&lt;MaxAuthors&gt;* with the maximum number of authors to allow.

1. Save the file and add the .ps1 extension, such as SuggestedNameOfFile.ps1.

    Note

    You can use a different file name, but you must save the file as an ANSI-encoded text file whose extension is .ps1.
2. Start the SharePoint 2013 Management Shell as Administrator.

    For more information about how to interact with Windows Server 2012, see [Common Management Tasks and Navigation in Windows Server 2012](/en-us/previous-versions/windows/it-pro/windows-server-2012-R2-and-2012/hh831491%28v=ws.11%29).
3. Change to the directory to which you saved the file.
4. At the PowerShell command prompt, type the following command: ./SuggestedFileName.ps1

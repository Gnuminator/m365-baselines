---
source: https://learn.microsoft.com/sharepoint/governance/configure-the-co-authoring-versioning-period
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "S57R0vWicta9z3yd3iRLD+5BE7U="
last_modified: Fri, 04 Dec 2026 19:27:16 GMT
learn_updated_at: 2025-03-31T15:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/governance/configure-the-co-authoring-versioning-period
sha256: 36e3b04e22a428fe428eeee69f4d8ebb984e9e78a155b4ad05531c132d74a7da
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the co-authoring versioning period in SharePoint Server - SharePoint Server

**APPLIES TO:**![yes-img-13](../sharepointserver/media/yes.png)2013 ![yes-img-16](../sharepointserver/media/yes.png)2016 ![yes-img-19](../sharepointserver/media/yes.png)2019 ![yes-img-se](../sharepointserver/media/yes.png)Subscription Edition ![no-img-sop](../sharepointserver/media/no.png)SharePoint in Microsoft 365

The CoauthoringVersionPeriod property specifies, in minutes, how often SharePoint stores a version of a document that is being edited. This article describes how to use Microsoft PowerShell to configure the CoauthoringVersionPeriod property. For more information about document library versioning, see [Configure versioning for co-authoring in SharePoint 2013](configure-versioning-for-co-authoring).

## Configure the co-authoring versioning period in SharePoint Server 2013

When versioning is turned on, SharePoint Server 2013 takes periodic snapshots of documents, saving them for later reference. This information can provide an edit trail that may be useful for seeing who changed a document, rolling back to an earlier version, or for compliance reasons.

You can configure the CoauthoringVersionPeriod property by using the Microsoft PowerShell. If the value is set to 0, SharePoint Server 2013 captures every change made by a new user in a different version of the document. If the value is set to a very large number, SharePoint Server 2013 creates one version for the whole editing session. This latter behavior matches the behavior of files that are not co-authored and files that were created in earlier versions of SharePoint Server 2013 or SharePoint Foundation.

**To configure the co-authoring versioning period by using Windows PowerShell (save as script and run script)**

1. Verify that you have the following memberships:

- **securityadmin** fixed server role on the SQL Server instance.
- **db\_owner** fixed database role on all databases that are to be updated.
- Administrators group on the server on which you are running PowerShell cmdlets.

    An administrator can use the **Add-SPShellAdmin** cmdlet to grant permissions to use SharePoint Server 2013 cmdlets.

    Note

    If you do not have permissions, contact your Setup administrator or SQL Server administrator to request permissions. For additional information about PowerShell permissions, see Permissions and [Add-SPShellAdmin](/en-us/powershell/module/sharepoint-server/Add-SPShellAdmin?view=sharepoint-ps&amp;preserve-view=true).

1. Paste the following code into a text editor, such as Notepad:

```
$siteurl ="<ServerName>"
$mysite=new-object Microsoft.SharePoint.SPSite($siteurl)
$mysite.WebApplication.WebService.CoauthoringVersionPeriod = <Time>
$mysite.WebApplication.WebService.Update()
```

1. Specify the following parameters:

    **Parameters to configure the co-authoring versioning period**

| **Parameter** | **Value** |
| --- | --- |
| *ServerName* | Server name |
| *Time* | Number in minutes |

1. Save the file and add the .ps1 extension, such as SuggestedNameOfFile.ps1.

    Note

    You can use a different file name, but you must save the file as an ANSI-encoded text file whose extension is .ps1.
2. Start the SharePoint 2013 Management Shell as Administrator.
3. Change to the directory to which you saved the file.
4. At the PowerShell command prompt, type the following command:

```
./SuggestedFileName.ps1
```

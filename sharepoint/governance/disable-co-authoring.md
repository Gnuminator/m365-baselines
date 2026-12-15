---
source: https://learn.microsoft.com/sharepoint/governance/disable-co-authoring
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "DRvgGDzVMt5z0xGzVbjJk/EcwRs="
last_modified: Fri, 04 Dec 2026 19:27:17 GMT
learn_updated_at: 2025-03-31T15:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/governance/disable-co-authoring
sha256: db22cb9e0bd6aa54143683978b0584ab9694546e19c3ad9bc77f5d2c38e65103
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Disable co-authoring in SharePoint Server - SharePoint Server

**APPLIES TO:**![yes-img-13](../sharepointserver/media/yes.png)2013 ![yes-img-16](../sharepointserver/media/yes.png)2016 ![yes-img-19](../sharepointserver/media/yes.png)2019 ![yes-img-se](../sharepointserver/media/yes.png)Subscription Edition ![no-img-sop](../sharepointserver/media/no.png)SharePoint in Microsoft 365

Co-authoring in SharePoint Server allows multiple users to work on a document, at any time, without interfering with each other's changes. Although co-authoring is scalable and efficient, some organizations that have hardware limitations may want to turn off co-authoring to minimize effects on server performance.

There are three ways to disable co-authoring:

- You can use Group Policy to disable co-authoring functionality on the client-side. For more information, see [Group Policy overview for Office 2013](/en-us/previous-versions/office/office-2013-resource-kit/cc179176%28v=office.15%29).
- You can use Microsoft PowerShell to set the DisableCoauthoring server property. This setting disables the co-authoring property for Word and PowerPoint documents on the server. This property applies to documents or presentations in Word 2010, Word 2013, Word Online, PowerPoint 2010, PowerPoint 2013, and PowerPoint Web App.
- You can enable the Require Check Out setting in a document library. This setting disables co-authoring in the document library. For more information, see [Configure Require Check Out in SharePoint Server 2013](configure-versioning-for-co-authoring#bkmk_req_co).

## Turn off co-authoring by using Group Policy

1. Start **Group Policy Management**.
2. In **Group Policy Management**, expand the Forest and Domain nodes for the domain where you want to set the policy, and then expand **Group Policy Objects**.
3. Choose (right-click) the Group Policy Object where your co-authoring settings are configured, and then choose **Edit**.
4. For Word 2013, expand **User Configuration**, **Administrative Templates**, **Microsoft Word 2013**, **Collaboration Settings**, **Co-authoring**, and then open (double-click) **Prevent Co-authoring**.

    For PowerPoint 2013, expand **User Configuration**, **Administrative Templates**, **Microsoft PowerPoint 2013**, **Collaboration Settings**, **Co-authoring**, and then choose **Prevent Co-authoring**.
5. In the **Prevent Co-authoring Properties** dialog, select **Enabled**, and then choose **OK**.

## Turn off co-authoring for Word documents and PowerPoint presentations at the web service level by using Windows PowerShell (save as script and run script)

1. Verify that you have the following memberships:

    - **securityadmin** fixed server role on the SQL Server instance.
    - **db\_owner** fixed database role on all databases that are to be updated.
    - Administrators group on the server on which you're running PowerShell cmdlets.

        An administrator can use the **Add-SPShellAdmin** cmdlet to grant permissions to use SharePoint Server cmdlets.

    Note

    If you do not have permissions, contact your Setup administrator or SQL Server administrator to request permissions. For more information about PowerShell permissions, see Permissions and [Add-SPShellAdmin](/en-us/powershell/module/sharepoint-server/Add-SPShellAdmin?view=sharepoint-ps&amp;preserve-view=true).
2. Paste the following code into a text editor, such as Notepad:

```
$siteurl = "<servername>"
$mysite=new-object Microsoft.SharePoint.SPSite($siteurl)
$mysite.WebApplication.WebService.DisableCoauthoring = $true;
$mysite.WebApplication.WebService.Update();
```

1. Specify the following parameter:

| **Parameter** | **Value** |
| --- | --- |
| *servername* | Server name |

1. Save the file and add the `.ps1` extension, such as SuggestedNameOfFile.ps1.

    Note

    You can use a different file name, but you must save the file as an ANSI-encoded text file whose extension is `.ps1.`
2. Start the SharePoint 2013 Management Shell as Administrator.
3. Change to the directory to which you saved the file.
4. At the PowerShell command prompt, type the following command:

```
./SuggestedFileName.ps1
```

## Turn off co-authoring for Word documents and PowerPoint presentations at the web application level by using Windows PowerShell (save as script and run script)

1. Verify that you have the following memberships:

    - **securityadmin** fixed server role on the SQL Server instance.
    - **db\_owner** fixed database role on all databases that are to be updated.
    - Administrators group on the server on which you're running PowerShell cmdlets.

        An administrator can use the **Add-SPShellAdmin** cmdlet to grant permissions to use SharePoint Server cmdlets.

    Note

    If you do not have permissions, contact your Setup administrator or SQL Server administrator to request permissions. For more information about PowerShell permissions, see Permissions and [Add-SPShellAdmin](/en-us/powershell/module/sharepoint-server/Add-SPShellAdmin?view=sharepoint-ps&amp;preserve-view=true).
2. Paste the following code into a text editor, such as Notepad:

```
$siteurl = "<servername>"
$mysite=new-object Microsoft.SharePoint.SPSite($siteurl)
$mysite.WebApplication.DisableCoauthoring = $true;
$mysite.WebApplication.Update();

```

1. Specify the following parameter:

| **Parameter** | **Value** |
| --- | --- |
| *servername* | Server name |

1. Save the file and add the `.ps1` extension, such as SuggestedNameOfFile.ps1.

    Note

    You can use a different file name, but you must save the file as an ANSI-encoded text file whose extension is `.ps1.`
2. Start the SharePoint 2013 Management Shell as Administrator.
3. Change to the directory to which you saved the file.
4. At the PowerShell command prompt, type the following command:

```
./SuggestedFileName.ps1
```

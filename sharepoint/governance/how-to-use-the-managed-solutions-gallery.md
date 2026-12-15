---
source: https://learn.microsoft.com/sharepoint/governance/how-to-use-the-managed-solutions-gallery
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "g/DaeYpLTn+Q476xmAfRI1hKkqw="
last_modified: Fri, 04 Dec 2026 19:27:18 GMT
learn_updated_at: 2025-03-31T15:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/governance/how-to-use-the-managed-solutions-gallery
sha256: 50e831084349ac8adefb89e1c8a2d697c674203e28bc0c1817a843ad0cd02bc4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to use the Managed Solutions Gallery - SharePoint Server

**APPLIES TO:**![yes-img-13](../sharepointserver/media/yes.png)2013 ![yes-img-16](../sharepointserver/media/yes.png)2016 ![yes-img-19](../sharepointserver/media/yes.png)2019 ![yes-img-se](../sharepointserver/media/yes.png)Subscription Edition ![no-img-sop](../sharepointserver/media/no.png)SharePoint in Microsoft 365

Learn how to use the Managed Solutions Gallery for code-based sandbox solutions in SharePoint Server 2013, SharePoint Server 2016, and SharePoint Server 2019.

If you want to govern the activation of code-based sandbox solutions, you can utilize the Managed Solutions Gallery. This gallery is a specialized site collection and document library that identifies trusted code-based sandbox solutions within a SharePoint web application. Administrators with permission to upload solutions to the Managed Solutions Gallery can use this tool to determine which effectively approve the solutions they want to allow to activate within the web application.

After an administrator uploads a solution to the Managed Solutions Gallery, site collection administrators can add and activate the solution using existing processes. Code-based sandbox solutions that are not in the Managed Solutions Gallery can't be activated by site collection administrators within the web application.

Important

When an InfoPath form that contains custom code is published in a web application with a Managed Solutions Gallery, the form no longer renders in a browser. It also creates a category of sandbox solution that cannot be approved using the Managed Solutions Gallery, so publishing fails and the form can no longer be rendered by InfoPath Forms Services.

## Overview

The Managed Solutions Gallery is a new feature in the September Public Update for code-based sandbox solutions which can be downloaded from here, [SharePoint Updates](/en-us/officeupdates/sharepoint-updates) https://go.microsoft.com/fwlink/?LinkID=827479

Note

The September Public Update includes the English-language version of the Managed Solutions Gallery. A future Public Update will include the Multi-language versions of the Managed Solutions Gallery.

Note

To initially setup and configure the Managed Solutions Gallery is only available by using the following Microsoft PowerShell cmdlets: [New-SPUserSolutionAllowList](/en-us/powershell/module/sharepoint-server/New-SPUserSolutionAllowList?view=sharepoint-ps&amp;preserve-view=true), [Enable-SPUserSolutionAllowList](/en-us/powershell/module/sharepoint-server/Enable-SPUserSolutionAllowList?view=sharepoint-ps&amp;preserve-view=true). To use these cmdlets you must use elevated administrator privileges, by using RunAs Administrator. &gt; Once the gallery is configured, it is treated as a document library (that is, SPList) and can be managed by using the user interface.

Before you can use the Managed Solutions Gallery, you must create a site collection on the Master Gallery, and then enable the functionality of the Managed Solutions Gallery.

**Create and enable the Managed Solutions Gallery**

1. Verify that you meet all of the following minimum requirements:

- You must have membership in the securityadmin fixed server role on the SQL Server instance
- You must have membership in the db\_owner fixed database role on all databases that are to be updated.
- You must be a member of the Administrators group on the server on which you are running the Microsoft PowerShell cmdlet.

    An administrator can use the [Add-SPShellAdmin](/en-us/powershell/module/sharepoint-server/Add-SPShellAdmin?view=sharepoint-ps&amp;preserve-view=true) cmdlet to grant permissions to use SharePoint Server cmdlets.

1. Start the SharePoint Management Shell.
2. At the PowerShell command prompt, type the following command to create the site collection in the Managed Solutions Gallery.

```
# Creates a site collection and the Managed Solutions Gallery
$managedSolutionsGallerySite = New-SPSite -Url "http://localhost/sites/allowlist" -Template "STS#0" -Name " Managed Solutions Gallery site collection" -OwnerAlias "contoso\admin" -OwnerEmail "admin@contoso.com"
```

```
$managedSolutionsGallery = New-SPUserSolutionAllowList -Site $managedSolutionsGallerySite -ListTitle "Managed Solutions Gallery"
```

1. At the PowerShell command prompt, type the following command to enable the functionality of the Managed Solutions Gallery.

```
# Enables the Managed Solutions Gallery functionality
Enable-SPUserSolutionAllowList
```

If you want to disable the functionality of the Managed Solutions Gallery, you can run the **Disable-SPUserSolutionAllowList** cmdlet.

## Transform your sandbox solutions to the SharePoint add-in model

We encourage customers that are considering moving away from the sandbox solution to the new SharePoint add-in model to review the considerations outlined here, [Sandbox solution transformation guidance - InfoPath](/en-us/sharepoint/dev/solution-guidance/sandbox-solution-transformation-guidance-infopath)

SharePoint Add-ins are self-contained extensions of SharePoint websites that you create, and that run without custom code on the SharePoint server. To learn more about Add-ins see, [SharePoint Add-ins](/en-us/sharepoint/dev/sp-add-ins/sharepoint-add-ins)

---
source: https://learn.microsoft.com/sharepoint/sites/configure-the-onedrive-for-business-modern-user-experience
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GeA4weKxpwRQhFqWU0qTGt+bXg8="
last_modified: Fri, 04 Dec 2026 15:16:49 GMT
learn_updated_at: 2025-09-01T14:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/sites/configure-the-onedrive-for-business-modern-user-experience
sha256: 83f32bfe3d3a0bd4986add16fd1d1ed6c56e2af528c532cccafca30eca2933dc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the OneDrive modern user experience - SharePoint Server

**APPLIES TO:**![no-img-13](../sharepointserver/media/no.png)2013 ![yes-img-16](../sharepointserver/media/yes.png)2016 ![no-img-19](../sharepointserver/media/no.png)2019 ![no-img-se](../sharepointserver/media/no.png)Subscription Edition ![no-img-sop](../sharepointserver/media/no.png)SharePoint in Microsoft 365

As part of the November 2016 public update for SharePoint Server 2016 (Feature Pack 1), a new modern user experience for Microsoft OneDrive is included. This modern user experience is turned on automatically when you install the public update. However, you can use Microsoft PowerShell to toggle the user experience off and on if you need to.

The OneDrive modern user experience requires an active [Software Assurance](https://www.microsoft.com/licensing/licensing-programs/software-assurance-default.aspx) contract at the time it is enabled, either by installation of the PU or by manual enablement. If you don't have an active Software Assurance contract at the time of enablement, then you must turn the OneDrive modern user experience off.

**Turn the OneDrive modern user experience off**

Make sure you have [permissions to administer SharePoint Server with Windows PowerShell](/en-us/archive/technet-wiki/34284.sharepoint-2016-list-of-powershell-cmdlets), and log in to a server in your SharePoint farm. Open the SharePoint 2016 Management Shell as administrator and run the following script:

```
$Farm = Get-SPFarm
$Farm.OneDriveUserExperienceVersion = [Microsoft.SharePoint.Administration.OneDriveUserExperienceVersion]::Version1
$Farm.Update()

```

**Turn the OneDrive modern user experience on**

Make sure you have [permissions to administer SharePoint Server with Windows PowerShell](/en-us/archive/technet-wiki/34284.sharepoint-2016-list-of-powershell-cmdlets), and log in to a server in your SharePoint farm. Open the SharePoint 2016 Management Shell as administrator and run the following script:

```
$Farm = Get-SPFarm
$Farm.OneDriveUserExperienceVersion = [Microsoft.SharePoint.Administration.OneDriveUserExperienceVersion]::Version2
$Farm.Update()

```

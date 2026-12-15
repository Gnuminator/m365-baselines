---
source: https://learn.microsoft.com/sharepoint/lists-custom-template
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "PyKgZQ0dergMziVVzSPiQqPDcvg="
last_modified: Fri, 04 Dec 2026 04:36:22 GMT
learn_updated_at: 2026-06-30T09:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/lists-custom-template
sha256: ce3dd9833a555cf72c0d6e0da242588715a46d70a3cf9bff9051890ed2abc082
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Custom list templates - SharePoint in Microsoft 365

As a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) and [above](/en-us/microsoft-365/admin/add-users/about-admin-roles) in Microsoft 365, you can provide custom list templates for users in your organization. When users create new lists, they can select from these templates alongside the built-in templates from Microsoft. This feature enables your organization to create repeatable list solutions (in SharePoint, Teams, and within the Lists app itself).

You can create and manage custom list templates using Microsoft PowerShell:

1. [Download the latest SharePoint Online Management Shell](https://go.microsoft.com/fwlink/p/?LinkId=255251).

    Note

    If you installed a previous version of the SharePoint Online Management Shell, go to Add or remove programs and uninstall "SharePoint Online Management Shell."
2. Connect to SharePoint as a [Global Administrator or SharePoint Administrator](sharepoint-admin-role) in Microsoft 365. To learn how, see [Getting started with SharePoint Online Management Shell](/en-us/powershell/sharepoint/sharepoint-online/connect-sharepoint-online).

## Add a custom template

Follow these steps to create a custom list template.

1. Run the following command to extract the site script output from an existing list and write it to a variable:

    ```PowerShell
    $extracted = Get-SPOSiteScriptFromList -ListUrl "https://contoso.sharepoint.com/sites/strategy/customer-contacts"
    ```
2. Reference the variable in the following command to upload a site script that can be used with a list design.

    ```PowerShell
    Add-SPOSiteScript
      -Title "Contoso Customer Tracker"
      -Description "This creates a customer contact list"
      -Content $extracted
    ```
3. Create your list design using the site script ID returned from the step above:

    ```PowerShell
    Add-SPOListDesign
      -Title "Contoso customer tracking"
      -Description "Tracks key customer data in a list"
      -SiteScripts "<ID from previous step>"
      -ListColor Orange
      -ListIcon BullseyeTarget
      -Thumbnail "https://contoso.sharepoint.com/SiteAssets/site-thumbnail.png"
    ```

When users in your organization create a list (in SharePoint, Teams, or the Lists app), they see the template on the "From your organization" tab.

![The &quot;Contoso customer tracking&quot; template on the &quot;From your organization&quot; tab of the Create a list dialog box.](sharepointonline/media/contoso-customer-tracking.png)

Note

List templates can't be updated after you add them. Instead, remove the existing template and add the updated version.

## Scope the permissions to a custom template

By default, the custom list template is available to everyone in your organization. If you want, you can limit access to specific users or a security group. The following example shows how to grant an individual user view rights to a template.

```PowerShell
Grant-SPOSiteDesignRights
  -Identity <List design ID to apply rights to>
  -Principals "nestorw@contoso.onmicrosoft.com"
  -Rights View
```

## Get templates

The following example retrieves all custom list templates.

```PowerShell
Get-SPOListDesign <List design ID>
```

## Remove a custom template

The following example shows how to remove a custom list template so that it's no longer available to users when they create lists.

```PowerShell
Remove-SPOListDesign <List design ID>
```

You can also remove the associated site scripts that the list design is referencing using:

```PowerShell
Remove-SPOSiteScript <Site script ID>
```

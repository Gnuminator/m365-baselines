---
source: https://learn.microsoft.com/sharepoint/upn-changes
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Q3GcFFDr8KCZVNVVk7hDR9H8nGg="
last_modified: Fri, 04 Dec 2026 03:31:04 GMT
learn_updated_at: 2025-11-17T04:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/upn-changes
sha256: 229c6531878b273021734524700fd0ced730de49c7400c25b8bb16e52c4ca4bc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How UPN changes affect OneDrive - SharePoint in Microsoft 365

A User Principal Name (UPN) is made up of two parts, the prefix (user account name) and the suffix Domain Name System (DNS). For example:

user1@contoso.com

In this case, the prefix is "user1" and the suffix is "contoso.com."

You can change a user's UPN in the [Microsoft 365 admin center](/en-us/office365/admin/add-users/change-a-user-name-and-email-address?view=o365-worldwide&amp;preserve-view=true) by changing the user's username or by setting a different email alias as primary. You can also change a user's UPN in the [Microsoft Entra admin center](/en-us/azure/active-directory/fundamentals/active-directory-users-profile-azure-portal) by changing their username. And you can change a UPN by [using Microsoft PowerShell](/en-us/powershell/module/microsoft.graph.users/update-mguser).

Note

A user's UPN (used for signing in) and email address can be different. If you just need to add a new email address for a user, you can add an alias without changing the UPN.

## Types of UPN changes

You can change a UPN by changing the prefix, suffix, or both:

- Changing the prefix. For example, if a person's name changed, you might change their account name:

    user1@contoso.com to user2@contoso.com
- Changing the suffix. For example, If a person changed divisions, you might change their domain:

    user1@contoso.com to user1@contososuites.com

Important

UPN changes can take several hours to propagate through your environment.

## OneDrive URL

A user's OneDrive URL is based on their UPN:

`https://contoso-my.sharepoint.com/personal/user1_contoso_com`

(where user1\_contoso\_com corresponds with user1@contoso.com)

Note

If the user's UPN contains an underscore, it's present in the resultant OneDrive URL.

In this case, if you changed the prefix to user2 and the suffix to contososuites.com, the user's OneDrive URL would change to:

`https://contoso-my.sharepoint.com/personal/user2_contososuites_com`

After you change a UPN, any saved links to the user's OneDrive (such as desktop shortcuts or browser favorites) will no longer work and will need to be updated.

## Sync

The sync app (on both Windows and Mac) will automatically switch to sync with the new OneDrive location after a UPN change. While the UPN change is propagating through your environment, users might see an error in the OneDrive sync app that "One or more libraries couldn't be synced." If they select for more information, they see "You don't have permission to sync this library." Users who see this error should restart the sync app. The error goes away when the UPN change is fully propagated and the sync app is updated to use the user's new OneDrive URL.

Note

Synced team sites aren't impacted by the OneDrive URL change.

## OneNote

After a UPN change, users will need to close and reopen their OneNote notebooks stored in OneDrive.

[Close a notebook in OneNote for Windows](https://support.office.com/article/d4b52723-6f33-430b-b1f7-35dbb07548a8)

[Open a notebook in OneNote for Windows](https://support.office.com/article/2e99ead1-a1db-43e3-9945-0b0df9542888)

## Microsoft Teams

After a UPN change, accessing the OneDrive app in Microsoft Teams can result in an error: 404 Files not found.

Until a fix is released, to resolve the error:

1. Create a 1:1 chat with another user.
2. In the message box, select **Actions and apps** **&gt; Attach file &gt; Upload from this device**.
3. Select a file you send to the other user, then select **Open**.
4. Press **Enter** to send the file or select **Send**.

After sending the file, navigate to the OneDrive app in Teams.

## Recent files lists

After a UPN change, users will need to browse to reopen active OneDrive files in their new location. Any links to the files (including browser favorites, desktop shortcuts, and "Recent" lists in Office apps and Windows) no longer work.

## Shared OneDrive files

If a user shared OneDrive files with others, the links will no longer work after a UPN change. The user needs to reshare the files.

## Office Backstage View

After a UPN change, although Office will continue to work as expected, the user's original UPN will continue to be displayed in the Office Backstage View. To update the Office Backstage View to display the changed UPN, the user needs to sign out and then sign in using the Office client.

## Search and Delve

After a UPN change, it might take a while for files at the new OneDrive URL to be indexed. During this time, search results in OneDrive and SharePoint will use the old URL. Users can copy the URL, paste it in the address bar, and then update the portion for the new UPN.

Delve will also link to old OneDrive URLs for a period of time after a UPN change. As activity occurs in the new location, the new links start appearing.

## SharePoint automated workflows and customizations

Any automated workflows that were created with Power Automate or SharePoint 2013 workflows and refer to a OneDrive URL won't work after a UPN change. Similarly, any SharePoint apps (including Power Apps) that reference a OneDrive URL will need to be updated after a UPN change.

## Recommendations

- If you're changing many UPNs within your organization, make the UPN changes in batches to manage the load on the system.
- If possible, apply changes before a weekend or during non-peak hours to allow time for the change to propagate and not interfere with your users' work.

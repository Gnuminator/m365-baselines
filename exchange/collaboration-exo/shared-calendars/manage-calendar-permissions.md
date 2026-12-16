---
source: https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/manage-calendar-permissions
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "fWiGblhqYpqYP9MfOEl0EiIR+HY="
last_modified: Sat, 05 Dec 2026 03:51:33 GMT
learn_updated_at: 2026-10-09T20:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/collaboration-exo/shared-calendars/manage-calendar-permissions
sha256: cedf6511140951e57138a2c10e60a693dbe72bf6430870fd97009587bd13ea57
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage calendar permissions in Exchange Online

Use Exchange Online PowerShell to add, change, or remove a user's calendar folder permission. Configure complete delegate relationships in Outlook while the calendar owner is signed in.

## Prerequisites

Before you begin:

- Open an Exchange Online PowerShell session.
- Use an account that has permission to manage mailbox folders.
- Identify the calendar owner's primary SMTP address and the user who needs access.
- Choose the least-permissive named role that meets the requirement.

The examples use these variables:

```powershell
$CalendarOwner = "owner@contoso.com"
$User = "user@contoso.com"
```

## Review the current permission

Run [Get-MailboxFolderPermission](/en-us/powershell/module/exchangepowershell/get-mailboxfolderpermission) before you make a change:

```powershell
Get-MailboxFolderPermission -Identity "${CalendarOwner}:\Calendar" -User $User
```

If the user already has an entry, change it instead of adding a duplicate entry.

## Add a calendar permission

Use [Add-MailboxFolderPermission](/en-us/powershell/module/exchangepowershell/add-mailboxfolderpermission) to create a permission entry. This example grants permission to view all calendar items without changing them:

```powershell
Add-MailboxFolderPermission -Identity "${CalendarOwner}:\Calendar" -User $User -AccessRights Reviewer
```

The command returns an error if the user already has a permission entry. Use the change procedure for an existing entry.

## Change a calendar permission

Use [Set-MailboxFolderPermission](/en-us/powershell/module/exchangepowershell/set-mailboxfolderpermission) to replace the access rights on an existing entry. This example lets the user create and manage all calendar items:

```powershell
Set-MailboxFolderPermission -Identity "${CalendarOwner}:\Calendar" -User $User -AccessRights Editor
```

To change the organization-wide fallback access for this calendar, update the `Default` entry:

```powershell
Set-MailboxFolderPermission -Identity "${CalendarOwner}:\Calendar" -User Default -AccessRights LimitedDetails
```

Important

The `Default` entry applies to authenticated users in the organization who don't have an explicit entry. Lowering it below `AvailabilityOnly` can prevent free/busy lookups for this calendar.

Keep unauthenticated access disabled unless your organization has a reviewed requirement to change it:

```powershell
Set-MailboxFolderPermission -Identity "${CalendarOwner}:\Calendar" -User Anonymous -AccessRights None
```

## Remove a calendar permission

Use [Remove-MailboxFolderPermission](/en-us/powershell/module/exchangepowershell/remove-mailboxfolderpermission) to remove all folder permissions assigned to a user:

```powershell
Remove-MailboxFolderPermission -Identity "${CalendarOwner}:\Calendar" -User $User -Confirm:$false
```

This action removes the user's entire permission entry. Use the change procedure when you only need to assign a different role.

## Verify the result

Read the entry again after the change:

```powershell
Get-MailboxFolderPermission -Identity "${CalendarOwner}:\Calendar" -User $User
```

Confirm that `AccessRights` matches the intended role. For a broader review of the calendar access control list, see the validation article.

## Manage delegates

Use Outlook to add, change, or remove a complete delegate relationship. This path coordinates the calendar's `Editor` role, the `Delegate` flag, meeting-request delivery, and send on behalf access.

Don't use calendar folder permission commands alone as a substitute for Outlook delegate configuration. A folder-level `Editor` entry without the `Delegate` flag is editor access, not a complete delegate relationship.

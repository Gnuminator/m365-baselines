---
source: https://learn.microsoft.com/microsoftteams/manage-teams-recording-compliance
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CuDkmT9b8nZHBzOThlb9IQgO+2s="
last_modified: Fri, 04 Dec 2026 08:59:09 GMT
learn_updated_at: 2026-05-11T18:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-teams-recording-compliance
sha256: b065dd99a44313f94d3d10a884d8065370db091a7eb01841b373bc8931b5ba09
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage compliance for Teams recordings of meetings and events - Microsoft Teams

End users can modify the expiration date of any recordings they control, so you shouldn't rely on meeting expiration settings for legal protection.

### Recording expiration settings and Microsoft 365 retention policies in Microsoft Purview

#### File retention vs expiration policies

File retention takes precedence over file deletion. A Teams meeting recording expiration policy can't delete a Teams meeting recording with a Purview retention policy until after the retention period is completed. For example, if you have a Purview retention policy that says a file will be kept for five years and a Teams meeting recording expiration policy set for 60 days, the Teams meeting recording expiration policy permanently deletes the recording after five years.

Once the recording reaches the expiration date, it gets deleted from the user's OneDrive, and is copied to the organization's Preservation Hold library. Your users can't see the recording in OneDrive anymore, but as an admin, only you can find the recording in the Preservation Hold library. To learn more about the Preservation Hold library, see [Learn about retention for SharePoint and OneDrive](/en-us/purview/retention-policies-sharepoint#how-retention-works-for-sharepoint-and-onedrive).

#### Expiration vs deletion policies

If you have a Teams meeting recording expiration policy and Purview deletion policy with different deletion dates, the file is deleted at the earliest of the two dates. For example, if you have a Purview deletion policy that says a file will be deleted after one year and a Teams meeting recording expiration set for 120 days, the Teams meeting recording expiration policy will delete the file after 120 days.

#### Deleting recordings before the expiration date

Users can manually delete their recordings before the expiration date unless there's a Purview retention policy that prevents it. If a user manually deletes a recording that's still in the retention period, the recording is held in the Preservation Hold library. However, the recording shows as deleted to the end user. To find out more, see [Learn about retention for SharePoint and OneDrive](/en-us/microsoft-365/compliance/retention-policies-sharepoint).

### Deletion of recordings

On the expiration date, the recording is moved into the recycle bin and the expiration date field is cleared. If a user recovers a recording from the recycle bin, the meeting expiration setting doesn't delete it again.

Usually, the recording is deleted within a day after the expiration date but in rare instances could take as long as five days. The file owner receives an email notification when the recording expires and is directed to the recycle bin if they want to recover the recording.

### Expiration of migrated recordings from Stream (Classic)

Migrated recordings from Stream (Classic) don't come with an expiration set on them. Instead, we encourage you to only migrate recordings that they want to retain.

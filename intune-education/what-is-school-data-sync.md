---
source: https://learn.microsoft.com/intune-education/what-is-school-data-sync
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "p6fboJswFpoHnirs7Juj9TXur8E="
last_modified: Sat, 05 Dec 2026 20:45:17 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/what-is-school-data-sync
sha256: 5f24e11959aa467ab927cdbbfb30ac5decdcf3e3aa8cec4ff8aaf76e359037ee
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Import school records with School Data Sync - Intune for Education

**Applies to**:

- iOS
- Windows

Microsoft School Data Sync (SDS) is a free service that imports school records from your existing Student Information System (SIS). It creates online classrooms and groups for Microsoft Teams, Intune for Education, and third-party applications. For setup instructions and prerequisites, see the [School Data Sync documentation](/en-us/schooldatasync/).

In Intune for Education, SDS is available as a tile on the [dashboard](navigate-my-dashboard-edu) and under **See all** in the sidebar.

## What is Microsoft Entra ID?

Microsoft Entra ID is a Microsoft management system that integrates with Intune and helps organize students and devices. It lets you create groups out of your students and teachers, such as *4th period Biology* or *Contoso District teachers*. Groups are necessary to assign and distribute user or device-specific apps, settings, and restrictions.

## Create groups from school roster

SDS creates copies of the information from your SIS, and stores it in Microsoft Entra ID. SDS creates two groups in Intune for Education to which you can apply settings and apps:

- All Students
- All Teachers

For more information about creating groups in Intune for Education, see [Create groups](create-groups).

## Set up dynamic group properties

When importing student information from your SIS into Intune for Education with School Data Sync, include the **Grade** property. This property is necessary to create [dynamic group](create-groups#dynamic-groups) rules for students in the Intune for Education portal.

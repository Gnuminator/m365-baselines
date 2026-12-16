---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/manage/manage-updates-new-outlook-windows
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "241iDILn7NratFqEX0yALXIQSrE="
last_modified: Sat, 05 Dec 2026 21:20:31 GMT
learn_updated_at: 2026-05-29T21:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/manage/manage-updates-new-outlook-windows
sha256: f390fbf86b760f7b26ad77dab63c5da406a7cadcf72e659c2976b20f3f4be161
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage updates in new Outlook for Windows

## Updates to the new Outlook for Windows

The new Outlook for Windows app updates automatically, with new build updates shipping weekly. Unlike the classic version, though, features aren't delivered via build updates. The native component updates ensure that the app continues to work with the service, and updates are delivered automatically.

To ensure reliable delivery of updates, administrators should allow access to the Microsoft 365 Content Delivery Network (CDN) on the `*.office.net` domain. This domain is used by Microsoft to distribute updates and content efficiently. For a comprehensive list of Microsoft 365 URLs and IP address ranges, see [Microsoft 365 URLs and IP address ranges](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges).

## Service-delivered features

New features are released through rings through our service, starting with validation in internal rings before starting to expand into a production audience. External customers can either receive features as part of a Targeted Release ring (for early previews) or Standard Release rings (most common). [Set up the Standard or Targeted release options](/en-us/microsoft-365/admin/manage/release-options-in-office-365).

This new model for feature delivery is similar to the way that Microsoft Teams releases new functionality, as described in the article, [Public preview in Microsoft Teams](/en-us/MicrosoftTeams/public-preview-doc-updates).

Unlike release channels for the classic Outlook, there's no Monthly Enterprise Channel or Semi-Annual Channel. Updates to new Outlook aren't managed in [Software Center](/en-us/mem/configmgr/core/understand/software-center) nor do they require IT admins to enforce. If your organization has a workflow to test builds of the classic Outlook before releasing new them, the best practice is to enroll part of your organization in Targeted Release.

## Looking ahead at features coming to new Outlook

The best way to see which features are coming to the new Outlook is to follow the [Microsoft 365 Roadmap](https://aka.ms/newOutlookforWindows). For detailed information about updates, including the timing of specific changes and feature release statuses in your organization, subscribe to these updates in the Microsoft 365 [Message Center](/en-us/microsoft-365/admin/manage/message-center).

### Predictability and timing of Targeted Release and Standard Release

In new Outlook, new features become available first in Targeted Release for 30 days and then are rolled out to Standard Release (General Availability). We recommend customers use this time to prepare their organization for the update and configure admin settings as applicable. Reach out to Microsoft Support if there are issues that should be addressed before General Availability (eg design change requests).

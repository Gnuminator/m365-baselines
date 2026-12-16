---
source: https://learn.microsoft.com/microsoft-365-apps/mac/deploy-updates-for-office-for-mac
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "YjtGRttwiEUZI8qISqfgM7AkS3U="
last_modified: Sat, 05 Dec 2026 17:08:33 GMT
learn_updated_at: 2025-12-09T09:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/mac/deploy-updates-for-office-for-mac
sha256: 4a83ff2621020d8339b764b7348b5d4f94f63ab5e7ff9417888a0bb6cfcdb5f4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy updates for Office for Mac - Microsoft 365 Apps

***Applies to:*** *Microsoft 365 for Mac, Office Long Term Service Channel (LTSC) for Mac 2024, LTSC for Mac 2021*

Microsoft regularly publishes software updates to improve performance or security, and for Microsoft 365 users, to update features.

As an admin, you can choose how to download and install updates for Office on Mac devices in your organization. You can do either of the following steps:

- Configure Office for Mac to download updates automatically to users' devices, and then have the users install the updates themselves.
- Manually download updates to your local network, and then use your software distribution tools to deploy the updates.

To update Office on a Mac, a program named Microsoft AutoUpdate (MAU) is used. By default, Microsoft AutoUpdate automatically checks for updates every 12 hours. If you want more control over MAU, you can use [preferences](deploy-preferences-for-office-for-mac). For example, you can [set a deadline](mau-deadline) for when updates are required to be installed.

If you decide to deploy updates by using your software distribution tools, you should configure Microsoft AutoUpdate to manually check for software updates. For example, you can open Terminal and enter the following command:

```console
defaults write com.microsoft.autoupdate2 HowToCheck -string 'Manual'
```

Individual security updates or other updates can't be downloaded and installed. Instead, Microsoft provides a new app bundle of an app, such as Word, that includes all the updates. You can choose which apps you want to update. For example, you might decide to deploy the updates for Word and PowerPoint now, but wait to update Excel until you've had the chance to test that the updated version of Excel works with your line-of-business applications.

Updates work the same for Office on a Mac whether you have a Microsoft 365 plan or you have a retail or volume licensed version.

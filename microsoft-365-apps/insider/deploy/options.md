---
source: https://learn.microsoft.com/microsoft-365-apps/insider/deploy/options
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "NSScZ/JmcNrI0hhFMkwP/e3/HzU="
last_modified: Sat, 05 Dec 2026 08:46:15 GMT
learn_updated_at: 2025-12-09T09:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/insider/deploy/options
sha256: 88e0a40a04ff8472280c9b488ced1a5d2af009dd50c1f9e3ffbf50a3111dd1ae
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Options for deploying Microsoft 365 Insider - Microsoft 365 Insider

The Microsoft 365 Insider program offers organizations an opportunity to evaluate new Microsoft 365 Apps features before general release.

Both of the following Microsoft 365 Insider deployment scenarios are supported:

- Change to Microsoft 365 Insider when Microsoft 365 Apps is already installed
- Choose Microsoft 365 Insider when you install Microsoft 365 Apps

As the admin, you can deploy Microsoft 365 Insider for your users. Or, you can allow users to select which Microsoft 365 Insider channel they want to use.

Different deployment options are available, for Windows and Mac devices. Which option, or options, you choose depends on how you manage Microsoft 365 Apps in your organization.

Note

- Regardless of which deployment option you choose, we recommend that you configure Microsoft 365 Apps to get updates from Microsoft directly from the internet. Getting updates for Microsoft 365 Insider directly from the internet simplifies update management for you. You'll automatically get new updates to Microsoft 365 Insider when they're released.
- To see which apps are covered by Microsoft 365 Insider, review this list.

## Change to Microsoft 365 Insider when Microsoft 365 Apps is already installed

If Microsoft 365 Apps is already installed, here are the quickest and simplest ways to change to Microsoft 365 Insider:

- For a Windows device, [use a command to change the registry](registry).
- For a Mac, [use Microsoft AutoUpdate (MAU)](microsoft-autoupdate).

In both cases, you need to have local admin permissions on the device to change to Microsoft 365 Insider.

Here are the different ways that can you change to Microsoft 365 Insider when Microsoft 365 Apps is already installed.

| Method | Type of device | When to use | More information |
| --- | --- | --- | --- |
| Office Deployment Tool | Windows | If you're already using the Office Deployment Tool to configure Microsoft 365 Apps. | [Change an existing Microsoft 365 Apps installation to Microsoft 365 Insider (Office Deployment Tool)](office-deployment-tool#change-an-existing-microsoft-365-apps-installation-to-microsoft-365-insider) |
| Microsoft Intune | Windows | If you're already using Microsoft Intune to manage software. | [Change an existing Microsoft 365 Apps installation to Microsoft 365 Insider (Intune)](intune#change-an-existing-microsoft-365-apps-installation-to-microsoft-365-insider) |
| Group Policy | Windows | If you're already using Group Policy to configure Microsoft 365 Apps. | [Use Group Policy to install Microsoft 365 Insider on Windows devices](group-policy) |
| Use a command to update the registry | Windows | If you can't use Group Policy or if you want a quick way to change to Microsoft 365 Insider. | [Use a registry command to install Microsoft 365 Insider on Windows devices](registry) |
| Let users choose Microsoft 365 Insider for themselves | Windows | If you want users to select Microsoft 365 Insider for themselves by going to **File** &gt; **Account**. | [Let users choose which Microsoft 365 Insider channel to install on Windows](user-choice) |
| Microsoft AutoUpdate (MAU) | Mac | If you want users to select a Microsoft 365 Insider channel for themselves. | [Let Mac users choose Microsoft 365 Insider for themselves by using Microsoft AutoUpdate (MAU)](microsoft-autoupdate) |
| Preference | Mac | If you want to choose which Mac users have Microsoft 365 Insider. | [Provide Mac users with Microsoft 365 Insider by using a preference](preference) |

## Choose Microsoft 365 Insider when you install Microsoft 365 Apps

If you're doing a new installation of Microsoft 365 Apps, here are ways that you can deploy Microsoft 365 Insider.

| Method | Type of device | When to use | More information |
| --- | --- | --- | --- |
| Office Deployment Tool | Windows | If you're already using the Office Deployment Tool to install Microsoft 365 Apps. | [Install Microsoft 365 Insider when you do a new Microsoft 365 Apps installation (Office Deployment Tool)](office-deployment-tool#install-microsoft-365-insider-when-you-do-a-new-microsoft-365-apps-installation) |
| Configuration Manager | Windows | If you're already using Microsoft Configuration Manager (current branch) to deploy software. | [Use Configuration Manager to install Microsoft 365 Insider on Windows devices](configuration-manager) |
| Microsoft Intune | Windows | If you're already using Microsoft Intune to deploy software. | [Install Microsoft 365 Insider when you do a new Microsoft 365 Apps installation (Intune)](intune#install-microsoft-365-insider-when-you-do-a-new-microsoft-365-apps-installation) |

## Video with demos of some deployment options

To learn more about the Microsoft 365 Insider program and to see demos of some of these deployment options, you can watch the following video.

## Apps covered by Microsoft 365 Insider

The following subscription apps are covered by the Microsoft 365 Insider program.

On Windows devices:

- Access
- Excel
- OneNote
- Outlook
- PowerPoint
- Project
- Visio
- Word

On Mac devices:

- Excel
- OneNote
- Outlook
- PowerPoint
- Word

Tip

To get early access to new features in the web versions of the apps, use the [Targeted release](/en-us/microsoft-365/admin/manage/release-options-in-office-365) option in the Microsoft 365 admin center.

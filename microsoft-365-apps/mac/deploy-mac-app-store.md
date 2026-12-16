---
source: https://learn.microsoft.com/microsoft-365-apps/mac/deploy-mac-app-store
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ko7ODRXM9TjG7ZOkuP81KfauJGc="
last_modified: Fri, 04 Dec 2026 17:35:34 GMT
learn_updated_at: 2026-10-09T11:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/mac/deploy-mac-app-store
sha256: d7cb0b47d3dfdd3bac239b7e1cd739b8ee5ffec666b2af54f4e3775cd1c8854d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy Office for Mac from the Mac App Store - Microsoft 365 Apps

***Applies to:*** *Office for Mac*

This article is for IT administrators and discusses frequently asked questions about the availability of Office from the Mac App Store, and the differences between downloading and distributing Office apps directly from Microsoft.

Starting in January 2019, the following Office applications are available for download from the Mac App Store:

- Microsoft Word
- Microsoft Excel
- Microsoft PowerPoint
- Microsoft Outlook
- Microsoft OneNote\*
- Microsoft OneDrive\*

\* These apps were also available from the Mac App Store in previous years.

## What version of Office is available from the Mac App Store?

The Office apps available from the Mac App Store provide the latest Current Channel version of Office for Mac. Word, Excel, PowerPoint, and Outlook require a Microsoft 365 (or Office 365) subscription to activate. OneNote and OneDrive don't require a subscription, but some premium features may require a subscription. All apps are compatible with Microsoft 365 (and Office 365) subscription plans, such as Microsoft 365 E3, Microsoft 365 Business Premium, or Office 365 E5.

Note

Some Microsoft 365 (and Office 365) subscriptions don't include access to downloadable Office apps. For example, the Office 365 E1 and Microsoft 365 Business Basic plans. For more information, see [Microsoft 365 plans for businesses](https://www.microsoft.com/microsoft-365/business/compare-all-microsoft-365-business-products), [Microsoft 365 plans for enterprises](https://www.microsoft.com/microsoft-365/compare-microsoft-365-enterprise-plans), and [Office 365 plans for enterprises](https://www.microsoft.com/microsoft-365/enterprise/compare-office-365-plans).

## Can I use apps from the Mac App Store with my volume license?

No. Perpetual volume licenses, including Office LTSC for Mac 2024 and Office LTSC for Mac 2021, aren't supported with Office apps downloaded from the Mac App Store. The [Volume License (VL) Serializer](volume-license-serializer) isn't compatible with Mac App Store versions of the apps. Office 2019 for Mac reached the end of support on October 10, 2023. Attempts to use a perpetual license with Mac App Store apps will cause the apps to enter reduced functionality mode.

## How do I deploy Office apps from the Mac App Store to devices in my organization?

To deploy Office apps from the Mac App Store, acquire the apps through [Apple Business Manager](https://www.apple.com/business/it/) or [Apple School Manager](https://www.apple.com/education/k12/it/) and connect the applicable location token to a supported mobile device management (MDM) solution, such as Microsoft Intune or [Jamf Pro](https://www.jamf.com/products/jamf-pro/). Office supports managed distribution, which allows your Mobile Device Management (MDM) server to install Office even when the user doesn't have an Apple ID. Office apps can't be distributed through redeemable codes.

While a consumer may acquire Office through the Mac App Store as a bundle with a single-click download, IT admins will need to deploy the individual apps.

## When deployed through the Mac App Store, does Office behave differently, or provide less functionality?

Word, Excel, PowerPoint, Outlook, and OneNote provide the same end-user functionality regardless of how it's deployed. IT admins have traditionally deployed Office from Microsoft's Content Delivery Network (CDN), but now have the option of deploying from the Mac App Store.

OneDrive has important deployment and management differences. For example, the standalone OneDrive sync app is required to deploy and configure Folder Backup; the Mac App Store version isn't supported for that scenario. The two OneDrive versions also use different bundle identifiers and preference domains.

The Office builds available from the Mac App Store are Current Channel builds and are usually updated on a monthly basis. The [Microsoft 365 Insider](../insider/) program isn't supported through the Mac App Store. If you wish to use Current Channel (Preview) or Beta Channel, you should continue to install Office apps from the Microsoft CDN.

Microsoft Teams isn't available through the Mac App Store and must be deployed separately. Skype for Business Online was retired on July 31, 2021. Organizations that still maintain a supported on-premises Skype for Business Server deployment should use the applicable Microsoft deployment package and guidance.

## How do Office updates occur?

When Office apps are deployed through the Mac App Store, it's the sole responsibility of the App Store to keep those apps up to date. Conversely, apps deployed from Microsoft's CDN are updated through the Microsoft AutoUpdate (MAU) tool. [Content caching](https://support.apple.com/guide/mac-help/about-content-caching-on-mac-mchl9388ba1b/mac) services in macOS can be used (and is highly recommended) to optimize both the installation and update process of Office apps acquired through the Mac App Store.

The download size of monthly update packages is the same, regardless of whether the CDN or Mac App Store is used for deployment.

## Can I convert an existing CDN-based Office installation to Mac App Store?

If a user launches the App Store app on their Mac, they may see that Office apps are available for download even though Office is already installed from Microsoft's CDN. Depending upon the currently installed Office build, and the build available in the Mac App Store, the existing app may or may not get overwritten. For example, if the build of Office currently installed is newer than what is available from the Mac App Store (such as an Insider build), it will not be overwritten if the user chooses to download the Mac App Store build.

There is no automated process for performing a CDN to Mac App Store conversion. Depending on your EMM's capabilities, you may be able to orchestrate the process through a script. The high-level steps for each Mac are as follows:

- Close all Office apps
- Remove the Office apps from the /Applications folder
- Remove the Office entries from the keychain
- Remove the Office package registrations (`pkgutil --forget`)
- Trigger the MDM server to install the Office apps (such as `jamf recon`)

Download sizes vary by Office version and by the apps being deployed. Deploying individual apps from the Mac App Store can require more total download bandwidth than using Microsoft’s bandwidth-optimized Office suite installer. Review current package sizes and use macOS content caching where appropriate.

## How can I tell if an Office app was downloaded from the Mac App Store?

- Open Finder, and navigate to the Applications folder
- Locate the Office app (such as Microsoft Outlook.app), control-click, and choose **Show Package Contents**
- Navigate into the **Contents** folder
- If a folder named `_MASReceipt` is present, the app was downloaded from the Mac App Store

## How do I manage Office policies and preferences with apps downloaded from the Mac App Store?

Word, Excel, PowerPoint, Outlook, and OneNote offer the same policies and preferences as their CDN-based counterparts. IT admins don't need to alter existing Configuration Profiles as the bundle ID for each app is unchanged.

Note

OneDrive does use a different bundle ID, and different management controls are available depending on how you obtain the app. For more information, see [Deploy and configure the new OneDrive sync client for Mac](/en-us/onedrive/deploy-and-configure-on-macos).

It's highly recommended that IT admins set the [OfficeAutoSignIn](preferences-outlook#automatically-configure-microsoft-365-mailbox-on-first-launch) value to `TRUE` in the `com.microsoft.office` preferences domain. For new installations from the Mac App Store, this preference will bypass the first run dialogs that ask users if they wish to purchase a new Microsoft 365 (or Office 365) subscription. This will mitigate calls to the help desk in commercial environments as users can only activate an existing subscription.

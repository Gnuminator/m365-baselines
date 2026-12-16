---
source: https://learn.microsoft.com/microsoft-365-apps/end-of-support/microsoft-365-services-connectivity
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "XOVXqN1NEaKdLR0/Y+FcCMg3nQM="
last_modified: Fri, 04 Dec 2026 09:09:16 GMT
learn_updated_at: 2026-12-02T19:54:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/end-of-support/microsoft-365-services-connectivity
sha256: 79a6b1721a6648293319db1c32759fcad84efd8eb6cfe426258372cf2b9ebb41
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Office versions and connectivity to Microsoft 365 services - Microsoft 365 Apps

The following table lists the Office versions that are supported for connecting to Microsoft 365 services. For example, connecting to Exchange Online, SharePoint Online, or OneDrive.

| Office version | Supported for connecting until this date |
| --- | --- |
| Microsoft 365 Apps | Supported as long as you’re using a [supported version](/en-us/officeupdates/update-history-microsoft365-apps-by-date#supported-versions). |
| Office LTSC 2024 | October 9^th^, 2029 |
| Office LTSC 2021 | October 13^th^, 2026 |

Note

- Support for connection to Microsoft 365 services with Office 2019 and Office 2016 ended on October 10, 2023.

## Older Office versions not supported for connecting to Microsoft 365 services

Older Office versions might still be able to connect to Microsoft 365 services, but that connectivity isn't supported.

In practical terms, what this means is that older Office versions might not be able to use all the latest functionality and features of Microsoft 365 services. In addition, over time, these older versions might encounter other unexpected performance or reliability issues while using Microsoft 365 services. This situation occurs because improvements to Microsoft 365 services don't consider or test compatibility with these older Office versions.

Therefore, to provide the best experience with using Microsoft 365 services, we strongly recommend that you move off older Office versions to versions supported for connecting to Microsoft 365 services.

## Upgrade resources available to administrators

We recommend that you upgrade older Office clients to a subscription version of the Office client, such as Microsoft 365 Apps for enterprise. The most up-to-date subscription versions of the Office client are always supported connecting to Microsoft 365 services.

We provide various services to help you upgrade to subscription versions of the Office client. The following list provides some examples of resources that are available:

- [Microsoft FastTrack](https://www.microsoft.com/fasttrack), for migration and deployment assistance from Microsoft experts.
- [App Assure](https://www.microsoft.com/fasttrack/microsoft-365/app-assure), for assistance from Microsoft with application compatibility issues.
- [Deployment guide for Microsoft 365 Apps](../deploy/deployment-guide-microsoft-365-apps), for technical documentation.
- [Product lifecycle dashboard](/en-us/mem/configmgr/core/clients/manage/asset-intelligence/product-lifecycle-dashboard) and [upgrade readiness dashboard](/en-us/mem/configmgr/sum/deploy-use/office-365-dashboard#bkmk_o365_readiness), for users of Microsoft Configuration Manager (current branch).

## Other changes related to connectivity to Microsoft 365 services

### Retirement of TLS 1.0 and 1.1

Since October 15, 2020, you must use at least TLS 1.2 to connect to Microsoft 365 services. For more information, see [Disabling TLS 1.0 and 1.1 for Microsoft 365](/en-us/purview/tls-1.0-and-1.1-deprecation-for-office-365) and [Preparing for TLS 1.2 in Office 365 and Office 365 GCC](/en-us/purview/prepare-tls-1.2-in-office-365).

### Basic authentication deprecation in Exchange Online

In early January 2023, Basic authentication for multiple protocols for Exchange Online was permanently turned off. For more information, see the following blog posts:

- [Basic Authentication Deprecation in Exchange Online – Time’s Up](https://techcommunity.microsoft.com/t5/exchange-team-blog/basic-authentication-deprecation-in-exchange-online-time-s-up/ba-p/3695312)
- [Basic Authentication Deprecation in Exchange Online – What’s Next](https://techcommunity.microsoft.com/t5/exchange-team-blog/basic-authentication-deprecation-in-exchange-online-what-s-next/ba-p/3678143)

### Retirement of Skype for Business Online

Skype for Business Online was retired on July 31, 2021. For more information, see [Skype for Business Online retirement](/en-us/microsoftteams/skype-for-business-online-retirement).

## Additional information about connectivity to Microsoft 365 services

- Connecting to Microsoft 365 services using Office 2016 for Mac isn’t supported. Office 2016 for Mac reached its end of support on October 13, 2020.
- Connecting to Microsoft 365 services using Office 2019 for Mac isn’t supported. Office 2019 for Mac reached its end of support on October 10, 2023.
- The following versions of Project are supported for connecting to Microsoft 365 services:

    - Microsoft Project desktop client *(as long as you’re using a [supported version](/en-us/officeupdates/update-history-microsoft365-apps-by-date#supported-versions))*
    - Project Professional 2024 and Project Standard 2024 *(until October 2029)*
    - Project Professional 2021 and Project Standard 2021 *(until October 2026)*
- The following versions of Visio are supported for connecting to Microsoft 365 services:

    - Visio desktop app that comes with a Visio Plan 2 subscription *(as long as you’re using a [supported version](/en-us/officeupdates/update-history-microsoft365-apps-by-date#supported-versions))*
    - Visio LTSC Professional 2024 and Visio LTSC Standard 2024 *(until October 2029)*
    - Visio LTSC Professional 2021 and Visio LTSC Standard 2021 *(until October 2026)*
- This information about connecting to Microsoft 365 services doesn't apply to InfoPath 2013 or SharePoint Designer 2013.
- For end of support dates for different versions of Office on various versions of Windows, see the [Windows and Office configuration support matrix](https://aka.ms/windows-office-support-matrix).
- To discuss or learn more about end of support for Office versions, visit [Microsoft Office End of Support on the Microsoft Tech Community](https://techcommunity.microsoft.com/t5/microsoft-office-end-of-support/ct-p/OfficeEOS).

---
source: https://learn.microsoft.com/office365/servicedescriptions/office-applications-service-description/office-applications-service-description
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "CEi2ErkbLEgaLsSuyd3vQdhMi9o="
last_modified: Fri, 04 Dec 2026 02:34:30 GMT
learn_updated_at: 2026-12-02T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/office-applications-service-description/office-applications-service-description
sha256: 9760c0e7902ab915995a45a8c31b09c239743713b2146b01e89b5af02c7874b5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Office applications service description - Service Descriptions

Microsoft 365 (formerly Office applications) is a subscription service that provides you with the latest version of the Microsoft 365 apps that you're already familiar with, such as Word, Excel, and PowerPoint.

Even though it is a cloud-based service, Microsoft 365 apps don't run in the cloud. Instead, users download the apps from the Microsoft 365 portal and install them on their local computers, available on Windows, Mac, IOS, and Android operating systems. Microsoft uses Click-to-Run technology to make the download and installation of Microsoft 365 apps fast and simple. Click-to-Run uses virtualization technology to run Microsoft 365 apps in a self-contained environment on a local computer, which allows users to run Microsoft 365 apps side-by-side with earlier versions of Office. Microsoft 365 apps are available in 32-bit\* and 64-bit editions.

For detailed plan information on enterprise subscriptions that enable users for Microsoft 365 apps service description, see the [full subscription comparison table](https://aka.ms/M365EnterprisePlans).

## Available plans

For detailed plan information on subscriptions that enable users for Office Applications, see the [Microsoft 365 business plan comparison](https://aka.ms/M365BusinessPlans) and [Microsoft 365 Enterprise plan comparison](https://aka.ms/M365EnterprisePlans).

Note

Support for Office 2016 and Office 2019 will end on October 14, 2025 and there will be no extension and no extended security updates. All of your Office 2016 and Office 2019 apps will continue to function. However, you could expose yourself to serious and potentially harmful security risks. For more information, see [End of support for Office 2016 and Office 2019 - Microsoft Support](https://support.microsoft.com/en-us/office/end-of-support-for-office-2016-and-office-2019-818c68bc-d5e5-47e5-b52f-ddf636cf8e16#id0ebbd=office_2016_or_office_2019_at_work_or_school).

## Feature availability

The following table lists the major Microsoft 365 apps features available across plans (certain caveats apply - see the footnotes for further information). Use the table to compare feature availability across plans and volume licensed editions of Microsoft Office 2013, Office 2016, Office 2019, and Office LTSC.

Several of the Microsoft 365 for business plans have add-ons that you can buy for your subscription. An add-on provides more functionality to the subscription. For more information, see [Buy or edit an add-on](https://support.office.com/article/4e7b57d6-b93b-457d-aecd-0ea58bff07a6).

**MICROSOFT 365 APPS FEATURE AVAILABILITY ACROSS PLANS**

| Application/feature | Office Professional Plus 2013 / 2016 / 2019 | Office LTSC 2021 | Microsoft 365 Apps for Enterprise | Microsoft 365 Apps for business | Microsoft 365 Business Basic | Microsoft 365 Business Standard and Premium | Office 365 E1 | Office 365 E3/E5 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Microsoft Word](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-word) [Microsoft Excel](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-excel) [Microsoft PowerPoint](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-powerpoint) [Microsoft OneNote](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-onenote) [Microsoft Outlook](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-outlook) [Microsoft Publisher](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-publisher) [Microsoft Access](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-access) | Yes | Yes | Yes | Yes | No | Yes | No | Yes |
| [Microsoft InfoPath](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-infopath) | Yes^1^ | No | No | No | No | No | No | Yes |
| [Windows 10 Apps](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#windows-10-apps) | No | No | Yes | Yes | Yes | Yes | Yes^2^ | Yes |
| Microsoft 365 Apps for Mac^3^ Outlook for Android^3^ | No | No | Yes | Yes | No | Yes | No | Yes |
| [Office Mobile for iPad/iPhone^3^](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#office-mobile-for-ipadiphone)[Office Mobile for Android^3^](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#office-mobile-for-android) | No | No | Yes | Yes | Yes^4^ | Yes | ^Yes4^ | Yes |
| Microsoft Teams | No | Yes | Yes | Yes | Yes | Yes | Yes | Yes |

**ENTERPRISE FEATURE AVAILABILITY ACROSS PLANS**

| Enterprise value | Office Professional Plus 2013 / 2016 / 2019 | Office LTSC 2021 | Microsoft 365 Apps for Enterprise | Microsoft 365 Apps for business | Microsoft 365 Business Basic | Microsoft 365 Business Standard and Premium | Office 365 E1 | Office 365 E3/E5 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5 installs per user on PC or Mac^3^Version upgrades | No | No | Yes | Yes | No | Yes | No | Yes |
| Automated user account provisioning^3^ | No | No | Yes | Yes | Yes | Yes | Yes | Yes |
| Client push deployment Offline support for client applications | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes |
| Client support for on-premises Exchange Client support for on-premises SharePoint Control of software updates PowerPivot for Excel^6^ | Yes | Yes | Yes | Yes | No | Yes | No | Yes |
| Database Compare^6^ Excel Spreadsheet Compare^6^Excel Spreadsheet Inquire^6^Office Telemetry | Yes | Yes | Yes | No | No | No | No | Yes |
| Desktop virtualization^6^ | Yes | Yes | Yes^7^ | No | No | Yes^8^ | No | Yes |
| Exchange Online and SharePoint Online Archiving and Compliance | Yes^9^ | Yes | Yes^10^ | Yes | No | Yes | No | Yes |
| Information Rights Management | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| [Microsoft Purview Information Protection - manual sensitivity labeling](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-365-security-compliance-licensing-guidance#which-licenses-provide-the-rights-for-a-user-to-benefit-from-the-service-11) | No^13^ | No | Yes | No | No | Yes^8^ | No | Yes |
| [Microsoft Purview Information Protection - automatic sensitivity labeling](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-365-security-compliance-licensing-guidance#which-licenses-provide-the-rights-for-a-user-to-benefit-from-the-service-11) | No^13^ | No | Yes^15^ | No | No | No | No | Yes^16^ |
| Multilingual user interface | Yes | Yes | Yes | No | No | Yes | No | Yes |
| Office Add-in ActiveX BHO support^6^ | Yes^17^ | Yes^17^ | Yes | No | No | Yes | No | Yes |
| OneNote client access to notebooks on SharePoint Server SharePoint Online OneDrive for Business Microsoft 365 | Yes^18^ | Yes^18^ | Yes | Yes | No | Yes | No | Yes |
| [3D Maps](https://support.microsoft.com/en-us/office/get-started-with-3d-maps-6b56a50d-3c3e-4a9e-a527-eea62a387030)(Power Map for Excel)^6^ | Yes^19^ | Yes | Yes | No | No | No | No | Yes |
| PowerQuery for Excel | Yes^20^ | Yes | Yes | No | No | No | No | Yes |
| PowerView for Excel^6^ | Yes | No | No | No | No | No | No | No |
| Roaming settings^6^ | Yes | Yes | Yes | No | No | No | No | Yes^16^ |
| [Shared computer activation](/en-us/DeployOffice/overview-shared-computer-activation)^6^ | No | No | Yes | No | No | Yes^8^ | No | Yes |
| Support for blocking cloud-based file storage^6^ | Yes | Yes | Yes | Yes | No | Yes^8^ | No | Yes^16^ |
| Group Policy support^6^ | Yes | Yes | Yes | Yes^11^ | No | Yes^11,12^ | No | Yes |
| Cloud Policy support | No | No | Yes | Yes^11^ | Yes^12^ | Yes^11^ | Yes^12^ | Yes |
| Tap to find and reuse content | No | No | No | No | No | Yes^6,21^ | No | Yes |
| Volume activation (KMS/MAK) | Yes | Yes | No^22^ | No | No | No | No | No |

^1^ Infopath 2013 is still supported and comes in the Office Professional Plus 2016 installation, but there's no new version for Office 2016 or later versions. Read more [here](/en-us/lifecycle/products/infopath-2013).^2^ Not available for Office 365 F3.^3^ Not available in the device-based version of Microsoft 365 Apps for enterprise. See more about [device-based subscription of Microsoft 365 Apps for enterprise](/en-us/deployoffice/device-based-licensing).^4^ Limited to devices with integrated screens measuring 10.9 inches or less diagonally.^5^ The Microsoft 365 Apps for Enterprise plan doesn't include the Teams service, but Teams can still be installed with Microsoft 365 Apps and users in your organization who have Microsoft Entra ID can initiate an exploratory experience of Teams. For more information about this free trial version and providing your users access to it, see [Manage the Microsoft Teams Exploratory experience](https://go.microsoft.com/fwlink/p/?linkid=2128351).^6^ Only available in the Windows version of Microsoft 365 Apps.^7^ Microsoft 365 Apps for Enterprise is supported on user-dedicated Virtual Desktop Infrastructure (VDI). Microsoft 365 Apps for Enterprise only supports Remote Desktop Services (RDS) when purchased through a Volume Licensing Program. **To install on RDS you must use the shared computer activation method, and Apps for Enterprise obtained through CSP supports Shared Computer Activation**.^8^ Not available for Microsoft 365 Business Standard.^9^ Not available for Office Professional Plus 2013.^10^ Archiving and compliance features are supported with this version of Office, but the Exchange Online and SharePoint Online plans aren't included and must be purchased separately or used with supported on-premises server equivalents.^11^ Limited to policies for web apps and privacy policies for client apps.^12^ Limited to policies for web apps.^13^ The Azure Information Protection add-in for Office can be used to enable sensitivity labeling in these SKUs. It is not included but can be purchased as a separate add-on. For more information, see [Information Protection: Sensitivity labeling](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-365-security-compliance-licensing-guidance#information-protection-sensitivity-labeling).^15^ Specifically requires Microsoft 365 E5, Office 365 E5, EMS E5, Microsoft 365 Compliance, or Microsoft 365 E5 Information Protection & Governance.^16^ Not available for Office 365 E3.^17^ BHO support is an extension technology for Internet Explorer.^18^ OneNote app access to notebooks on SharePoint Server, SharePoint Online, OneDrive for Business, and Office 365.^19^ 3D Maps (Power Map for Excel) is not available for Office 2013 Professional Plus.^20^ Power Query is built into Excel 2016 and later and is available on the Data tab, in the Get & Transform Data group. For more information, see [About Power Query in Excel](https://support.microsoft.com/excel/about-power-query-in-excel).^21^ Only available for Microsoft 365 Business Premium.^22^ Volume activation for Office 365 E3 and Microsoft 365 Apps for enterprise are limited to installations on Windows Server 2008 R2 and newer with the RDS role enabled or Windows To Go installations. In either case, users accessing these installations need to be licensed users of Office 365 E3 or Microsoft 365 Apps for enterprise.

## Microsoft 365 apps availability in plans for Mac

The following Office applications are available for Microsoft 365 Apps for Enterprise for Mac and Office LTSC 2021 for Mac: [Microsoft Word](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-word), [Microsoft Excel](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-excel), [Microsoft PowerPoint](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-powerpoint), [Microsoft OneNote](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-onenote), [Microsoft Outlook](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-outlook), and [Microsoft Teams](/en-us/office365/servicedescriptions/teams-service-description). Office for Mac is supported on the three most recent versions of Mac OS. As new major versions of Mac OS are made generally available, Microsoft will stop supporting the oldest version and support the newest and previous two versions of Mac OS. Product functionality and feature availability may vary on older systems. To learn more, see [Microsoft 365 and Microsoft 365 apps Resources](https://products.office.com/office-system-requirements). The following Office applications aren't available for Microsoft 365 Apps for Enterprise for Mac and Office LTSC 2021 for Mac: [Microsoft Publisher](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-publisher), [Microsoft Access](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-access), and [Microsoft InfoPath](/en-us/office365/servicedescriptions/office-applications-service-description/office-applications#microsoft-infopath).

## Microsoft 365 apps and feature availability in Government plans

The following Office applications are available in the government clouds; however, some cloud-based capabilities may not be currently available, as indicated in [Office application and feature availability in Government plans](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/office-365-us-government#office-application-and-feature-availability-in-government-plans).

## Microsoft 365 Education

For more information regarding Microsoft 365 Education plans, go to the [Microsoft 365 Education](/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-education) page.

## Learn more

For more information about Microsoft 365 apps, check out the following resources:

- **Resources:** [Microsoft 365 and Microsoft 365 apps Resources](https://www.microsoft.com/microsoft-365/microsoft-365-and-office-resources).
- **Support Matrix:** [Windows and Microsoft 365 apps configuration support matrix](/en-us/lifecycle/office-windows-configuration-matrix).
- **Tech Community:** [Microsoft 365 - Microsoft Tech Community](https://techcommunity.microsoft.com/t5/microsoft-365/ct-p/microsoft365).
- **Messaging:** To stay informed of upcoming changes, including new and changed features, planned maintenance, or other important announcements, visit the Message Center. For more information, see [Message center](/en-us/microsoft-365/admin/manage/message-center).
- **Licensing Terms:** For licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/).
- **Accessibility:** Microsoft remains committed to the security of your data and the [accessibility](https://www.microsoft.com/trust-center/compliance/accessibility) of our services. For more information, see the [Microsoft Trust Center](https://www.microsoft.com/trust-center) and the [Office Accessibility Center](https://support.office.com/article/ecab0fcf-d143-4fe8-a2ff-6cd596bddc6d).
- **Privacy:** Your privacy is important to Microsoft. To learn how we protect your privacy, see [Microsoft's privacy statement](https://privacy.microsoft.com/privacystatement). For more information, go to [Microsoft Trust Center](https://www.microsoft.com/trust-center).

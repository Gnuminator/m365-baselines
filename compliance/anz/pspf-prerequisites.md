---
source: https://learn.microsoft.com/compliance/anz/pspf-prerequisites
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WZqfhwfaxcbSPlE+6E49Iu1/OnA="
last_modified: Sat, 05 Dec 2026 08:22:59 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/pspf-prerequisites
sha256: f1fcbdaf55944e71a6112aaecf3e7323ffc5f524f72e30f5e8ce5ec4f6fa3c5e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prerequisites for Microsoft Purview Information Protection for the Australian Government - PSPF

This article provides guidance for Australian Government organizations on the services and components that should be deployed to an organization to make best use of sensitivity labeling and other Microsoft Purview capabilities. Its purpose is to help organizations to understand the technical prerequisites for deployment of Microsoft Purview Information Protection to meet requirements outlined in the [Protective Security Policy Framework (PSPF)](https://protectivesecurity.gov.au) and [Information Security Manual (ISM)](https://www.cyber.gov.au/ism).

To make best use of the configurations outlined in this guide, organizations should implement the following core set of Microsoft 365 services:

- Exchange online
- Microsoft Office online or Microsoft 365 Apps Office clients
- SharePoint online
- Microsoft Teams

The configurations discussed in this guide refer to markings and classifications up to and including PROTECTED, organizations should also use PROTECTED environment requirements beyond the scope of this guide.

Note

Implementing a PROTECTED label doesn't automatically mean that the environment is suitable for housing PROTECTED data. Government organizations must have underlying controls in place as per the [Information Security Manual (ISM)](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism) and the [ASD's Blueprint for Secure Cloud](https://blueprint.asd.gov.au/). Additional controls should also be considered to address

## ASD Blueprint alignment

 ASD's Blueprint for Secure Cloud provides detailed configuration guidance for Microsoft Purview Information Protection and related Microsoft 365 services. Organizations should review the Blueprint guidance in conjunction with this article, in particular:

- [Microsoft Purview Design](https://blueprint.asd.gov.au/design/shared-services/purview/)
- [Sensitivity label taxonomies](https://blueprint.asd.gov.au/configuration/purview/information-protection/sensitivity-labels/)
- [Label publishing policies](https://blueprint.asd.gov.au/configuration/purview/information-protection/policies/publishing-policies/)
- [Data Loss Prevention (DLP) policies](https://blueprint.asd.gov.au/design/shared-services/purview/data-loss-prevention/)
- [Auto-labeling policies](https://blueprint.asd.gov.au/configuration/purview/information-protection/policies/auto-labeling-policies/)

The recommendations in this article are intended to complement and build on ASD Blueprint guidance. The ASD blueprint provides a standard configuration appropriate for most government entities, while the content included in this and associated articles builds on the standard and presents options for further enhancement of data security configurations.

## Microsoft Office client support

Client support is key to successful implementation of Microsoft Purview Information Protection capabilities. The clients used by users to interact with Office files, email, and other services, need to be label and Microsoft 365 aware in order to facilitate label application. Capabilities such as label recommendations (provided via [client-based auto-labelling](pspf-client-based-auto)) and in-client DLP features such as policy tips, are dependent on Office client version. This section discusses Microsoft Office client versions capable of this integration and seeks to identify any prerequisite work that is needed ahead of Purview deployment.

### Microsoft 365 Apps for Enterprise

[Microsoft 365 Apps](/en-us/deployoffice/about-microsoft-365-apps) is a version of Microsoft Office, which allows for integration with the Microsoft 365 suite of services. As Microsoft 365 is a cloud-based service that is continually evolving, the Microsoft 365 Apps version of the Office client receives a high frequency of updates to keep up with the cloud platform. This integration between the Office client and Microsoft 365 cloud services allows for a broader feature set to be made available to users than is achievable via standalone Office clients. Traditional clients offer a static feature-set and receive security updates, but typically don't receive newly released capabilities or access to cloud-centric capabilities.

For more information on update channels available to Microsoft 365 apps, see [Overview of update channels for Microsoft 365 Apps](/en-us/deployoffice/updates/overview-update-channels).

### Mac, iOS, and Android client support

New Purview features are typically made available to the Windows-based Microsoft 365 Apps version of the Office first and then to other Office versions. For the status of client versions capabilities, see [minimum versions for sensitivity labels in different clients](/en-us/microsoft-365/compliance/sensitivity-labels-versions). Organizations deploying Microsoft 365 should review this information to ensure that all desired capabilities are available on the versions being used by the organization.

### Microsoft 365 web clients

[Minimum versions for sensitivity labels in Microsoft 365 Apps](/en-us/microsoft-365/compliance/sensitivity-labels-versions) also includes information on features supported by Microsoft 365 web clients. This information should be reviewed to ensure that any sensitivity label capabilities required by your organization are available to web clients.

It's also worth noting that Microsoft Edge Chromium includes Microsoft Data Loss Prevention capabilities. Such capabilities can be added to other browsers like Chrome and Firefox via extensions. For example, [Microsoft Purview extension for Chrome](/en-us/purview/dlp-chrome-get-started) and [Microsoft Purview extension for Firefox](/en-us/purview/dlp-firefox-extension-get-started). These DLP capabilities can help to prevent the exfiltration of security classified or otherwise sensitive items, so should be considered for deployment if these browsers are being used in your organization.

## Mandating client requirements

Client applications that have an understanding of a user’s requirement to apply security classifications to items help us by forcing users to apply classifications at time of item creation. Once items are classified and marked, operational controls to protect the item's enclosed content can then be enforced. Such configuration is often referred to as 'Mandatory Labeling.' Within Microsoft 365 this is primarily achieved via a label policy option, which is discussed in [mandatory labeling](pspf-label-publishing#mandatory-labeling). Mandatory labeling allows us to meet Release 2026 Requirement 59:

| Requirement | Detail |
| --- | --- |
| PSPF Release 2026 Requirement 59 | The value, importance, or sensitivity of official information (intended for use as an official record) is assessed by the originator by considering the potential damage to the government, the national interest, organizations, or individuals that would arise if the information’s confidentiality were compromised. |

To demonstrate the importance of mandatory labeling, consider an email that sent without a protective marking first being applied, which could occur due to lack of client support. In such situations, we must assume that the user hasn't had an opportunity to assess the sensitivity of the enclosed information. We must therefore assume that distribution of the item is high risk. Options to enforce mandatory labeling can only be applied by clients that are aware of an organization’s Microsoft Purview configuration. Because of this, organizations should consider ensuring that users can only access Microsoft 365 services via clients that support such Microsoft Purview integration.

Restricting access to Microsoft 365 services through label-aware clients helps organizations meet both classification and access-control objectives. PSPF Section 9 requires information sensitivity to be assessed and classified appropriately, while PSPF Section 17 requires access to information to be limited according to business need and information sensitivity. Microsoft 365 access-control capabilities, including Data Loss Prevention (DLP), sensitivity label encryption, rely on accurate sensitivity labels being applied to items.

Enforcing the use of label-aware clients can be achived via Conditional Access policies requiring approved client apps. For more information on these capabilities, see [Require approved client apps or app protection policy](/en-us/entra/identity/conditional-access/policy-all-users-approved-app-or-app-protection).

## PDF integration

Windows-based Microsoft 365 Apps clients include the ability to maintain labels applied to Office documents when they're exported as PDF files. These PDFs maintain the protection settings that were applied to their source Office files, including encryption.

Protected PDF documents can be read in label-aware PDF readers including Microsoft Edge, Chrome, Foxit Reader, Nitro PDF, Gaaiho Doc and Adobe Reader.

Note

Acrobat Reader versions after the June 2022 release include the Microsoft Purview Information Protection plugin as part of the installer. For earlier versions, the plugin must be installed separately to support sensitivity labels. For more information, see [Microsoft Information Protection (MIP) for Acrobat and Acrobat Reader](https://helpx.adobe.com/acrobat/kb/mip-plugin-download.html).

Government organizations should deploy and use label-aware PDF clients or client plugins. Such clients help to maintain clear identification of sensitive information and application of controls when items are exported to PDF.

Important

Documents exported to PDF will maintain their sensitivity label and associated protection settings, but documents that are printed to PDF will not. Printing a document to PDF essentially uses a virtual printer that can remove the item's metadata, sensitivity label and protection settings, exactly as would occur when a physical document is printed. Organizations should consider strategies for mitigating the risks associated with printing to PDF. This could include disabling print to PDF functionality or EndPoint DLP policies to prevent printing of items with certain sensitivity labels applied. Optical Character Recognition can also help to mitigate risk of printed pdf's by allowing DLP controls to apply to image-based content.

### Optical Character Recognition

Optical Character Recognition (OCR) can be used to scan the content of images and image-based PDFs. Once scanned, Microsoft Purview capabilities such as Data Loss Prevention (DLP) can apply to them. OCR can also improve the effectiveness of content discovery, auto-labeling, and other Microsoft Purview classification capabilities when sensitive information is stored in image-based content. OCR can be particularly effective when used to identify content markings via Sensitive Information Types. [SITs to identify protective markings](pspf-identifying-info#sits-to-identify-protective-markings) includes a list of SITs that can be configured and used to identify protective markings. Once these SITs are configured and OCR enabled, SharePoint will index the text from image-based content and identify whether they contain a protective marking. If a protective marking is identified the image-based item can be protected via any DLP policies targeting the associated SIT. SIT-based DLP policy examples that would apply to indexed image-based content can be found in [Controlling email of marked information](pspf-protecting-sensitive#controlling-email-of-marked-information).

For more information on the configuration and use of OCR, see [Learn about optical character recognition in Microsoft Purview](/en-us/purview/ocr-learn-about).

## Required licensing

Entry level use of Purview Information Protection capabilities requires an E3 license. However, most Government organizations should consider using Microsoft 365 E5 (or equivalent Microsoft Purview Suite add-ons) to better provide for their data security requirements.

The following table has a subset of common government use cases and their minimum required license to perform that use case.

| Use Case | License |
| --- | --- |
| Manually apply a sensitivity label to items. | E3 |
| Prevent the distribution of labeled items to unauthorized users. | E3 |
| Apply subject markings to labeled items to indicate item sensitivity. | E3 |
| Automatically apply sensitivity labels based on markings applied by other organizations. | E5 |
| Monitor and report on label usage across the environment. | E5 |
| Apply labels to meetings and calendar items. | E5 |
| Recommend the application of a sensitivity label based on detection of sensitive content. | E5 |
| Monitor and control the use of labeled items on devices. | E5 |
| Identify malicious users based on activity with labeled or otherwise sensitive items. | E5 |
| Detect sensitive content and controls its distribution via Teams chat. | E5 |

Compliance capabilities included in Microsoft 365 E5 provide automation and advanced controls that can help organizations to reach higher levels of compliance and data security maturity.

An important factor to achieving higher levels of compliance maturity is the use of [sensitivity auto-labeling](pspf-auto-labeling-overview). Auto-labeling allows Government organizations to honor classifications that have been applied externally. If an email is classified and marked by one entity, when sent to a second entity the item is still marked but, by default isn't labeled. Because the email lacks a label, it's out of scope of a range of label-based data security controls, such as DLP policies. Auto-labeling allows for protective markings (as defined in [Australian Government Email Protective Marking Standard](https://www.protectivesecurity.gov.au/pspf-annual-release/pspf-standards)) to be interpreted on email as it is received. Once interpreted, a matching label is applied during transmission, ensuring that all relevant controls apply to the item from that point forward. This will include DLP policies restricing Copilot from accessing items with certain sensitivity labels applied.

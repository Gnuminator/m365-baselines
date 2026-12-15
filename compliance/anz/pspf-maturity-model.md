---
source: https://learn.microsoft.com/compliance/anz/pspf-maturity-model
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4dAwzHCT3XnU81NjvO18U6rm40A="
last_modified: Sat, 05 Dec 2026 08:22:58 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/pspf-maturity-model
sha256: 211e5a0e709bf6055c46648f99601db7ab32944495133ef52f4c4911e16e737f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Purview Information Protection maturity model for the Australian Government - PSPF

This article is provided as part of the [Australian Government Information Protection Guide](pspf-overview) and is intended to help organizations to navigate the range of scenarios and configuration options explored in the guide. The stages and capabilities listed in this model show best practice in terms of basic (level 1) compliance configuration, as well as showing the opportunities available to increase maturity towards levels 2 and 3.

Microsoft Purview configurations in this model align as closely as possible with requirements of the [Protective Security Policy Framework (PSPF)](https://www.protectivesecurity.gov.au/) and [Information Security Manual (ISM)](https://www.cyber.gov.au/ism). As organizations move through maturity levels, their ability to protect data increases along with their conformance with these Australian Government frameworks.

## Maturity Level 1

Maturity level 1 established foundational capabilities of sensitivity labeling and Data Loss Prevention (DLP). It ensures that items are marked appropriately so that classifications are consistent with those applied by other government organizations. It includes DLP controls to protect security classified and otherwise sensitive information and auto-labeling configurations to ensure that classifications placed on items received from external government organizations are maintained along with relevant data security controls.

### Level 1 - Sensitivity Labels

| Capability | Sections |
| --- | --- |
| A sensitivity label taxonomy that includes all required classifications (for example, UNOFFICIAL, OFFICIAL, etc.) | [Sensitivity label taxonomy](pspf-required-labels) |
| Sensitivity Label content markings | [Sensitivity label content marking](pspf-label-configuration#sensitivity-label-content-marking) |
| Sensitivity label policy configuration that includes mandatory labeling and label change justification | [Label policy settings](pspf-label-publishing#label-policy-settings) |
| Sensitivity label more info URL published with learning and self-help material | [Custom help page](pspf-label-publishing#custom-help-page) |

### Level 1 - Data Loss Prevention

| Capability | Sections |
| --- | --- |
| DLP policies applying protective markings (subject and x-headers) to email | [Email marking strategies](pspf-dlp-marking) |
| DLP policies protecting security classified items (OFFICIAL: Sensitive and above) | [Preventing inappropriate distribution of security classified information](pspf-protecting-classified) |
| DLP policies protecting sensitive information (health, personal data, financial, etc.) | [Preventing inappropriate distribution of sensitive information](pspf-protecting-sensitive) |
| Enablement of DLP Analytics | [Continuous DLP policy improvement via DLP Analytics](pspf-protecting-sensitive#continuous-dlp-policy-improvement-via-dlp-analytics) |

### Level 1 - Autolabeling

| Capability | Sections |
| --- | --- |
| Autolabelling of email during transport based on PSPF markings (x-header and subject) | [Labeling of email during transport](pspf-service-based-auto#labeling-of-email-during-transport) |
| Label recommendations when protective markings are detected | [Recommendations based on external agency markings](pspf-client-based-auto#recommendations-based-on-external-agency-markings) |

### Level 1 - Insider Risk Management

| Capability | Sections |
| --- | --- |
| Enablement of Insider Risk Management Analytics | [Insider Risk Management Analytics Insights](pspf-insider-risk.md#Insider Risk Management-analytics-insights) |

## Maturity Level 2

Maturity level 2 builds on level 1 capabilities. It extends sensitivity label capabilities to sites, teams, and meetings. Level 2 requires some business analysis in terms of data classification as it introduces organization specific considerations to DLP and auto-labeling. It includes DLP policies to help prevent data spills and Insider Risk Management configuration to monitor for risky user activity.

### Level 2 - Sensitivity Labels

| Capability | Sections |
| --- | --- |
| Meeting and calendar item sensitivity label scope | [Sensitivity labeling for calendar items and Teams meetings](pspf-calendar-items) |
| Groups and Sites label settings configured | [Sensitivity Label Groups and sites configuration](pspf-groups-sites) |

### Level 2 - Data Classification

| Capability | Sections |
| --- | --- |
| Identification of organization specific sensitive information through custom Sensitive Information Types (SITs) | [Custom Sensitive Information Types](pspf-identifying-info#custom-sensitive-information-types) |
| Investigation of existing classifier success in matching organization specific info | [Trainable Classifiers](pspf-identifying-info#trainable-classifiers) |

### Level 2 - Data Loss Prevention

| Capability | Sections |
| --- | --- |
| DLP policies preventing data spill (higher than permitted classifications) | [Blocking transmission of nonpermitted classifications](pspf-preventing-classifications) |
| DLP policies protecting organization specific sensitive info | [Controlling sharing of sensitive information through DLP](pspf-protecting-sensitive#controlling-sharing-of-sensitive-information) |
| Inclusion of advanced classifiers in DLP policy conditions to reduce false positives | [Utilizing DLP policy templates for controlling email of sensitive information](pspf-protecting-sensitive#utilizing-dlp-policy-templates-for-controlling-email-of-sensitive-information) [Named entity sensitive information types](pspf-identifying-info#named-entity-sensitive-information-types) |

### Level 2 - Autolabeling

| Capability | Sections |
| --- | --- |
| Label recommendations provided to users when sensitive information is detected | [Recommending labels based on sensitive content detection](pspf-client-based-auto#recommending-labels-based-on-sensitive-content-detection) |
| Automatic labeling of files at rest in SharePoint and OneDrive locations | [Labeling existing items at rest](pspf-service-based-auto#labeling-existing-items-at-rest) |

### Level 2 - Insider Risk Management

| Capability | Sections |
| --- | --- |
| Enablement of policies aligning with priority DLP (for example, exfiltration of security classified items) | [Insider Risk Management Scenario 1: Attempted exfiltration](pspf-insider-risk.md#Insider Risk Management-scenario-1-attempted-exfiltration) |
| Enablement of policies prioritizing classified items | [Insider Risk Management Scenario 2: Malicious label downgrade](pspf-insider-risk.md#Insider Risk Management-scenario-2-malicious-label-downgrade) |

## Maturity Level 3

Level 3 expands sensitivity labeling coverage to legacy items and introduces label-based encryption to boost data protection. It also introduces several more advanced data classification techniques and works towards application of security classifications to the entire data estate. It includes automatic mitigation of malicious insider activities via Adaptive Protection.

### Level 3 - Sensitivity Labels

| Capability | Sections |
| --- | --- |
| Application of labels to legacy locations | [View and manage sensitivity labels in the SharePoint admin center](/en-us/purview/sensitivity-labels-teams-groups-sites#view-and-manage-sensitivity-labels-in-the-sharepoint-admin-center) |
| Enablement of item encryption to protect unauthorized access to classified items | [Sensitivity label encryption for Australian Government](pspf-label-encryption) |

### Level 3 - Data Classification

| Capability | Sections |
| --- | --- |
| Enablement of Exact Data Match and/or document fingerprinting | [Exact data match sensitive information types](pspf-identifying-info#exact-data-match-sensitive-information-types) [Document fingerprinting](pspf-identifying-info#document-fingerprinting) |
| Enablement of OCR capabilities to enable DLP for images and scanned items | [Optical Character Recognition](pspf-identifying-info#optical-character-recognition) |

### Level 3 - Data Loss Prevention

| Capability | Sections |
| --- | --- |
| DLP policies to identify and protect email with lowered classifications | [Protecting items with lowered classifications](pspf-protecting-sensitive#protecting-items-with-lowered-classifications) |
| Extension of DLP capabilities to EndPoint and Defender for cloud apps | [Preventing the upload of security classified items to unmanaged locations](pspf-protecting-classified#preventing-the-upload-of-security-classified-items-to-unmanaged-locations) [Prevent copying or printing of security classified items](pspf-protecting-classified#prevent-copying-or-printing-of-security-classified-items) |

### Level 3 - Autolabeling

| Capability | Sections |
| --- | --- |
| Automatic labeling of items with legacy classifications | [Recommendations based on historical markings](pspf-client-based-auto#recommendations-based-on-historical-markings) [Autolabeling items with historical classifications](pspf-service-based-auto#auto-labeling-items-with-historical-classifications) |
| Automatic labeling of items marked via document properties | [Identifying sensitive information via document property](pspf-identifying-info#document-properties) |
| Automatic labeling of cold data | [On-demand classification (preview)](/en-us/purview/on-demand-classification) |
| Automatic labeling of email generated via calendar items via paragraph markings | [Recommending labels based on paragraph markings](pspf-client-based-auto#recommending-labels-based-on-paragraph-markings) |

### Level 3 - Insider Risk Management

| Capability | Sections |
| --- | --- |
| Configuration of adaptive protection to automatically restrict high risk users | [Adaptive Protection](pspf-insider-risk#adaptive-protection) |

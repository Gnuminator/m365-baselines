---
source: https://learn.microsoft.com/purview/ediscovery-manage-legal-investigations
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "G6u3wrY0R66nH/D1Ocsovp7V3Xo="
last_modified: Thu, 10 Dec 2026 19:53:53 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/ediscovery-manage-legal-investigations
sha256: 051f126da595d46aca011ab4c7ce2746e17dc31cd9b3ed671464557ca2dbcefa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage legal investigations in Microsoft 365

Caution

Microsoft retired all classic eDiscovery experiences on August 31, 2025. This retirement includes classic [Content Search](ediscovery-content-search-overview), classic [eDiscovery (Standard)](ediscovery-standard-get-started), and classic [eDiscovery (Premium)](ediscovery-overview).

The guidance in this article only applies to organizations hosted in Microsoft 365 operated by 21Vianet (China). If your organization isn't hosted by 21Vianet, use the guidance for the [new eDiscovery experience](edisc) in the [Microsoft Purview portal](https://purview.microsoft.com).

Organizations have many reasons to respond to a legal case involving certain executives or other employees in your organization. This might involve quickly finding and retaining for further investigation-specific information in email, documents, instant messaging conversations, and other content locations used by people in their day-to-day work tasks. You can perform these and many other similar activities by using the eDiscovery case tools in the Microsoft Purview portal.

## Manage legal investigations with eDiscovery cases

eDiscovery cases let you control who can create, access, and manage eDiscovery cases in your organization. Use cases to add members and control what types of actions they can perform, place a hold on content locations relevant to a legal case, and use the Content Search tool to search the locations on hold for content that might be responsive to your case. Then you can also export and download those results for further investigation by external reviewers.

- [Manage your eDiscovery workflow](ediscovery-standard-get-started) by creating and using eDiscovery cases for every legal investigation your organization has to undertake.
- [Assign eDiscovery permissions](ediscovery-assign-permissions) to control who can create and manage eDiscovery cases in your organization.
- [Set up compliance boundaries](ediscovery-set-up-compliance-boundaries) to control the user content locations that eDiscovery managers can search.
- [Search for content](ediscovery-content-search-overview) in your organization.

### Use scripts for advanced scenarios

Like the previous section that listed scripts for content search scenarios, we've also created some Security & Compliance PowerShell scripts to help you manage eDiscovery cases.

- [Create an eDiscovery hold report](ediscovery-create-a-report-on-holds-in-cases) that contains information about all holds associated with eDiscovery cases in your organization.
- [Add mailboxes and OneDrive locations](ediscovery-use-a-script-to-add-users-to-a-hold) for a list of users to an eDiscovery hold.

## Manage legal investigations with the eDiscovery (Premium) solution in Microsoft 365

The Microsoft Purview eDiscovery (Premium) solution in Microsoft 365 builds on the existing eDiscovery and analytics capabilities in Office 365. This new solution, called *eDiscovery (Premium)*, provides an end-to-end workflow to preserve, collect, review, analyze, and export content that's responsive to your organization's internal and external investigations. It also lets legal teams manage the entire legal hold notification workflow to communicate with custodians involved in a case.

eDiscovery (Premium) requires an E5 subscription for your Microsoft 365 or Office 365 organization. For more information about licensing, see [Set up eDiscovery (Premium)](ediscovery-premium-get-started#step-1-verify-and-assign-appropriate-licenses).

Here's a quick overview of the built-in workflow in eDiscovery (Premium). For more information, see [Manage the eDiscovery (Premium) workflow](ediscovery-create-and-manage-cases#manage-the-workflow).

- [Create a case](ediscovery-create-and-manage-cases#create-a-case) to get started.
- [Manage custodians](ediscovery-managing-custodians) by adding them to a case and placing a legal hold on content in their mailbox, OneDrive account, and Microsoft Teams they're members of.
- [Manage communications](ediscovery-managing-custodian-communications) with custodians by automating the legal hold notification process.
- [Index custodian data](ediscovery-processing-data-for-case) and fix indexing errors so you can effectively collect data for your investigations.
- [Collect data](ediscovery-collections) for a case and add [add it to a review set](ediscovery-collections) for further investigation.
- [View](ediscovery-view-documents-in-review-set) documents, [query](ediscovery-review-set-search) data, and [tag](ediscovery-tagging-documents) items in a review set.
- [Analyze case data](ediscovery-analyzing-data-in-review-set) with advanced analytics tools.
- [Export case data](ediscovery-exporting-data) for review by outside counsel.
- [Manage long-running jobs](ediscovery-managing-jobs) in eDiscovery (Premium).

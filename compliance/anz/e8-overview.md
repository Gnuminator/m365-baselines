---
source: https://learn.microsoft.com/compliance/anz/e8-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "VEkOKIBR8GaAowWdQVkxKRZfU/8="
last_modified: Fri, 04 Dec 2026 11:29:49 GMT
learn_updated_at: 2025-10-08T17:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/e8-overview
sha256: bc66e95a9bb95e770491a1fff808e875170a7e6038efd53faa60b2c1e4980ab0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# ACSC Essential Eight - Essential Eight

The [Australian Cyber Security Centre (ACSC)](https://www.cyber.gov.au/) leads the Australian Government’s efforts to improve cyber security. The ACSC recommends all Australian organizations implement the Essential Eight mitigation strategies from the ACSC’s Strategies to Mitigate Cyber Security Incidents as a baseline. The baseline, known as the Essential Eight, are foundational cyber security measures that make it much harder for adversaries to compromise systems.

The Essential Eight maturity levels allow organizations to assess the appropriateness of their cyber security measures against common threats in the current interconnected technology landscape.

## Audience

The Essential Eight (Maturity Level 2) is a mandatory requirement for all Australian noncorporate Commonwealth entities subject to the [PGPA (Public Governance, Performance, and Accountability) Act](https://www.legislation.gov.au/Series/C2013A00123) (as per [PSPF (Protective Security Policy Framework) Section 14.2](https://www.protectivesecurity.gov.au/publications-library/pspf-guidelines)). For more information about Australian Government advice on PGPA legislation, associated instruments, and policies, see [PGPA legislation, associated instruments, and policies](https://www.finance.gov.au/government/managing-commonwealth-resources/pgpa-legislation-associated-instruments-and-policies).

This guidance is intended for security advisers, security assessors, system architects, and decision makers who wish to assess an organization’s maturity level. The guidance also provides details on how to implement the necessary controls to achieve the required maturity level.

These documents represent *Consumer Guidance* for the purposes of the cloud security assessment process. This material should also be considered and referenced within Microsoft’s relevant [IRAP (Information Security Registered Assessors Program) Assessment Reports](https://servicetrust.microsoft.com/Viewpage/AustraliaIRAP) (for example, Azure IRAP Assessment) and ACSC advice.

If you require more information on Essential Eight, contact Essential-8@Microsoft.com.

## What are the Essential Eight pillars?

See the following articles to learn about each pillar and how you can implement the controls to achieve a maturity level.

- [Application Control](e8-app-control)
- [Patch Applications](e8-patch-app)
- [Configure Microsoft Office Macro Settings](e8-macro)
- [User Application Hardening](e8-app-harden)
- [Restrict Administrative Privileges](e8-admin)
- [Patch Operating Systems](e8-patch-os)
- [Multifactor authentication](e8-mfa)
- [Regular Backups](e8-backups)

## Microsoft licensing for the Essential Eight

The Microsoft 365 License Maps portal publishes a summary of the licenses and toolsets required to implement the Essential Eight controls across the maturity levels. The Essential Eight License Map is available as an [interactive version](https://m365maps.com/australia.htm) and a [downloadable version](https://m365maps.com/files/Essential-8.htm).

Note

These license maps have been built by Microsoft employees as a community project and are not official documents from Microsoft.

## Moving from Essential Eight implementation to monitoring and continuous compliance

Essential Eight assessment and remediation using these documents is a point in time activity to achieve the desired maturity level.

However, to maintain security policies and/or compliance baselines, Microsoft recommends using these guides with the objective to stay continually compliant by preventing compliance drift by using [Microsoft Purview Compliance Manager](/en-us/microsoft-365/compliance/compliance-manager).

[Purview Compliance Manager Essential Eight Premium templates](/en-us/microsoft-365/compliance/compliance-manager-templates-list#asia-pacific-countriesregions) are available on Essential Eight at all three levels to automate and assist from a monitoring, continuous assessment, and configuration drift/configuration management perspective.

Additionally, there are premium templates for IRAP compliance at *Official* and *Protected* for Australian organizations requiring this level assurance.

## Microsoft Copilot for Microsoft 365

[Copilot for Microsoft 365](/en-us/microsoft-365-copilot/microsoft-365-copilot-overview#copilot-integration-with-graph-and-microsoft-365-apps) operates within the context of the existing Office applications, including Teams, Mobile apps, and Office for the Web. As such, Copilot for Microsoft 365 inherits your existing Essential Eight controls and posture.

Note

Currently, Copilot for Microsoft 365 will not operate on a Macro-enabled Office document.

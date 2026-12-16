---
source: https://learn.microsoft.com/security/zero-trust/assessment/uninstall
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "qVhGnzhM0A1uiyiQjDfN9Y6MhvE="
last_modified: Fri, 04 Dec 2026 08:56:06 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/assessment/uninstall
sha256: 303f46b324c5a94cdffa52d2b75d1ebfd90fe837d5e09ef63d3978ff1fe32e3f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remove the Zero Trust Assessment

Remove Zero Trust Assessment packages and data when you no longer need them. Keep cleanup scoped to the assessment resources you intend to retire, without removing shared modules or access used by other tools. Before cleanup, identify the affected packages and outputs, and review your retention requirements.

## Prerequisites

- Identification of the assessment packages, output directories, and manually created diagnostic packages you intend to remove.
- Your organization's retention requirements for reports, exports, and logs.

## Remove assessment packages

Close assessment sessions before removing the packages they use.

1. Close the PowerShell sessions running the assessment.
2. Remove installed assessment versions:

    ```powershell
    Uninstall-PSResource ZeroTrustAssessment -Version '*'
    ```
3. If the legacy `ZeroTrustAssessmentv2` package is installed, remove it separately with `Uninstall-PSResource ZeroTrustAssessmentv2 -Version '*'`.
4. Review the isolated [dependency cache](get-started#bundled-powershell-modules) separately from the package. Don't remove it while any assessment session is using it.

For a routine stable package update instead of removal, see [Install the PowerShell modules](get-started#install-the-powershell-modules).

## Clean up resources

Package removal and data/access cleanup are separate tasks. Review each location before deleting anything.

1. Delete only the assessment output directories and manually created diagnostic packages you intend to remove. Reports and exports can contain sensitive tenant information.
2. Review the [extended PSFramework log location](troubleshooting#logs-and-diagnostic-files) under your retention policy. Those logs are outside the assessment output directory and can include other PSFramework-using tools.
3. If retiring a dedicated app registration, review and remove its grants and resource-role assignments before deleting it. Don't delete a shared Microsoft Graph PowerShell application or revoke shared consent without assessing the impact on other tools.

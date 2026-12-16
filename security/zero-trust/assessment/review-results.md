---
source: https://learn.microsoft.com/security/zero-trust/assessment/review-results
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "AFSQ+/2Z14gkSAveCVPlH3RjU8s="
last_modified: Fri, 04 Dec 2026 08:56:06 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/assessment/review-results
sha256: 32fc2268ffb92d4e2ceaac095a05cbee49eaa919ef1404a208e49000fa54ee22
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Review Zero Trust Assessment Results

Use Zero Trust Assessment reports to review findings across seven pillars, investigate incomplete coverage, and plan security improvements. You can also import mapped findings into Zero Trust Workshop task notes.

Start with generated reports and authorized access to their output directory. The reports and integration described here reflect the development source. Published packages can differ.

## Prerequisites

- Completion of [Run and resume an assessment](run-assessment), with generated reports available.
- Authorized access to the protected assessment output directory. Reports and exports can contain tenant configuration and personal information.

## Review assessment results

In the following paths, `<Path>` is the output directory you provide to `Invoke-ZtAssessment -Path`, or `.\ZeroTrustReport` by default. The screenshots use [synthetic data from the public demo](https://microsoft.github.io/zerotrustassessment/demo/), not a real tenant.

1. Open a generated report:

    - `<Path>\ZeroTrustAssessmentReport.html` is the redesigned report, opened by default.
    - `<Path>\ZeroTrustAssessmentReport-classic.html` is the classic report.

    If the run used `-NoBrowser`, open the report yourself.
2. Review the **Overview** for tenant summaries and assessment results across Identity, Devices, Network, Data, Infrastructure, security operations (SecOps), and AI.

    [![Screenshot of synthetic tenant counts and assessment results across seven Zero Trust pillars.](media/zero-trust-assessment-overview.png)](media/zero-trust-assessment-overview.png#lightbox)
3. Open a pillar and filter results by risk and status.

    [![Screenshot of Identity assessment results with risk and status filters and synthetic findings.](media/zero-trust-assessment-identity.png)](media/zero-trust-assessment-identity.png#lightbox)
4. Select a result to read its findings and supporting guidance. See the [assessment terminology](glossary) for the documented ratings.

    [![Screenshot of a synthetic failed assessment check with its risk, findings, and evaluation details.](media/zero-trust-assessment-detail.png)](media/zero-trust-assessment-detail.png#lightbox)
5. Check skipped tests and errors, not just passed and failed results. An unavailable service, license, or permission can leave part of the tenant unassessed. Investigate these outcomes with the [access reference](permissions) and [troubleshooting guide](troubleshooting).

The assessment doesn't apply remediation. Use the findings and supporting guidance to plan changes.

## Import results into Zero Trust Workshop

Report generation also creates `<Path>\zt-export\ZeroTrustWorkshop.json`. Import this file to bring mapped findings into Workshop task notes.

1. Locate `ZeroTrustWorkshop.json` in your protected assessment output directory.
2. Open [Zero Trust Workshop](https://aka.ms/ztworkshop) and import that JSON file.
3. Review the imported notes with the following limitations in mind.

### Current limitations

The integration is experimental and generated on a best-effort basis alongside the reports.

- Skipped tests are omitted. Other outcomes are represented in the notes.
- Notes are limited to 1,000 characters per task, including the header.
- A finding longer than 200 characters is compacted to its test title. Excess findings can be omitted, with an indication of how many remain.
- Exported task status is `not-reviewed`. Assessment findings don't automatically mark Workshop tasks complete.

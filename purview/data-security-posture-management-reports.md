---
source: https://learn.microsoft.com/purview/data-security-posture-management-reports
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "eWdXwK+EKEGqEs6Po6Y48OtHs5U="
last_modified: Wed, 09 Dec 2026 06:49:11 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/data-security-posture-management-reports
sha256: 67883c5c1a91e7aab4491238ad54257c1ee6a7413cff7eb1ca4ec077db9f982d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Data Security Posture Management analytics trends and reports - (classic)

Note

This article is for the **classic** version of Data Security Posture Management, now replaced with a new version that expands coverage to more data sources, introduces guided workflows for proactive risk management, and streamlines data security operations so you can more confidently adopt AI across your digital estate.

These improvements won't be added to this classic version so we invite you to try the new [Data Security Posture Management](data-security-posture-management-learn-about).

Data security posture management (DSPM) analytics trends and reports help you quickly view the unprotected and protected sensitive assets and potentially risky user activities in your organization.

## Working with reports

For each report, use the following features to help filter, review, evaluate, and export DSPM insights:

- **Charts**: Hover on specific areas of report information for metrics and more details about insights.
- **Customize columns**: Select **Customize columns** to add or remove columns and associated information from a report.
- **Export**: Select **Export** to create a .csv file that contains the values included in a report.

## Analytics reports

- **Unprotected sensitive assets across data sources**: This report displays the location of sensitive assets containing one or more classifiers (sensitive information types, exact data match classifiers, trainable classifiers) and:

    - Aren't protected by a data loss prevention (DLP) policy that restricts exfiltration activities.
    - Don't have a sensitivity label applied that controls access.
- **Users performing top risk-related activities on unprotected sensitive assets**: This report displays the number of users flagged by [Insider Risk Management](insider-risk-management-activities) (departing users, potentially disgruntled users, high risk users, potential high impact users, potentially risky users) who recently performed activities containing sensitive assets that:

    - Contain any type of classifier (sensitive information types, exact data match classifiers, trainable classifiers) that aren't protected by a DLP policy that blocks access or don't have a sensitivity label applied that control access.

## Trends

You can view trends on the **Overview** page. They help you see the recent history of sensitive data assets and user activities in your organization. Trends help you monitor your data security posture over time and track the status of protected assets. When you hover over specific points in the trends, you can view details about that point in time or area.

- **Sensitive assets labeled (automatically + manually)**: Percentage of assets per week that have sensitivity labels applied, either manually by users or automatically by auto-labeling policies.
- **Sensitive assets protected by at least one DLP policy**: Percentage of sensitive assets in your organization that contain any type of classifier (sensitive information types, exact data match classifiers, trainable classifiers) and are protected by at least one DLP policy.
- **Potentially risky users**: Number of users per week who are assigned insider risk severity levels (*Low*, *Medium*, *High*) based on activity detected by Insider Risk Management policies.

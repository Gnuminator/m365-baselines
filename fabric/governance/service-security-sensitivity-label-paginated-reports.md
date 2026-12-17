---
source: https://learn.microsoft.com/fabric/governance/service-security-sensitivity-label-paginated-reports
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "fNhyNiR+pHtNLIOBUvABGsI0QFY="
last_modified: Sat, 05 Dec 2026 05:35:22 GMT
learn_updated_at: 2026-11-24T18:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/fabric/governance/service-security-sensitivity-label-paginated-reports
sha256: 7d6018cb6a3d0af7cd7c66eaaa086a8db2a83cadaa30230340494d35a33d1727
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sensitivity label support for paginated reports - Microsoft Fabric

Sensitivity labels can be applied to paginated reports hosted in the Power BI service. After uploading a paginated report to the service, apply the label to the report just as you would to a [regular Power BI report](/en-us/power-bi/enterprise/service-security-apply-data-sensitivity-labels#apply-sensitivity-labels-in-the-power-bi-service).

When you export data from a labeled paginated report to a supported file type (Excel, PDF, PPTX, and Word), the sensitivity label on the paginated report is applied to the exported file.

Sensitivity labels on paginated reports are included in the [OneLake catalog insights](onelake-catalog-govern), and can be audited (label-change audits only) and modified by public APIs, just like labels on regular Power BI reports.

## Considerations and limitations

- [Downstream inheritance](service-security-sensitivity-label-downstream-inheritance) isn't supported. The label of an upstream model won't propagate down to its downstream paginated reports. Likewise, the label of a paginated report won't propagate down to the report’s downstream content.
- [Mandatory labeling](mandatory-label-policy) doesn't apply to paginated reports.

## Paginated Report visuals

A Paginated Report visual is a special type of visual that you can include in a regular Power BI report. It renders a selected paginated report inside the regular Power BI report.

When a supported file type is exported from a Paginated Report visual that is included in a Power BI report, and the original paginated report being rendered in the visual has a sensitivity label, the exported file inherits the sensitivity label of the original paginated report. If the original paginated report doesn't have a label, the exported file inherits the label of the Power BI report, if it has one.

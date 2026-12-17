---
source: https://learn.microsoft.com/power-bi/transform-model/desktop-bidirectional-filtering
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "btMJAdEnqNRZpHJ64vxe37H4g0o="
last_modified: Fri, 04 Dec 2026 10:20:12 GMT
learn_updated_at: 2026-05-21T22:06:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-bidirectional-filtering
sha256: 59198847150ba75547ea37abe65819bb8ab41713ada9854791bf8426d3f781c3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Bidirectional cross-filtering in Power BI Desktop - Power BI

When filtering tables to create the appropriate view of data, report creators and data modelers face challenges determining how to apply filters to a report. Previously, the table's filter context was held on one side of the relationship, but not the other. This arrangement often required a complex Data Analysis Expressions (DAX) formula to get the wanted results.

With bidirectional cross-filtering, report creators and data modelers now have more control over how they can apply filters when working with related tables. Bidirectional cross-filtering enables them to apply filters on *both* sides of a table relationship. You can apply the filters by propagating the filter context to a second related table on the other side of a table relationship.

## Enable bidirectional cross-filtering for DirectQuery

You can enable cross-filtering in the **Edit relationship** dialog box. To enable cross-filtering for a relationship, you must configure the following options:

- Set **Cross filter direction** to **Both**.
- Select **Apply security filter in both directions**.

    ![Screenshot of the Edit relationship dialog box with Cross filter direction set to both and the checkbox to Apply security filter in both directions selected.](media/desktop-bidirectional-filtering/bidirectional-filtering_2.png)

Note

When creating cross filtering DAX formulas in Power BI Desktop, use *UserPrincipalName*. This field is often the same as a user's sign-in, for example *joe@contoso.com*, instead of *UserName*. As such, you might need to create a related table that maps *UserName* or *EmployeeID* to *UserPrincipalName*.

For more information and for examples of how bidirectional cross-filtering works, see the [Bidirectional cross-filtering for Power BI Desktop whitepaper](https://download.microsoft.com/download/2/7/8/2782DF95-3E0D-40CD-BFC8-749A2882E109/Bidirectional%20cross-filtering%20in%20Analysis%20Services%202016%20and%20Power%20BI.docx).

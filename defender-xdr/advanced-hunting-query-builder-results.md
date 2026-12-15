---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-query-builder-results
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "8blvmN+kHGDMtRXTIlJQFMhhXbU="
last_modified: Mon, 14 Dec 2026 12:32:23 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-query-builder-results
sha256: 2511b1f70b6fd08f2693b66550f3d4636251e5c3f3fb548c03a3bec64c3a53f6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Work with query results in guided mode for hunting in Microsoft Defender XDR - Microsoft Defender XDR

Important

Some information relates to prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

This article explains how to view and work with query results in guided mode for advanced hunting, including exporting results, reviewing runtime and resource usage information, and customizing which columns appear.

In hunting using guided mode, the results of the query appear in the **Results** tab.

![Screenshot of the Results tab showing query output in guided mode for advanced hunting](media/advanced-hunting-query-builder-results/35-query-results.png)

You can work on the results further by exporting them to a CSV file. Selecting **Export** downloads the CSV file for your use.

You can view other information in the Results view:

- Number of records in the results list (beside the Search button)
- Duration of the query run time
- Resource usage of the query

## View more columns

A few standard columns are included in the results for easy viewing.

To view more columns:

1. Select **Customize columns** in the upper right-hand portion of the results view.
2. In the **Customize columns** pane, select the columns to include in the results view and clear the columns to hide.

    ![Screenshot of the Customize columns picker showing available columns to control which fields appear in query results](media/advanced-hunting-query-builder-results/36-columns.png)
3. Select **Apply** to view results with the added columns. Use the scroll bars if necessary.

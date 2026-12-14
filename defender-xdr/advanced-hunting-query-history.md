---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-query-history
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "fvIm8x68pDA4ZCTbRIG9aBXtDvQ="
last_modified: Mon, 14 Dec 2026 13:40:30 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-query-history
sha256: 6f5b819e449cfa8c2d48f775c1969b8b19239c1ab3d64fd9168b0a1bafdd1ba2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Rerun queries in query history - Microsoft Defender XDR

## Query history overview

Important

Some information relates to prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

Your previous queries appear in the **Query history** tab in the lower half of the advanced hunting page. You can rerun past queries even after closing the tab where they ran.

## View the query history tab

To view your query history, select the **Query history** tab.

[![Screenshot of the query history pane in advanced hunting](media/advanced-hunting-query-history/advanced-hunting-query-history.png)](media/advanced-hunting-query-history/advanced-hunting-query-history.png#lightbox)

Recent queries appear with the newest first. The list keeps up to 30 queries from the last 28 days.

By default, **Query history** shows these columns:

- Time - when the query started
- Query
- Query time - how long the query took
- State - whether the query finished, failed, or was throttled

To hide columns, select **Customize columns**.

## Rerun queries from query history

To reuse a previous query, select it. The **Run query** and **Use in editor** options appear.

[![Screenshot of the query history functions in advanced hunting](media/advanced-hunting-query-history/advanced-hunting-query-history-functions.png)](media/advanced-hunting-query-history/advanced-hunting-query-history-functions.png#lightbox)

Select **Run query** to run it right away, or select **Use in editor** to edit it first.

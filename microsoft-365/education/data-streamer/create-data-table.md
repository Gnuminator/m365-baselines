---
source: https://learn.microsoft.com/microsoft-365/education/data-streamer/create-data-table
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "MZzYz1F0BLS407snmr+YrJiNGpY="
last_modified: Sat, 05 Dec 2026 08:31:02 GMT
learn_updated_at: 2026-09-02T20:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/education/data-streamer/create-data-table
sha256: 1367d1b8a185b08a2149ab0e883ddc38ba92dd0d0bdab4795ecd8671d04079a2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tutorial - Visualize streaming data - Excel Data Streamer

Carefully [creating and formatting a table](https://support.office.com/en-us/article/create-and-format-tables-e81aa349-b006-4f8a-9806-5af9df0ac664?wt.mc_id=fsn_excel_tables_and_charts) using streaming data allows you to purposefully structure the information for storage and analysis.

In this tutorial, you learn how to:

- Use [named ranges](https://support.office.com/en-us/article/Define-and-use-names-in-formulas-4D0F13AC-53B7-422E-AFD2-ABD7FF379C64) to refer to ranges of streaming data.
- Create a blank table on a separate Excel sheet.
- Use [structured references](https://support.office.com/en-us/article/Using-structured-references-with-Excel-tables-F5ED2452-2337-4F71-BED3-C8AE6D2B276E) to fill table with streaming data values from Data In named ranges.

## Prerequisites

- Data Streamer Enabled
- Sensor data streaming into Data In page of Excel

## Define Named Ranges for Streaming Data

1. Open the **Data In** worksheet in your workbook.
2. Select the full data range under **Historical Data**, including the headers found in row 7.
3. Go to **Formulas &gt; Create from Selection**.
4. In the **Create Names from Selection** dialog box, designate the location that contains the labels by selecting the **Top row** checkbox.
5. Select **OK**.

![Define named ranged.](media/create-data-table/define-named-ranges.png)

Excel names the cell ranges based on the channel labels. These can be adjusted later in **Formulas &gt; Name Manager**.

## Create Blank Table

1. In a blank worksheet, select a cell and type **Time** to be your first column name.
2. Continuing one cell right, type the name of your first data column.
3. Repeat for all desired data channels from Data In.
4. With one header cell selected, go to **Insert &gt; Table**.
5. Select from your **Time** header and drag to add the necessary number of data rows to match Data In. Alternatively, just replace the last number in the range selection to include all desired rows.
6. Check the box for **My table has headers**.
7. Select **OK**.

![Create table.](media/create-data-table/create-table.png)

This worksheet now has a blank table, which can now be filled through formulas.

## Fill Table with Streaming Data Values

1. In a cell outside of your table, note the rate in seconds of your streaming data. [#Note]Ex: if you have a 20 ms interval between data, remember that your rate is .02.
2. Name this cell as `DataRate`.
3. In a cell in the **Time** column, enter the formula `=(ROW()-ROW([#Headers])-1)*DataRate`. This gives you a consistent time interval for your data.
4. In the second column, enter the formula `=INDEX(CH1_,ROW()-ROW([#Headers]))`.
5. Repeat for all desired channels of named ranges, replacing **CH1\_** with the valid named ranges.

This table is now filled with streaming data.

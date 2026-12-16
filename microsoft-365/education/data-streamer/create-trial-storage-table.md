---
source: https://learn.microsoft.com/microsoft-365/education/data-streamer/create-trial-storage-table
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "3+ZmGOG6GlFwcwx+v6KsSG3BEjQ="
last_modified: Sat, 05 Dec 2026 08:31:03 GMT
learn_updated_at: 2026-09-02T20:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/education/data-streamer/create-trial-storage-table
sha256: 9d9073ebba140b0a0b1a687f38dc5099fac923b969fef2979af0eef8253752da
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tutorial - Create a trial storage table - Excel Data Streamer

In this tutorial, you learn how to:

- Name your data table
- Add additional structured columns for trial storage
- Add objects for macro button interactions

## Prerequisites

- Data Streamer Enabled
- Sensor data streaming into a structured table in Excel

## Name the Data Table

[!VIDEO https://learn-video.azurefd.net/vod/player?id=c426b7af-f279-4150-bef4-bb228a5ce4fc]

1. Select a cell in your table.
2. Go to **Table Design &gt; Properties** and select the box under **Table Name**.
3. Rename your table as desired.

Your table now has a set name that can be verified and referenced by macros.

## Add Additional Structured Columns for Trial Storage

1. Select the first cell to the right of the table headers.
2. Type in a desired name for your first trial column of your first sensor.
3. Repeat, still just for all other desired sensors desired to be stored per trial.
    - Keep the naming convention repeatable and consistent. Ex: *CH1\_T1*, *CH2\_T1*, etc.
4. Repeat the same naming convention for all additional trials, each for storing the same sensors' data.
    - Ex: *CH1\_T1*, *CH2\_T1*, *CH1\_T2*, *CH2\_T2*, etc.

This table now has blank columns for saving and storing channels of data.

## Add Objects for Macro Button Interactions

1. Go to **Insert &gt; Shapes**
2. Select a shape from this menu, such as a **Rectangle**
3. Name this shape to end with a consistent integer, such as *SaveTrial1*
    - This allows macros to look at the name object in order to understand to what trial should the macro refer.
4. Select this object again and type this shapes' name, to make the name easier to see later.
5. Repeat steps 2-4 for all additional trials.

Your sheet now has buttons that can later have macros attached to them, using their name to change the interaction.

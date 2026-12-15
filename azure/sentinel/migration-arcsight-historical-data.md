---
source: https://learn.microsoft.com/azure/sentinel/migration-arcsight-historical-data
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "T6TXo2EFOdLXTnIxMIhL7wNesfQ="
last_modified: Sat, 05 Dec 2026 09:20:20 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/migration-arcsight-historical-data
sha256: f1acf4f7cd565902dd25c3e643a39127a765a8130eefa628a97ffd27aff15e8f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Sentinel migration: Export ArcSight data to target platform

This article describes how to export your historical data from ArcSight. After you complete the steps in this article, you can [select a target platform](migration-ingestion-target-platform) to host the exported data, and then [select an ingestion tool](migration-ingestion-tool) to migrate the data.

![Diagram illustrating steps involved in export and ingestion.](media/migration-export-ingest/export-data.png)

You can export data from ArcSight in several ways. Your selection of an export method depends on the data volumes and the deployed ArcSight environment. You can export the logs to a local folder on the ArcSight server or to another server accessible by ArcSight.

To export the data, use one of the following methods:

- ArcSight Event Data Transfer Tool: Use this option for large volumes of data, namely terabytes (TB).
- lacat tool: Use for volumes of data smaller than a TB.

## ArcSight Event Data Transfer tool

Use the Event Data Transfer tool to export data from ArcSight Enterprise Security Manager (ESM) version 7.x. To export data from ArcSight Logger, use the lacat utility.

The Event Data Transfer tool retrieves event data from ESM. This event data can be combined with unstructured data in addition to the CEF data. The Event Data Transfer tool exports ESM events in three formats: CEF, CSV, and key-value pairs.

To export data using the Event Data Transfer tool:

1. [Install and configure the Event Transfer Tool](https://www.microfocus.com/documentation/arcsight/arcsight-esm-7.6/ESM_AdminGuide/#ESM_AdminGuide/EventDataTransfer/EventDataTransfer.htm).
2. Configure the logs export to use a CSV format. For example, this command exports data recorded between 15:45 and 16:45 on May 4, 2016 to a CSV file:

    ```
        arcsight event_transfer -dtype File -dpath <***path***> -format csv -start "05/04/2016 15:45:00" -end "05/04/2016 16:45:00"
    ```

## lacat utility

Use the lacat utility to export data from ArcSight Logger. lacat exports CEF records from a Logger archive file, and prints the records to `stdout`. You can redirect the records to a file, or pipe the file for further manipulation with options such as `grep` or `awk`.

To export data with the lacat utility:

1. [Download the lacat utility](https://github.com/hpsec/lacat). For large volumes of data, we suggest that you modify the script for better performance. [Download the Microsoft-modified lacat utility](https://aka.ms/lacatmicrosoft).
2. Follow the examples in the lacat repository on how to run the script.

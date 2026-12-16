---
source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/review-quality-imported-data
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Zn40D3wvsnc4ziSMoagrb5gFsgE="
last_modified: Fri, 04 Dec 2026 11:33:58 GMT
learn_updated_at: 2026-11-05T03:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/org-data-service/import/review-quality-imported-data
sha256: 74194f5a6be6a5661228fd1a125317d8623d9742c75862898b8d2c37cb786578
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to review data in staging - Microsoft 365 Apps

You can review the validation details for your imported organization data to confirm its quality, and address any data gaps. There are two ways to do so:

1. On the **Data connections** page in the Microsoft 365 admin center, if you selected **Turn on data staging** when you set up the connector.
2. Or, on the **Data overview** page, which provides a similar set of metrics to gauge the quality of your data.

## On the Data connections page (if you selected "Turn on data staging")

1. Under **Connection type**, select the connector for which you'd like to review the data.
2. Next to "Ready for review," select **Review details**. You have a 48-hour window to review and share the data with downstream apps. If you don't review and share the data after 48 hours, the import will cancel and you'll need to go back to the connection setup to re-import the data.

    [![Screenshot that shows the ready for review details.](media/review-quality-imported-data/success-factors-connector-import-date.png)](media/review-quality-imported-data/success-factors-connector-import-date.png#lightbox)
3. The validation details page opens, which includes both overall data snapshots, and detailed quality metrics by attribute.

    ![Screenshot that shows the validation details page.](../media/modis-validation-report.png)

### How to use the overall data snapshots

- **Rows of data that are ready to share** - Provides a count of the total number of rows that don't have any data issues.
- **Rows of data that will not be shared** - Provides a count of the total number of rows that can't be shared due to data issues. Select **Download import log** to learn what the issues are and make corrections.
- **Unmatched Microsoft\_ManagerEmail** - Provides a list of employees whose Microsoft\_ManagerEmail data doesn't exist in Entra. Select **Download manager log** to see the list of those employees.

### How to use the detailed quality metrics

The table here is generated based on the attributes you imported for the specific ingestion. Each column of the table contains a different metric to tell you about the health of that particular attribute. To learn more about each individual metric, select the "i" icon. Certain metrics in the table might not appear depending on the type of connection you set up.

For each attribute, you can also download a list of employees who are missing that attribute.

In the screenshot below, coverage for the "Microsoft\_Company" attribute is very low. Select the three-dot menu next to the attribute, then select **Download employees with missing attributes**. A .csv log downloads with a list of the employees in your import who don't have the attribute.

![Screenshot that shows the coverage for the Microsoft company attribute.](../media/modis-download-log.png)

Note

You can also review the same validation details after your import has been validated and made available to apps, even if you didn't select **Turn on data staging**. Detailed quality metrics, however, are **not** available for Viva Glint or Viva Skills.

## How to review the imported data

You can review the imported data to validate accuracy before sharing it with downstream applications. For a particular import, select the three-dot menu next to **Ready for review**. Then select **Export data for this ingestion** to download the imported data and review it.

[![Screenshot that shows the page to review the imported data.](media/review-quality-imported-data/export-data-ingestion.png)](media/review-quality-imported-data/export-data-ingestion.png#lightbox)

## How to share the data with downstream apps

After you've reviewed the details, if you're satisfied with the quality of the imported data and you're ready to share it with your selected apps, at the top of the page, select **Share data**.

![Screenshot that shows how to share data.](../media/modis-share-data.png)

Once validation is complete, you'll see a message to let you know that the data was made available to your selected Microsoft 365 apps and services. You'll also see a breakdown of the apps for which your data was shared and validated.

![Screenshot that shows a list of apps for which data was shared and validated.](../media/modis-data-to-apps.png)

## How to cancel the import

After you've reviewed the details, if you're not fully satisfied with the quality of the imported data and you don't want it to be ingested, at the top of the page, select **Cancel import**.

![Screenshot that shows how to cancel the import.](../media/modis-cancel-import.png)

## How to turn off data staging

If you no longer want to review the validation details for any future imported data before it's shared with downstream applications, you can turn off data staging. At the top of the connector page, select **Edit data staging**.

[![Screenshot that shows how to turn off data staging.](media/review-quality-imported-data/success-factors-connector-one-time-import.png)](media/review-quality-imported-data/success-factors-connector-one-time-import.png#lightbox)

In the panel that appears, clear the setting for **Turn on data staging**. Select **Save**. Any data ingestions you currently have in review are also canceled.

### Related topics

[How to fix validation errors and warnings](validation-errors-warnings)

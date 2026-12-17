---
source: https://learn.microsoft.com/power-bi/connect-data/desktop-use-onedrive-business-links
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "2akJvvCQNxdFzALWOkdZyBuV3Ls="
last_modified: Fri, 04 Dec 2026 06:10:49 GMT
learn_updated_at: 2025-11-11T23:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-use-onedrive-business-links
sha256: 606e3bcf1b801e5f2498b509561a66ac153759449e51c8efed5d761212c82c40
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use OneDrive for work or school links in Power BI Desktop - Power BI

Many people have Excel workbooks stored in OneDrive for work or school that would be great for use with Power BI Desktop. With Power BI Desktop, you can use online links for Excel files stored in OneDrive for work or school to create reports and visuals. You can use a OneDrive for work or school group account or your individual OneDrive for work or school account.

Getting an online link from OneDrive for work or school requires a few specific steps. The following sections explain those steps, which let you share the file link among groups, across different machines, and with your coworkers.

## Get a link from Excel

1. Navigate to your OneDrive for work or school location using a browser. Select the ellipses (...) to open the **More** menu, then select **Details**.

    ![Screenshot of selecting the more menu in OneDrive.](media/desktop-use-onedrive-business-links/use-onedrive-links-excel-01.png)

    Note

    Your browser interface might not look exactly like this image. There are many ways to select **Open in Excel** for files in your OneDrive for work or school browser interface. You can use any option that allows you to open the file in Excel.
2. In the **More details** pane that appears, select the *copy* icon next to **Path**.

    ![Screenshot of the More details pane, showing the Copy path button selection.](media/desktop-use-onedrive-business-links/use-onedrive-links-excel-02.png)

## Use the link in Power BI Desktop

In Power BI Desktop, you can use the link that you copied to the clipboard. Take the following steps:

1. In Power BI Desktop, select **Get data** &gt; **Web**.

    ![Screenshot of the Get Data ribbon in Power BI Desktop, showing the Web selection.](media/desktop-use-onedrive-business-links/power-bi-web-link-onedrive.png)
2. With the **Basic** option selected, paste the link into the **From Web** dialog.

    ![Screenshot of the From Web dialog.](media/desktop-use-onedrive-business-links/power-bi-web-link-confirmation.png)
3. If Power BI Desktop prompts you for credentials, choose either **Windows** for on-premises SharePoint sites or **Organizational Account** for Microsoft 365 or OneDrive for work or school sites.

    ![Screenshot of the Power BI Desktop credential prompt, showing Windows or Organizational account selection.](media/desktop-use-onedrive-business-links/odb-links_06.png)

    A **Navigator** dialog appears. It allows you to select from the list of tables, sheets, and ranges found in the Excel workbook. From there, you can use the OneDrive for work or school file just like any other Excel file. You can create reports and use it in semantic models like you would with any other data source.

Note

To use a OneDrive for work or school file as a data source in the Power BI service, with **Service Refresh** enabled for that file, make sure you select **OAuth2** as the **Authentication method** when you configure refresh settings. Otherwise, you might encounter an error when you attempt to connect or to refresh, such as, *Failed to update data source credentials*. Selecting **OAuth2** as the authentication method avoids that credentials error.

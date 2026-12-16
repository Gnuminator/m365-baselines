---
source: https://learn.microsoft.com/purview/unified-catalog-data-quality-alerts
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "t9cLhHJWpmN3567v03b3FSlI0nQ="
last_modified: Wed, 09 Dec 2026 06:39:19 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/unified-catalog-data-quality-alerts
sha256: e7990183fba644602e746be5dfae074132774c0b2f6526a8e4d077e4993ca823
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data Quality Alerts in Unified Catalog

Important

**Retirement of Microsoft Purview data governance capabilities only**

Microsoft Purview Unified Catalog and classic Microsoft Purview data governance capabilities (formerly Azure Purview) are being retired. **Microsoft Purview as a whole is not being retired. Microsoft Purview data security and compliance capabilities are not affected by this announcement, and Microsoft will continue investing in them.**

Microsoft is consolidating its **data governance** capabilities in Microsoft Fabric. New Microsoft Purview data governance accounts can no longer be created, and existing data governance capabilities will remain in maintenance mode through November 12, 2027.

For retirement timelines, transition guidance, and recommended next steps, see the [Microsoft Purview data governance retirement announcement](https://aka.ms/DG-Deprecation).

Data quality alerts notify you about important events or unexpected behavior detected around the quality of the data. When you create alerts for data assets, you receive email notifications about data quality scores.

## Required roles

To create data quality alerts, you need the [data quality steward role](data-governance-roles-permissions#how-to-assign-governance-domain-roles).

## Set data quality alerts

1. In Microsoft Purview Unified Catalog, select **Health management**, then select **Data quality**.
2. On the **Data Quality** page, select a governance domain from the list.
3. Select **Manage**, then select **Alerts**.
4. Select **New** to set up a new alert for the data products and data assets in your selected governance domain.
5. On the **Overview** tab, enter a **Display name** and a **Description**.
6. For **Target**, select any of the following options:

    - **Score less than**: Alerts you if the assets' data quality score is less than certain percentage.
    - **Score decreased by more than**: Alerts you if the current quality score drops by certain percentage after a new scan is run.
7. Select the threshold that triggers an alert.
8. Select **Turn on notifications** for failed quality scan to enable alert notifications.
9. Add a **Recipient** to send the notification email to the recipient alias.

    ![Screenshot of the create alert menu overview page.](media/how-to-data-quality-notifications/dq-create-alerts.png)
10. Select **Continue** to define the scope of alerts.
11. On the **Scope** tab, select data products and data assets that the alert will monitor, then select **Save**.
12. Select **Continue** to review.
13. Check alert details on the **Review** tab, then select **Submit** to create the alert.

## Disable data quality alerts

Alerts are enabled by default. To disable an alert:

1. In Unified Catalog, select **Health management**, then select **Data quality**.
2. On the **Data Quality** page, select a governance domain from the list.
3. Select **Manage**, then select **Alerts**.
4. Select the **Notifications** toggle next to the alert, or select the alert and select the **Turn off notifications** checkbox.

    ![Screenshot of the create alert menu review page.](media/how-to-data-quality-notifications/dq-disable-alerts.png) .

Note

Disabling an alert stops the sending of notification emails related to the assets within the alert's scope.

---
source: https://learn.microsoft.com/fabric/admin/service-admin-portal-azure-connections
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "+kFSiMWR75wd8zGs8fcQQk9oZcY="
last_modified: Sat, 05 Dec 2026 05:31:29 GMT
learn_updated_at: 2026-11-30T23:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/fabric/admin/service-admin-portal-azure-connections
sha256: 918be18ec21ec1e5c9fca22a697bb229120871ea2735f6fa7749e03f2e2f7497
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Azure connections - Microsoft Fabric

The Azure connections admin settings connect Azure services to Fabric. Using these settings, you can store your dataflows in your organization's Azure Data Lake Storage Gen2 (ADLS Gen2) account. You can review the benefits of this approach in [Reasons to use the ADLS Gen 2 workspace or tenant connection](/en-us/power-bi/transform-model/dataflows/dataflows-azure-data-lake-storage-integration#reasons-to-use-the-adls-gen-2-workspace-or-tenant-connection). Workspace-level Log Analytics enables administrators and workspace owners to configure a Log Analytics connection to collect usage and performance logs for the workspace. You can review [how the integration between Log Analytics and Power BI works](/en-us/power-bi/transform-model/log-analytics/desktop-log-analytics-overview).

The Azure connections admin settings have the following options:

- Tenant-level storage - Use to store dataflows in your organizations tenant settings. This setting can be configured if you want a central data lake storage place, or as a default storage place in addition to workspace level storage.
- Workspace-level storage permissions - Use to store dataflows in specific ADLS Gen 2 accounts, organized per workspace.
- Workspace-level log analytics permissions - Use to configure activity logging in Log Analytics.

To access these settings, open the [Govern section of the OneLake catalog](../governance/onelake-catalog-govern), and then select **Azure connections**.

## Tenant-level storage

By default, data used with Power BI is stored in internal storage provided by Power BI. With the integration of dataflows and Azure Data Lake Storage Gen2 (ADLS Gen2), you can store your dataflows in your organization's Azure Data Lake Storage Gen2 account. Storing dataflows in Azure Data Lake allows you to access them using the Azure portal, Azure Storage Explorer, and Azure APIs. For more information, see [Configuring dataflow storage to use Azure Data Lake Gen 2](/en-us/power-bi/transform-model/dataflows/dataflows-azure-data-lake-storage-integration).

## Workspace-level storage permissions

By default, workspace admins can't connect their own storage account. This feature lets Fabric administrators turn on a setting that allows workspace admins to connect their own storage account.

To activate this feature, go to **OneLake catalog** &gt; **Govern** &gt; **Azure connections** &gt; **Connect to Azure resources** &gt; **Workspace-level storage permissions**, and check the **Allow workspace admins to connect their own storage account** checkbox.

![Screenshot of the Azure connections settings page showing the Allow workspace admins to connect their own Log Analytics workspace checkbox.](media/service-admin-portal-azure-connections/connect-own-storage-account-switch.png)

## Workspace-level log analytics permissions

Fabric administrators can find and configure activity logging in **Tenant settings &gt; Audit and usage settings &gt; Azure Log Analytics connections for workspace administrators**. For more information, see [Configure workspace-level logging](/en-us/power-bi/transform-model/log-analytics/desktop-log-analytics-configure#allow-workspace-level-logging-from-the-admin-portal).

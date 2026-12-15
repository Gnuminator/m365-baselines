---
source: https://learn.microsoft.com/intune/developer/data-warehouse/create-reports
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "Swd1aMlhCKqmT0DwEOCalfGcmIA="
last_modified: Fri, 04 Dec 2026 21:44:50 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/developer/data-warehouse/create-reports
sha256: 7f367ff79dbbd3ae52b3e82ec7e5eaa7169a1360c69cff64fafe339284dfcd1c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use the Intune Data Warehouse - Microsoft Intune

Important

The Intune Data Warehouse (beta) connector in Power BI (connector v1) is being retired. If your Power BI reports use connector v1, migrate to the Intune connector v2 or OData Feed connector. For migration steps, see [Connect to the Data Warehouse with Power BI](connect-power-bi#migrate-from-connector-v1).

Use the Intune Data Warehouse to build reports that provide insight into your enterprise mobile environment. For example, some of the reports include:

- Trend of users enrolling in Intune so you can optimize your license purchases
- App and OS versions breakdown so you can review that status of mobile devices
- Enrollment and device compliance trends so you can smoothly roll out policy updates

## Data Warehouse benefits

The Data Warehouse provides you access to more information about your mobile environment than the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431). With the Intune Data Warehouse you can access:

- Historical Intune data
- Data refreshed on a daily cadence
- A data model using the OData standard

Note

If you are a using co-managed mobile device management (MDM) with Microsoft Configuration Manager and Microsoft Intune, you need to retrieve your data from Configuration Manager. The Intune Data Warehouse only contains Intune data. You can use a Configuration Manager Power BI dashboard for your custom reports. For related information, see [Power BI Desktop](/en-us/configmgr/develop/adminservice/usage#power-bi-desktop).

Important

You can now use the v1.0 version of the Intune Data Warehouse by setting the query parameter `api-version=v1.0`. Updates to collections in the Data Warehouse are additive in nature and do not break existing scenarios. You can try out the latest functionality of the Data Warehouse by using the beta version. To use the beta version, your URL must contain the query parameter `api-version=beta`. The beta version offers features before they are made generally available as a supported service. As Intune adds new features, the beta version may change behavior and data contracts. Any custom code or reporting tools dependent on the beta version may break with ongoing updates.

---
source: https://learn.microsoft.com/intune/developer/data-warehouse/ref-data-model
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "QGQ9WDzBF8dAMLVwVt5oOMD/agk="
last_modified: Fri, 04 Dec 2026 04:21:53 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/developer/data-warehouse/ref-data-model
sha256: 8ed898005cc5cb789461dd1183e5d7ce13421c796b5974f98fc860caf0a4060a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data Warehouse Data Model - Microsoft Intune

The Intune Data Warehouse samples data daily to provide a historical view of your continually changing environment of mobile devices. The view is composed of related entities in time.

## Entities: Entity sets

The warehouse exposes data in the following high-level areas:

- App protection enabled apps and usage
- Enrolled devices, properties, and inventory
- Apps and software inventory
- Device configuration and compliance policies

These areas contain the entities that are meaningful to your Intune environment. You find details about the entity sets in the following topics:

- [Application](ref-application)
- [Date](ref-date)
- [Devices](ref-devices)
- [Intune Management Extension](ref-intune-management-extension)
- [Policy](ref-policy)
- [Mobile App Management (MAM)](../../app-management/overview)
- [User](ref-user)
- [User Device Associations](ref-user-device)

## Relationships: Star-schema model

The warehouse organizes the entities in relationships that are meaningful to the type of questions you want to ask. For example, you can review the number of installations of an in-house developed Android application. The structure of the data warehouse enables you to gain insight into your mobile environment. In turn, analytics tools, such as Microsoft Power BI, can use the Data Warehouse data model to create visualizations and dynamic dashboards.

The entities and relationships use a star-schema model. A star-schema correlates facts over the dimension of time. A *fact* in the context of the model is a quantitative measurement such as the number of devices, number of apps, or time of enrollment. Fact tables store a lot of data. They can get very large, and so they typically limit information to 30 days. A *dimension* provides context to the facts. Where the fact measures what happened, the dimensions indicate to whom it happened. Dimension tables, such as the **User** table, are smaller and can retrain data for longer periods of time than fact tables.

A star-schema model is optimized for flexibility and data analysis so that you can create the reports needed to understand your evolving mobile environment.

## Time: Daily snapshots

The warehouse is downstream from your Intune data. Intune takes a daily snapshot at Midnight UTC and stores the snapshot in the warehouse. The duration of held snapshots vary from fact table to fact table. Some may hold seven days, others 30 days, and some even longer durations.

Note

The Data Warehouse does not sync Jamf devices. For more information about Jamf, see [Troubleshooting Jamf Pro integration with Microsoft Intune](/en-us/troubleshoot/mem/intune/troubleshoot-jamf) and [Data Jamf Pro sends to Intune](../../privacy/data-sharing/ref-jamf-to-intune).

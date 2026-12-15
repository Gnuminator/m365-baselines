---
source: https://learn.microsoft.com/azure/sentinel/sap/stop-collection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5ln6OoijebtpuWLZ3YtzAZM92PA="
last_modified: Mon, 14 Dec 2026 13:37:25 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/sap/stop-collection
sha256: b9964503dad1c1a3afc7344563879735f7b91d02dd4d00e78a61f1b924a9bf2b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Stop SAP data collection - Microsoft Sentinel

There might be instances where you need to halt data collection from your SAP applications by the Microsoft Sentinel agentless data connector, whether for maintenance, troubleshooting, or other administrative reasons.

Stopping data collection has two parts:

1. Disable or remove the agentless data connector so Microsoft Sentinel stops polling your SAP system.
2. Reverse the SAP-side configuration you applied when you [prepared your SAP system](preparing-sap), if you no longer plan to ingest SAP data.

## Prerequisites

Before you stop data collection from your SAP applications, ensure you have administrative access to:

- The Log Analytics workspace that's enabled for Microsoft Sentinel. For more information, see [Roles and permissions in Microsoft Sentinel](../roles).
- Your SAP system, so you can reverse the ABAP role and connectivity configuration.
- Your SAP Cloud Integration tenant, so you can pause or undeploy the **Data Collector** integration flow.

## Stop log ingestion

To stop ingestion without permanently removing the connector, pause the **Data Collector** integration flow in SAP Cloud Integration. Microsoft Sentinel stops receiving new records until you redeploy the integration flow.

To stop ingestion permanently:

1. In Microsoft Sentinel, select **Configuration** &gt; **Data connectors** and search for **Microsoft Sentinel for SAP - agentless**.
2. Select the data connector row and then select **Open connector page** in the side pane.
3. Under **Configuration**, remove each configured SAP system (SID). Removing every SID stops ingestion and billing for those systems.
4. Undeploy the **Data Collector** integration flow from SAP Cloud Integration.
5. Optionally, delete the data collection rule (DCR), data collection endpoint (DCE), and the Entra ID app registration that were created for the connector.

## Remove the user role from your ABAP system

If you're stopping ingestion and don't plan to reconnect, remove the ABAP user, the **MSFTSEN\_SENTINEL\_READER** role, and any optional Change Requests you installed while preparing your SAP system.

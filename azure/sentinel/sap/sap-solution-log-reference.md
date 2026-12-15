---
source: https://learn.microsoft.com/azure/sentinel/sap/sap-solution-log-reference
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "PPJE4b/l55b3nLuw2lZ2qtbjx6A="
last_modified: Mon, 14 Dec 2026 12:33:07 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/sap/sap-solution-log-reference
sha256: 7a1d84c60c3d0b580f7a88ef394e4e8052732d97af37a7778d50256a805e5f8a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Log and table reference for the Microsoft Sentinel solution for SAP applications

This article describes the logs and tables available as part of the Microsoft Sentinel solution for SAP applications and its data connector.

Content in this article is intended for your **SAP BASIS** teams.

## Use functions in your queries instead of underlying logs or tables

We *strongly recommend* that you use available functions as the subjects of their analysis whenever possible, instead of the underlying logs or tables.

[Functions](/en-us/azure/azure-monitor/logs/functions) provided with the Microsoft Sentinel solution for SAP applications are intended to serve as the principal user interface to the data. They form the basis for all the built-in analytics rules and workbooks available to you out of the box. Using functions allows for changes to be made to the data infrastructure beneath the functions, without breaking user-created content.

For more information, see [Microsoft Sentinel solution for SAP applications - functions reference](sap-solution-function-reference) and [Functions in Azure Monitor log queries](/en-us/azure/azure-monitor/logs/functions).

## Log coverage

The Microsoft Sentinel solution for SAP applications collects logs from the application, OS, and data layers, providing comprehensive protection for your SAP system:

- **Application layer**: Microsoft Sentinel monitors activities within the ABAP layer, which is the primary application layer in SAP systems, responsible for executing business logic and processing transactions. For example, Microsoft Sentinel collects logs that include user actions like sign-ins, password changes, and access to reports or files.

    In addition to security monitoring, logs collected at the application layer can also be used for compliance and auditing purposes.
- **OS layer**: Microsoft Sentinel gathers logs from the operating system to provide insights into OS-level activities, such as from the ABAP server and the virtual machines on which the SAP applications are running.

    Use the Microsoft Sentinel solution for SAP applications together with security content and data connectors for your other services for comprehensive and central monitoring, correlating information across all your systems and enhancing your overall security posture.
- **Database layer**: Ingest database logs into Microsoft Sentinel to monitor database activities, such as database administration activities and changes to table data. The Microsoft Sentinel solution for SAP applications is database-agnostic.

## Logs collected by the agentless data connector

The following built-in Log Analytics tables are collected by the agentless data connector:

- [ABAPAuditLog](/en-us/azure/azure-monitor/reference/tables/abapauditlog)
- [ABAPAuthorizationDetails](/en-us/azure/azure-monitor/reference/tables/abapauthorizationdetails)
- [ABAPChangeDocsLog](/en-us/azure/azure-monitor/reference/tables/abapchangedocslog)
- [ABAPUserDetails](/en-us/azure/azure-monitor/reference/tables/abapuserdetails)

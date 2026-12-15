---
source: https://learn.microsoft.com/azure/sentinel/microsoft-purview-record-types-activities
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ajrx1oK8mJrJ1RjRYI7jy/xvLpw="
last_modified: Sat, 05 Dec 2026 09:20:20 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/microsoft-purview-record-types-activities
sha256: f92b005de543117afb2ab99624c3f6c59573bd766837201f7b8f91dab4f598e8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Purview Information Protection connector reference - audit log record types and activities support in Microsoft Sentinel

This article lists supported audit log record types and activities when using the Microsoft Purview Information Protection connector with Microsoft Sentinel.

When you use the [Microsoft Purview Information Protection connector](connect-microsoft-purview), you stream audit logs into the `MicrosoftPurviewInformationProtection` standardized table. Data is gathered through the [Office Management API](/en-us/office/office-365-management-api/office-365-management-activity-api-schema), which uses a structured schema.

## Supported audit log record types

| Value | Member | Name | Description | Operations |
| --- | --- | --- | --- | --- |
| 93 | `AipDiscover` | Microsoft Purview scanner events. | Describes the type of access. |  |
| 94 | `AipSensitivityLabelAction` | Microsoft Purview sensitivity label event. | The operation type for the audit log. The name of the user or admin activity for a description of the most common operations: <br>- `SensitivityLabelApplied`<br>- `SensitivityLabelUpdated`<br>- `SensitivityLabelRemoved`<br>- `SensitivityLabelPolicyMatched`<br>- `SensitivityLabeledFileOpened` |  |
| 95 | `AipProtectionAction` | Microsoft Purview protection events. | Contains information related to Microsoft Purview protection events. |  |
| 96 | `AipFileDeleted` | Microsoft Purview file deletion event. | Contains information related to Microsoft Purview file deletion events. |  |
| 97 | `AipHeartBeat` | Microsoft Purview heartbeat event. | The operation type for the audit log. The name of the user or admin activity for a description of the most common operations or activities:<br>- `SensitivityLabelApplied`<br>`SensitivityLabelUpdated`- `SensitivityLabelRemoved`<br>- `SensitivityLabelPolicyMatched`<br>- `SensitivityLabeledFileOpened` |  |
| 43 | `MipLabel` | Events detected in the transport pipeline of email messages that are tagged (manually or automatically) with sensitivity labels. |  |  |
| 82 | `SensitivityLabelPolicyMatch` | Events generated when a file labeled with a sensitive label is opened or renamed. |  |  |
| 83 | `SensitivityLabelAction` | Event generated when sensitivity labels are applied, updated or removed. |  |  |
| 84 | `SensitivityLabeledFileAction` | Events generated when a file labeled with a sensitivity label is opened or renamed. |  |  |
| 71 | `MipAutoLabelSharePointItem` | Auto-labeling events in SharePoint |  |  |
| 72 | `MipAutoLabelSharePointPolicyLocation` | Auto-labeling policy events in SharePoint. |  |  |
| 75 | `MipAutoLabelExchangeItem` | Auto-labeling events in Microsoft Exchange. |  |  |

## Supported activities

| Friendly name | Operation | Description |
| --- | --- | --- |
| Applied sensitivity label to file | `FileSensitivityLabelApplied` | A sensitivity label was applied to a document via Microsoft 365 apps, Office on the web, or an auto-labeling policy. |
| Changed sensitivity label applied to file | `FileSensitivityLabelChanged` | A different sensitivity label was applied to a document. An Office on the web or an auto-labeling policy changed. |
| Removed sensitivity label from file | `FileSensitivityLabelRemoved` | A sensitivity label was removed from a document via Microsoft 365 apps, Office on the web, an auto-labeling policy, or the [Unlock-SPOSensitivityLabelEncryptedFile](/en-us/powershell/module/sharepoint-online/unlock-sposensitivitylabelencryptedFile) cmdlet. |
| Applied sensitivity label to site | `SensitivityLabelApplied` | A sensitivity label was applied to a SharePoint or Teams site. |
| Changed sensitivity label applied to file | `SensitivityLabelUpdated` | A different sensitivity label was applied to a document. |
| Removed sensitivity label from site | `SensitivityLabelRemoved` | A sensitivity label was removed from a SharePoint or Teams site. |
|  | `SiteSensitivityLabelApplied` | A sensitivity label was applied to a SharePoint or Teams site. |
| Changed sensitivity label on a site | `SensitivityLabelChanged` | A different sensitivity label was applied to a SharePoint or Teams site. |
| Removed sensitivity label from site | `SiteSensitivityLabelRemoved` | A sensitivity label was removed from a SharePoint or Teams site. |
| Document | `DocumentSensitivityMismatchDetected` | Non auditable activity. Signals to Substrate that the item was removed from the SharedWithMe view. This is the same as the `RemovedFromSharedWithMe` operation, but without audit. |

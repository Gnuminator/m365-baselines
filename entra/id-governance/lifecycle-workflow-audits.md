---
source: https://learn.microsoft.com/entra/id-governance/lifecycle-workflow-audits
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "CvldALSk9I/L174ZYwZyuoT566M="
last_modified: Sat, 05 Dec 2026 09:51:14 GMT
learn_updated_at: 2026-04-09T05:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/lifecycle-workflow-audits
sha256: d021635794928916cc98e54ada95e8433f69b49a0e978034ba748f95ddb59f0e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Auditing Lifecycle Workflows - Microsoft Entra ID Governance

Workflows created using Lifecycle Workflows allow for the automation of lifecycle tasks for users no matter where they fall in the Joiner-Mover-Leaver (JML) model of their identity lifecycle in your organization. Making sure workflows are processed correctly is an important part of an organization's lifecycle management process. Workflows that aren't processed correctly can lead to many issues in terms of security and compliance. With audit logs, every action that Lifecycle Workflows completes within a timeframe of up to 30 days is recorded.

## Audit Logs

Every time a workflow is processed, an event is logged. These events are stored in the **Audit Logs** section, and can be used to gain information about workflows for historical, and auditing, purposes. Audit log services, categories, and activities might change frequently.

![Screenshot of a workflow audit log.](media/lifecycle-workflow-audits/audit-logs-concept.png)

On the **Audit Log** page, you're presented with a sequential list, by date, of every action Lifecycle Workflows has taken. From this information, you can filter based on the following parameters:

| Filter | Description |
| --- | --- |
| Date | You can filter a specific range for the audit logs from as short as 24 hours up to 30 days. |
| Date option | You can filter by your tenant's local time, or by UTC. |
| Service | The Lifecycle Workflow service. |
| Category | Categories of the event being logged. Separated into: **Other**- Events related to custom tasks. **TaskManagement**- Task related events logged by Lifecycle Workflows. **WorkflowManagement**- Events dealing with the workflow itself. |
| Activity | You can filter based on specific activities, which are based on categories. |

After filtering this information, you're also able to see other information in the log such as:

- **Status**: Whether or not the logged event was successful.
- **Status Reason**: If the event failed, a reason is given why.
- **Target(s)**: Who the logged event ran for. Information given as their Microsoft Entra object ID.
- **Initiated by (actor)**: Who did the event being logged. Information given as the user name.

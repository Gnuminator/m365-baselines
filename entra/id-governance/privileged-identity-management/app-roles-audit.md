---
source: https://learn.microsoft.com/entra/id-governance/privileged-identity-management/app-roles-audit
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "7Ax6FOqEScBNn02c3y5xv4FVBJc="
last_modified: Sat, 05 Dec 2026 09:30:33 GMT
learn_updated_at: 2026-11-17T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/app-roles-audit
sha256: 81b306d55e31e3c9687cbbb4b79a1fdca733424dad36e786eccdf5beb6755db0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# View app role audit history in PIM (preview) - Microsoft Entra ID Governance

Microsoft Entra Privileged Identity Management (PIM) for app roles is in preview. Use resource and personal audit history to investigate app role assignment changes, activation activity, and role-setting changes.

## Prerequisites

PIM for app roles (preview) requires Microsoft Entra ID Governance licenses.

To view **Resource audit**, you must own the target service principal or have one of the administrative roles listed in [Role assignment conditions](app-roles-assign#permissions).

## View resource audit history

Use **Resource audit** to investigate the app role activity recorded for the selected application.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. Browse to **ID Governance** &gt; **Privileged Identity Management** &gt; **App Roles (Preview)**.
3. Select the application you want to view audit history for.
4. Expand **Activity**, and then select **Resource audit**.
5. Use **Time span**, **Audit type**, **Original requestor**, and **Subject type** to narrow the results.
6. Use **Search by requestor, resource, primary target or subject** to find relevant entries.
7. Review the **Time**, **Requestor**, **Action**, **Resource name**, **Primary target**, **Subject**, and **Status** columns.
8. Select an entry to open **Audit details**. Review its **Action**, **Status**, and **Status Reason**, together with the other available details.
9. Select **Close** to return to the list. Use **Refresh** to reload the audit view.

**Audit details** includes **Date**, **Requestor**, **Action**, **Resource**, **Scope**, **Primary target**, **Subject**, **Type**, **Reason**, **Ticket system**, **Ticket number**, **Status**, **Status Reason**, and **Correlation ID**. Some fields can be empty or show a dash for a particular event.

## View my audit

Use **My audit** to review app role activity associated with your account for the selected application.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. Browse to **ID Governance** &gt; **Privileged Identity Management** &gt; **App Roles (Preview)**.
3. Select the application you want to view audit history for.
4. Expand **Activity**, and then select **My audit**.
5. Set **Time span** to **Last day**, **Last week**, **Last month**, or **Custom**.
6. Use **Audit type** to choose **All**, **Eligible**, **Assigned**, **Activated**, or **Active (Assigned + Activated)**.
7. Use **Subject type** and **Search by requestor, resource, primary target or subject** to narrow the results.
8. Select an entry to inspect **Audit details**. Review the recorded action, status, and other available fields, and select **Close** when you finish.

## Export audit history

The audit toolbar provides **Export**. The following steps describe the **Export Audits** dialog shown from **My audit**.

1. Open **My audit**, and select **Export**.
2. Under **Select the format of file**, choose **CSV** or **JSON**.
3. Enter **Name of the file**.
4. Select **Start** to begin the export.

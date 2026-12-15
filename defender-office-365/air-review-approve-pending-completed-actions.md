---
source: https://learn.microsoft.com/defender-office-365/air-review-approve-pending-completed-actions
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "/gHPY3ZnnIKp+41KdjOMqgqWZTM="
last_modified: Sat, 05 Dec 2026 09:22:53 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-office-365/air-review-approve-pending-completed-actions
sha256: 34e0bf92eb20f25829ab7d9762389d1ae6b915f21fc69dc0edc4801979cb1f2b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Review and manage remediation actions in AIR - Microsoft Defender for Office 365

Tip

*Did you know you can try the features in Microsoft Defender for Office 365 Plan 2 for free?* Use the 90-day Defender for Office 365 trial at the [Microsoft Defender portal trials hub](https://security.microsoft.com/trialHorizontalHub?sku=MDO&amp;ref=DocsRef). Learn about who can sign up and trial terms on [Try Microsoft Defender for Office 365](/en-us/defender-office-365/try-microsoft-defender-for-office-365).

In Microsoft 365 organizations with [Microsoft Defender for Office 365 Plan 2](mdo-about#defender-for-office-365-plan-1-vs-plan-2-cheat-sheet) (included in Microsoft 365 licenses like E5 or as a standalone subscription), automated investigation and response (AIR) often results in pending remediation actions. For example:

- Soft deleting email messages or clusters.
- Turning off external mail forwarding.

These remediation actions aren't taken automatically. The remediation actions need approval by a member of the security operations (SecOps) team. The rest of this article explains how to approve or reject pending remediation actions.

Tip

We recommend reviewing and approving or rejecting pending remediations actions as soon as possible so your automated investigations complete in a timely manner.

The system checks for duplicate or overlapping investigations where the same clusters were approved multiple times. If the same investigation cluster was already approved within the previous hour, new duplicate remediations aren't processed again. This deduplication behavior doesn't remove duplicate investigations or investigation evidence, it simply deduplicates approved actions to improve remediation processing speed. For duplicate approved cluster investigations, you don't see the action details the flyout from the **History** tab on the **Action center** page in the Microsoft Defender portal at https://security.microsoft.com/action-center/history.

## What do you need to know before you begin?

- To see the permissions and licensing requirement for AIR, see [Required permissions and licensing for AIR](air-about#required-permissions-and-licensing-for-air).
- Pending actions time out after awaiting approval for one week.

## Approve or reject pending actions from the Investigations page in Defender for Office 365

For more information about the **Incidents** page in Defender for Office 365, see [Details and results of automated investigation and response (AIR) in Microsoft Defender for Office 365 Plan 2](air-view-investigation-results).

1. In the Microsoft Defender portal at https://security.microsoft.com, go to the **Investigations** page in Defender for Office 365 at **Email & collaboration** &gt; **Investigations**. Or, to go directly to the **Investigations** page in Defender for Office 365, use https://security.microsoft.com/airinvestigation.
2. On the **Investigations** page in Defender for Office 365, find and an item in the list where the **Status** value is **Pending approval**. Use ![](media/defender-portal-icon-filter.png)**Filter** to filter the results by the **Status** value **Pending action**.
3. On the **Investigations** page, select the **Pending action** item by clicking on ![](media/defender-portal-icon-open.png)**Open in new window** in the **ID** column (don't select the check box).
4. In the investigation details page that opens, select the **Pending actions** tab, and then select an entry from the list by clicking anywhere in the row other than the check box next to the first column.
5. In the details flyout that opens, review the information and then select one of the following actions from the top of the flyout:
    - ![](media/defender-portal-icon-check-mark.png)**Approve**: Initiate the pending action.
    - ![](media/defender-portal-icon-remove.png)**Reject**: Prevent the pending action from being taken.

## Approve or reject pending actions from the Incidents page in Defender XDR

For more information about the **Incidents** page in Defender XDR, see [Investigate incidents in Microsoft Defender XDR](/en-us/defender-xdr/investigate-incidents).

1. In the Microsoft Defender portal at https://security.microsoft.com, go to the **Incidents** page in Defender XDR at **Incidents & alerts** &gt; **Incidents**. Or, to go directly to the **Incidents** page in Defender XDR, use https://security.microsoft.com/incidents.
2. On the **Investigations** page in Defender XDR, find and an item in the list where the **Status** value is **Pending approval**. Use the following steps to filter the results:

    1. Clear any existing unwanted filters on the **Incidents** page by selecting ![](media/defender-portal-icon-remove-selection.png)**Clear**.
    2. Select ![](media/defender-portal-icon-filter.png)**Add filter**.
    3. In the **Add filter** dialog that opens, select **Automated investigation state**, and then select **Add**.
    4. Select the **Automated investigation state: Any** filter on the **Incidents** page.
    5. In the drop down list that opens, select **Pending action**, and then select **Apply**.

    Tip

    Filtering by **Automated investigation state: Pending action** might reveal parent incidents with the **Pending approval** value for **Investigation state**. If filtering reveals parent incidents with **Pending approval** for **Investigation state**, select the parent **Pending approval** incident.
3. On the **Incidents** page, select the **Pending approval** incident by clicking on the **Incident name** value (don't select the check box).
4. On the incident details page that opens, select the **Evidence and response** tab, and find the entries with the **Remediation status** value **Pending approval**. For example:

    - Click on the **Remediation status** column header, and then select **Sort ascending**.
    - Select ![](media/defender-portal-icon-filter.png)**Filter** &gt; **Pending approval** in the **Remediation status** section &gt; **Apply**.
5. On the **Evidence and Response** tab, select the **Pending approval** entry by clicking anywhere in the row other than the check box next to the first column.
6. In the details flyout that opens, review the information and then select one of the following actions from the top of the flyout:

    - ![](media/defender-portal-icon-approve.png)**Approve**: Initiate the pending action.
    - ![](media/defender-portal-icon-no.png)**Reject**: Prevent the pending action from being taken.

## Approve or reject pending actions from the unified Action center

For more information about the unified Action center in Defender XDR, see [The Action center](/en-us/defender-xdr/m365d-action-center).

1. In the Microsoft Defender portal at https://security.microsoft.com, go to the **Pending** tab on the **Action center** page at **Actions & submissions** &gt; **Action center** &gt; **Pending** tab. Or, to go directly to the **Pending** tab on the **Action center** page, use https://security.microsoft.com/action-center/pending.
2. On the **Pending** tab of the **Action center** page, select an entry from the list by clicking on the **Investigation ID** value (don't select the check box).
3. In the investigation details page that opens, select the **Pending actions** tab, and then select an entry from the list by clicking anywhere in the row other than the check box next to the first column.
4. In the details flyout that opens, review the information and then select one of the following actions from the top of the flyout:
    - ![](media/defender-portal-icon-check-mark.png)**Approve**: Initiate the pending action.
    - ![](media/defender-portal-icon-remove.png)**Reject**: Prevent the pending action from being taken.

## Change or undo remediation actions

For instructions, see [Undo remediation actions](air-report-false-positives-negatives#undo-remediation-actions).

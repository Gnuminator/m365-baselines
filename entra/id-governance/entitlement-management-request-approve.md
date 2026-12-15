---
source: https://learn.microsoft.com/entra/id-governance/entitlement-management-request-approve
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "DUoRklg6ieTB7n74xZsOBNIOhWA="
last_modified: Tue, 08 Dec 2026 09:41:02 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-request-approve
sha256: 264330d260496113d5f8dd17258d77da37b13ff729154dc14fdc18b104e4d8b1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Approve or deny access requests - entitlement management - Microsoft Entra ID Governance

With entitlement management, you can configure policies to require approval for access packages, and choose one or more approvers. This article describes how designated approvers can approve or deny requests for access packages.

## Open request

The first step to approve or deny access requests is to find and open the access request pending approval. There are two ways to open the access request.

**Prerequisite role:** Approver

1. Look for an email from Microsoft Azure that asks you to approve or deny a request. Here's an example email:

    ![Approve request to access package email](media/entitlement-management-shared/approver-request-email.png)
2. Select the **Approve or deny request** link to open the access request.
3. Sign in to the My Access portal.

If you don't have the email, you can find the access requests pending your approval by following these steps.

1. Sign in to the My Access portal at https://myaccess.microsoft.com. For US Government, the domain in the My Access portal link is `myaccess.microsoft.us`.
2. In the left menu, select **Approvals** to see a list of access requests pending approval.
3. On the **Pending** tab, find the request.

Note

If you don't see an email to approve request, make sure that the access package doesn't have notifications disabled.

## View requestor's answers to questions

1. Navigate to the **Approvals** tab in My Access.
2. Go to the request you'd like to approve and select **details**. You can also select **Approve** or **Deny** if you're ready to make a decision.
3. Select **Request details**.

    ![My Access portal - Access request- Click request details](media/entitlement-management-request-approve/requestor-information-request-details.png)
4. On the **Request details** page, basic information about the request is present such as who made the request, and whether it was for themselves or for someone else. See [Request access package on-behalf-of other identities (Preview)](entitlement-management-request-behalf) for more details on requesting access for other identities.
5. The information provided by the requestor is at the bottom of the panel.

    ![Screenshot shows the details for the request](media/entitlement-management-request-approve/requestor-information-requestor-answers.png)
6. Based on the information the requestor provided, you can then approve or deny the request. See the steps in Approve or deny request for guidance.

## Approve or deny request

After you open an access request pending approval, you can see details that will help you make an approve or deny decision.

**Prerequisite role:** Approver

1. Select the **View** link to open the Access request pane.
2. Select **Details** to see details about the access request.

    The details include the identity's name, organization, access start and end date if provided, business justification, when the request was submitted, and when the request expires.
3. Select **Approve** or **Deny**.
4. If necessary, enter a reason.

    ![Screenshot shows the page where you accept or deny request.](media/entitlement-management-request-approve/my-access-approve-request.png)
5. Select **Submit** to submit your decision.

    If a policy is configured with multiple approvers in a stage, only one approver needs to make a decision about the pending approval. After an approver submits their decision to the access request, the request is completed and is no longer available for the other approvers to approve or deny the request. The other approvers can see the request decision and the decision maker in their My Access portal.

    If none of the configured approvers in a stage are able to approve or deny the access request, the request expires after the configured request duration. The user gets notified that their access request has expired, and that they need to resubmit the access request.

## Revoke a request

Users with Microsoft Entra ID Governance can undo their approval for an access request that they previously approved. This revokes the approval and the requestor will no longer have access to the access package.

**Prerequisite role:** Approver with Microsoft Entra ID Governance license

1. In My Access, select **Approvals** &gt; **History**.
2. Select an approved request that you'd like to revoke the decision for.
3. Select **Remove** to remove the identity's access to the access package. Include a reason for why you're revoking your decision.
4. Select **Remove** to submit your decision.

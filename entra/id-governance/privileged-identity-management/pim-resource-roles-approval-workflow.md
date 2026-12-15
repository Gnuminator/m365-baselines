---
source: https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-resource-roles-approval-workflow
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "JzOPCa/rl6h8kunTuguGQy0lcvw="
last_modified: Sat, 05 Dec 2026 08:47:44 GMT
learn_updated_at: 2026-11-17T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-resource-roles-approval-workflow
sha256: 7df0bbb9a24110813e5214051a908ebf85f4394c49ffc3fa24161d3e8ff0df72
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Approve requests for Azure resource roles in PIM - Microsoft Entra ID Governance

## Overview

Microsoft Entra Privileged Identity Management (PIM) enables you to configure roles so that they require approval for activation, and choose users or groups from your Microsoft Entra organization as delegated approvers. Select two or more approvers for each role to reduce workload for the Privileged Role Administrator. Delegated approvers have 24 hours to approve requests. If a request isn't approved within 24 hours, then the eligible user must resubmit a new request. The 24-hour approval time window isn't configurable.

Follow the steps in this article to approve or deny requests for Azure resource roles.

## View pending requests

As a delegated approver, you receive an email notification when an Azure resource role request is pending your approval. You can view these pending requests in Privileged Identity Management.

::: zone pivot="portal"

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Privileged Role Administrator](../../identity/role-based-access-control/permissions-reference#privileged-role-administrator).
2. Browse to **ID Governance** &gt; **Privileged Identity Management** &gt; **Approve requests**.

    In the **Requests for role activations** section, you see a list of requests pending your approval.

## Approve requests

1. Find and select the request that you want to approve. An approve or deny page appears.
2. In the **Justification** box, enter the business justification.
3. Select **Approve**. You receive an Azure notification of your approval.

::: zone-end

::: zone pivot="api"

## Approve pending requests with the Microsoft Azure Resource Manager API

Note

Approval for **extend and renew** requests is currently not supported by the Microsoft ARM API.

### Get IDs for the steps that require approval

To get the details of any stage of a role assignment approval, you can use [Role Assignment Approval Step - Get By ID](/en-us/rest/api/authorization/role-assignment-approval-step/get-by-id?tabs=HTTP) REST API.

#### HTTP request

```HTTP
GET https://management.azure.com/providers/Microsoft.Authorization/roleAssignmentApprovals/{approvalId}/stages/{stageId}?api-version=2021-01-01-preview
```

### Approve the activation request step

To approve the activation request step, make the following API call.

#### HTTP request

```HTTP
PATCH https://management.azure.com/providers/Microsoft.Authorization/roleAssignmentApprovals/{approvalId}/stages/{stageId}?api-version=2021-01-01-preview
{
    "reviewResult": "Approve", // or "Deny"
    "justification": "Trusted User"
}
```

#### HTTP response

Successful PATCH calls generate an empty response.

For more information, see [Use Role Assignment Approvals to approve PIM role activation requests with REST API](/en-us/rest/api/authorization/privileged-approval-sample).

::: zone-end

::: zone pivot="portal"

## Deny requests

1. Find and select the request that you want to deny. An approve or deny page appears.
2. In the **Justification** box, enter the business justification.
3. Select **Deny**. A notification appears with your denial.

::: zone-end

## Workflow notifications

Here's some information about workflow notifications:

- Approvers are notified by email when a request for a role is pending their review. Email notifications include a direct link to the request, where the approver can approve or deny.
- Requests are resolved by the first approver who approves or denies.
- When an approver responds to the request, all approvers are notified of the action.
- Resource administrators are notified when an approved user becomes active in their role.

Note

A resource administrator who believes that an approved user shouldn't be active can remove the active role assignment in Privileged Identity Management. Although resource administrators aren't notified of pending requests unless they're an approver, they can view and cancel pending requests for all users by viewing pending requests in Privileged Identity Management.

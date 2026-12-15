---
source: https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-resource-roles-configure-alerts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "VT0HICgYMpgUQFbD36p41psm+2I="
last_modified: Sat, 05 Dec 2026 09:51:23 GMT
learn_updated_at: 2026-04-24T05:08:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-resource-roles-configure-alerts
sha256: 095e1d4605ede789a91ccc420a7a6942a001133740db243f2a486e7e6cae472a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure security alerts for Azure roles in Privileged Identity Management - Microsoft Entra ID Governance

## Overview

Privileged Identity Management (PIM) generates alerts when there's suspicious or unsafe activity in your organization in Microsoft Entra ID. When an alert is triggered, it shows up on the Alerts page.

Note

One event in Privileged Identity Management can generate email notifications to multiple recipients – assignees, approvers, or administrators. The maximum number of notifications sent per one event is 1,000. If the number of recipients exceeds 1,000 – only the first 1,000 recipients receive an email notification. This limit doesn't prevent other assignees, administrators, or approvers from using their permissions in Microsoft Entra ID and Privileged Identity Management.

![Screenshot of the alerts page listing alert, risk level, and count.](media/pim-resource-roles-configure-alerts/rbac-alerts-page.png)

## Review alerts

Select an alert to see a report that lists the users or roles that triggered the alert, along with remediation guidance.

![Screenshot of the alert report showing last scan time, description, mitigation steps, type, severity, security impact, and how to prevent next time.](media/pim-resource-roles-configure-alerts/rbac-alert-info.png)

## Alerts

| Alert | Severity | Trigger | Recommendation |
| --- | --- | --- | --- |
| **Too many owners assigned to a resource** | Medium | Too many users have the owner role. | Review the users in the list and reassign some to less privileged roles. |
| **Too many permanent owners assigned to a resource** | Medium | Too many users are permanently assigned to a role. | Review the users in the list and reassign some to require activation for role use. |
| **Duplicate role created** | Medium | Multiple roles have the same criteria. | Use only one of these roles. |
| **Roles are being assigned outside of Privileged Identity Management** | High | A role is managed directly through the Azure IAM resource, or the Azure Resource Manager API. | Review the users in the list and remove them from privileged roles assigned outside of Privileged Identity Management. |

Note

For the **Roles are being assigned outside of Privileged Identity Management** alerts, you might encounter duplicate notifications. These duplications might primarily be related to a potential live site incident where notifications are being sent again.

### Severity

- **High**: Requires immediate action because of a policy violation.
- **Medium**: Doesn't require immediate action but signals a potential policy violation.
- **Low**: Doesn't require immediate action but suggests a preferred policy change.

## Configure security alert settings

Follow these steps to configure security alerts for Azure roles in Privileged Identity Management:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Privileged Role Administrator](../../identity/role-based-access-control/permissions-reference#privileged-role-administrator).
2. Browse to **ID Governance** &gt; **Privileged Identity Management** &gt; **Azure resources**. Select your subscription &gt; **Alerts** &gt; **Setting**. For information about how to add the Privileged Identity Management tile to your dashboard, see [Start using Privileged Identity Management](pim-getting-started).

    ![Screenshot of the alerts page with settings highlighted.](media/pim-resource-roles-configure-alerts/rbac-navigate-settings.png)
3. Customize settings on the different alerts to work with your environment and security goals.

    ![Screenshot of the alert setting.](media/pim-resource-roles-configure-alerts/rbac-alert-settings.png)

Note

"Roles are being assigned outside of Privileged Identity Management" alert is triggered for role assignments created for Azure subscriptions and isn't triggered for role assignments on Management Groups, Resource Groups, or Resource scope.

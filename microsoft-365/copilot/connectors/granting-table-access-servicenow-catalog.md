---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/granting-table-access-servicenow-catalog
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "yV/kIxMyfxHcfqABcAAc9qj72J0="
last_modified: Fri, 04 Dec 2026 18:22:38 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/granting-table-access-servicenow-catalog
sha256: 469de10527b01bb2f40cbec59c228a74ef0a169c11495f3830e1694f49d01f79
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Grant table access to a service account in ServiceNow Catalog - Microsoft 365 Copilot connectors

This article explains how to grant table access to a service account in ServiceNow Catalog. The process involves creating a role, assigning it to a user, and configuring row-level and field-level access controls.

## Prerequisites

- Admin access in ServiceNow.
- Elevate to the `security_admin` role to make changes to access control lists (ACLs).

## Create a user

To create a user:

1. Go to **User Administration &gt; Users**.
2. Select **New** to create a new user.
3. Fill in the user details:
    - For the **User ID**: `microsoft.copilot`. The **User ID** is required for successful crawls.
    - For the **First Name** and **Last Name**: `Microsoft` and `Copilot`.
    - Set **Identity Type** to `Machine`. For earlier versions of ServiceNow, check **Web service access only**.
4. Select **Submit** to save the user.

## Create a role

To create a role:

1. Go to **User Administration &gt; Roles**.
2. Select **New**.
3. Enter a unique name for the role (for example, `Copilot Connector Account`).
4. Select **Submit** to save the role.

## Assign the role to a user

To assign the role to a user:

1. Go to **User Administration &gt; Users**.
2. Open the user record for the intended user (for example, `Microsoft Copilot`).
3. In the **Roles** related list, select **Edit**.
4. Add the newly created role (`Copilot Connector Account`).

    Note

    You might also assign the following roles to the service account so knowledge articles are indexed without any blocking ACL issues: `catalog_admin`, `user_criteria_admin`, `user_admin`. Assigning these roles is optional.
5. Select **Save** to finalize the assignment.
6. Select **Update** to update the user record.

## Grant row-level access

To grant access to rows within a specific table, follow these steps:

1. Elevate to the `security_admin` role.
2. Go to **System Security &gt; Access Control (ACL)**.
3. Select **New** to create a new ACL record.
4. Fill in the following fields:
    - **Type**: Select **record**.
    - **Operation**: Choose the `read` operation.
    - **Name**: Enter the table name (for example, `sys_dictionary`).
5. In the **Roles** section, add the previously created role (`Copilot Connector Account`).
6. Select **Submit** to save the ACL.

## Verification

1. Impersonate the user (for example, `Microsoft Copilot`).
2. Access the target table (for example, `sys_dictionary`) and confirm that rows are visible.

If the user can view the rows, but the field values aren't visible, you need to grant field-level access.

## Grant field-level access

If the user can view rows but not field values, configure field-level access:

1. Go to **System Security &gt; Access Control (ACL)**.
2. Select **New** to create a new ACL record.
3. Fill in these fields:
    - **Type**: Select **record**.
    - **Operation**: Choose the `read` operation.
    - **Name**: Enter the table name (for example, `sys_dictionary`) and use `*` in the field name to apply to all fields.
4. In the **Roles** section, add the previously created role (`Copilot Connector Account`).
5. Select **Submit** to save the ACL.

## Final verification

To verify access to the table:

1. Impersonate the user (for example, `Microsoft Copilot`).
2. Confirm that both rows and field values within the target table are now visible.

You successfully granted table access to a service account in ServiceNow.

## Verify service account permissions

You can use the **Copilot Connector Checker Tool** to confirm that all required permissions for ServiceNow Knowledge Base (KB) tables are configured correctly:

1. Open the [Copilot Connector Checker Tool](https://testconnectivity.microsoft.com/tests/CopilotServiceNowGraphConnectors/input).
2. Choose the authentication type in the **Authentication Type** field: Basic or OAuth (recommended).
3. Complete the fields and choose **Perform Test**.
4. The tool automatically validates connectivity, verifies credentials, checks table-level permissions, provides a summary of results, and recommends next steps as needed.

If you have feedback about the tool, choose the **Feedback** link at the bottom of the page.

---
source: https://learn.microsoft.com/azure/azure-monitor/logs/protected-tables-configure
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "O3If/TEqgYTQz1U+pBcyd8sCyjo="
last_modified: Mon, 14 Dec 2026 18:29:36 GMT
learn_updated_at: 2026-11-30T18:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/protected-tables-configure
sha256: cb0d86002206f64a38f6109a0bc9136aece521cfee28b3310b7915c1c85fa9bc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Protected Tables in Azure Monitor Logs - Azure Monitor

This article shows you how to set a table's protection level, grant access to authorized users, and verify that your configuration works as expected. Protected tables use a "deny by default" model so that non-privileged standard and custom read roles can't access sensitive data until you explicitly grant permission through ABAC conditions.

## Prerequisites

| Requirement | Details |
| --- | --- |
| Azure subscription | An active Azure subscription with a [Log Analytics workspace](quick-create-workspace). |
| Permissions | Owner or [Log Analytics Contributor](/en-us/azure/role-based-access-control/built-in-roles/analytics#log-analytics-contributor) role on the workspace. You need the `Microsoft.OperationalInsights/workspaces/tables/protectionLevel/write` action to change a table's protection level. |
| RBAC and ABAC familiarity | Understanding of [Azure RBAC](/en-us/azure/role-based-access-control/overview) and [ABAC conditions](/en-us/azure/role-based-access-control/conditions-overview). For background on ABAC in Log Analytics, see [Granular RBAC in Azure Monitor](granular-rbac-log-analytics). |

## Set a table's protection level

Setting a table's protection level to `Protected` immediately prevents non-privileged standard read and custom roles from accessing the data in that table. Complete these steps for each table that contains sensitive telemetry.

# [Azure portal](#tab/portal-1)
1. In the Azure portal, go to **Log Analytics workspaces** and select your workspace.
2. Under **Settings**, select **Tables**.
3. Find the table you want to protect and select the ellipsis (**...**) menu.
4. Select **Manage table**.
5. Under **Protection level**, select **Protected**.
6. Select **Save**.

![Screenshot of the Azure portal showing the Manage table pane with Protection level set to Protected.](media/protected-tables-configure/portal-protect-table.png)

# [Azure CLI](#tab/azure-cli-1)
Use the following command to set a table's protection level to `Protected` by using the CLI.

```azurecli
# User input
subscriptionId="aaaa0a0a-bb1b-cc2c-dd3d-eeeeee4e4e4e"
resourceGroupName="myResourceGroupName"
workspaceName="myWorkspaceName"
tableName="myTableName"

# Build request URL
apiEndpoint="https://management.azure.com"
path="/subscriptions/$subscriptionId/resourceGroups/$resourceGroupName"
provider="Microsoft.OperationalInsights/workspaces/$workspaceName/tables/$tableName"
url="$apiEndpoint$path/providers/$provider?api-version=2025-02-01"

az rest --method patch --url "$url" \
  --body '{"properties": {"protectionLevel": "Protected"}}'
```

# [REST API](#tab/rest-1)
To update the table's protection level, use this `PATCH` request for the [Tables - Update](/en-us/rest/api/loganalytics/tables/update) operation. Use the latest `apiVersion` documented there.

```REST
PATCH https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables/{tableName}?api-version={apiVersion}
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "properties": {
    "protectionLevel": "Protected"
  }
}
```

A successful response returns the table definition with `protectionLevel` set to `Protected`:

```json
{
  "properties": {
    "protectionLevel": "Protected",
    "schema": { ... },
    "retentionInDays": 30
  }
}
```

---

## Grant access to protected tables

After you protect a table, you must explicitly grant access to users who need the data. Use the built-in **Privileged Monitoring Data Reader** role for broad access, or create custom roles with `protectionLevel` ABAC conditions for more targeted access.

### Assign the Privileged Monitoring Data Reader role

The **Privileged Monitoring Data Reader** built-in role grants read access to all protected tables at the assigned scope.

The Azure portal doesn't support adding ABAC conditions to built-in roles. This restriction is a UX safeguard to prevent user errors. To add custom conditions to this role, use ARM templates, the REST API, or other programmatic methods.

# [Azure portal](#tab/portal-2)
1. In the Azure portal, go to the scope where you want to assign the role (subscription, resource group, workspace, or any supported Azure resource).
2. Select **Access control (IAM)** &gt; **Add** &gt; **Add role assignment**.
3. On the **Role** tab, search for **Privileged Monitoring Data Reader** and select it.
4. On the **Members** tab, select the user, group, or managed identity.
5. Select **Review + assign**.

# [Azure CLI](#tab/azure-cli-2)
Use the following command to assign the Privileged Monitoring Data Reader role by using the CLI.

```azurecli
# User input
subscriptionId="aaaa0a0a-bb1b-cc2c-dd3d-eeeeee4e4e4e"
resourceGroupName="myResourceGroupName"
workspaceName="myWorkspaceName"
assigneeObjectId="myAssigneeObjectId"

scope="/subscriptions/$subscriptionId/resourceGroups/$resourceGroupName"
scope+="/providers/Microsoft.OperationalInsights/workspaces/$workspaceName"

az role assignment create \
  --assignee "$assigneeObjectId" \
  --role "Privileged Monitoring Data Reader" \
  --scope "$scope"
```

---

### Grant access to specific protected tables only

If you need to limit access to individual protected tables rather than all of them, create a custom role assignment with ABAC conditions that filter on both table name and protection level.

1. Create or select a custom role based on the [access method](manage-access#access-methods) you want to use.

    - The `DataActions` required for workspace-centric access: `Microsoft.OperationalInsights/workspaces/tables/data/read`
    - The `DataActions` required for resource-centric access: `Microsoft.Insights/logs/data/read`
2. When creating the role assignment, add a condition with two expressions joined by **AND**:

    | Expression | Attribute | Operator | Value |
    | --- | --- | --- | --- |
    | 1 | `Microsoft.OperationalInsights/workspaces/tables:name` | `StringEquals` | The specific table name (for example, `AppTraces`) |
    | 2 | `Microsoft.OperationalInsights/workspaces/tables:protectionLevel` | `StringEquals` | `Protected` |

    The condition in ABAC format looks like this:

    ```
    (
      (
        !(ActionMatches{'Microsoft.OperationalInsights/workspaces/tables/data/read'})
      )
      OR
      (
        @Resource[Microsoft.OperationalInsights/workspaces/tables:name] StringEquals 'AppTraces'
        AND
        @Resource[Microsoft.OperationalInsights/workspaces/tables:protectionLevel] StringEquals 'Protected'
      )
    )
    ```

    Adjust the table name and operator as needed. For access to multiple tables, use `ForAllOfAnyValues:StringEquals` with a list of table names. For more details on expression syntax, see [Granular RBAC in Azure Monitor](granular-rbac-log-analytics#conditions-and-expressions).

### Grant time-bound access with PIM

Use [Microsoft Entra Privileged Identity Management (PIM)](/en-us/entra/id-governance/privileged-identity-management/pim-configure) to grant just-in-time, time-limited access to protected tables.

1. In PIM, create an **eligible assignment** for the Privileged Monitoring Data Reader role (or your custom role) at the desired scope.
2. Set the maximum activation duration according to your organization's policy.
3. When users need access, they activate the role in PIM. Access is automatically revoked when the activation window expires.

This pattern works well for incident response and support scenarios where engineers need temporary access to sensitive logs.

## Enable DataActionsOnly mode

By default, some roles that are based on control plane actions, such as **Reader** and **Monitoring Reader**, provide implicit read access to log data. `DataActionsOnly` mode removes this access path so that only `DataActions` govern data access.

# [Azure portal](#tab/portal-3)
1. In the Azure portal, go to **Log Analytics workspaces** and select your workspace.
2. Under **Settings**, select **Properties**.
3. Under **Data authorization mode**, select **Data actions only**.

[![Screenshot of the Azure portal showing the Properties pane with Data authorization mode set to Data actions only.](media/protected-tables-configure/portal-data-actions-only.png)](media/protected-tables-configure/portal-data-actions-only.png#lightbox)

# [Azure CLI](#tab/azure-cli-3)
Use the following command to enable `DataActionsOnly` mode by using the CLI.

```azurecli
# User input
subscriptionId="aaaa0a0a-bb1b-cc2c-dd3d-eeeeee4e4e4e"
resourceGroupName="myResourceGroupName"
workspaceName="myWorkspaceName"

# Build request URL
apiEndpoint="https://management.azure.com"
path="/subscriptions/$subscriptionId/resourceGroups/$resourceGroupName"
provider="Microsoft.OperationalInsights/workspaces/$workspaceName"
url="$apiEndpoint$path/providers/$provider?api-version=2025-02-01"

az rest --method patch --url "$url" \
  --body '{"properties": {"features": {"dataAuthorizationMode": "DataActionsOnly"}}}'
```

# [REST API](#tab/rest-3)
To enable `DataActionsOnly` mode, use this `PATCH` request for the [Workspaces - Update](/en-us/rest/api/loganalytics/workspaces/update) operation. Use the latest `apiVersion` documented there.

```REST
PATCH https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}?api-version={apiVersion}
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "properties": {
    "features": {
      "dataAuthorizationMode": "DataActionsOnly"
    }
  }
}
```

---

After you enable `DataActionsOnly` mode, verify that users who previously relied on control plane roles for log access now receive appropriate role assignments based on `DataActions`.

## Verify your configuration

Run these checks to confirm that protection and access grants are working correctly.

### Confirm that non-privileged users see no data

1. Sign in as a user who has the Log Analytics Reader role but doesn't have the Privileged Monitoring Data Reader role or a custom role with a `protectionLevel` condition.
2. Open the workspace in the Azure portal and go to **Logs**.
3. Run a query against the protected table.

    ```kusto
    ProtectedTableName
    | take 10
    ```
4. Confirm that the query succeeds but returns zero rows.

### Confirm that privileged users see data

1. Sign in as a user who has the Privileged Monitoring Data Reader role or an appropriate custom role with ABAC conditions.
2. Run the same query.
3. Confirm that the query returns data rows.

### Check Activity Log for configuration changes

Open **Activity Log** for the workspace and filter by the operation name **Update Table**. Look for entries that show changes to the `protectionLevel` property. These entries confirm when and by whom tables were protected.

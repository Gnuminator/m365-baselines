---
source: https://learn.microsoft.com/fabric/security/service-admin-object-level-security
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "g1oMfBmfV+FhiVTqej2KQNorpL4="
last_modified: Fri, 04 Dec 2026 03:00:02 GMT
learn_updated_at: 2026-11-24T06:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/fabric/security/service-admin-object-level-security
sha256: ec93ecab045e2f966a90ec75d6702a4527a55d99a586fccc0984e1e4040fc8b6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Object-Level Security (OLS) with Power BI - Microsoft Fabric

Object-level security (OLS) enables model authors to secure specific tables or columns from report viewers. For example, a column that includes personal data can be restricted so that only certain viewers can see and interact with it. In addition, you can also restrict object names and metadata. This added layer of security prevents users without the appropriate access levels from discovering business-critical or sensitive personal information like employee or financial records. For viewers that don’t have the required permission, it's as if the secured tables or columns don't exist.

## Create a report that uses OLS

Like row-level security (RLS), OLS is also defined within model roles. You can create OLS definitions using Tabular Model Definition Language (TMDL) view or external tools such as [Tabular Editor](https://tabulareditor.com).

### Configure object-level security by using TMDL view

TMDL view enables you to define OLS rules directly within your semantic model by using TMDL scripts, so you don't need external tools.

1. Open TMDL view in your authoring environment.
2. Create a new TMDL script tab and write a `createOrReplace` script that defines a role with the appropriate `metadataPermission` for the table or column you want to secure.

    - **None**: OLS is enforced and the table or column is hidden from that role.
    - **Read**: The table or column is visible to that role.

To secure the entire table:

```
createOrReplace

    role CategoriesOLS
        modelPermission: read

        tablePermission Customers
            metadataPermission: none
```

To secure a specific column:

```
createOrReplace

    role CategoriesOLS
        modelPermission: read

        tablePermission Customers
            columnPermission Address
                metadataPermission: none
```

1. Use the **Preview** button before applying to review the changes that are made to the semantic model.
2. Select the **Apply** button to execute the TMDL script and apply the role definition to the semantic model.
3. Publish your semantic model to the Power BI service.
4. In the Power BI service, select the **More options (...)** menu for the semantic model. Select the **Security** page and assign members or groups to their appropriate roles.

### Configure object-level security using tabular editor

1. In Power BI Desktop, [create the model](service-admin-row-level-security#define-roles-and-rules-in-power-bi-desktop) and roles that define your OLS rules.
2. On the **External tools** ribbon, select **Tabular Editor**. If you don’t see the Tabular Editor button, install the [program](https://tabulareditor.com). When open, Tabular Editor automatically connects to your model.

    ![Screenshot of External tools Menu.](media/service-admin-object-level-security/external-tools.png)
3. In the **Model** view, select the dropdown menu under **Roles**. The roles you created in step 1 appear.

    ![Screenshot of roles names being displayed under roles folder in model view.](media/service-admin-object-level-security/display-roles.png)
4. Select the role you want to enable an OLS definition for, and expand the **Table Permissions**.

    ![Screenshot showing where to access the table permissions for OLS.](media/service-admin-object-level-security/open-permissions.png)
5. Set the permissions for the table or column to *None* or *Read*.

    **None**: OLS is enforced and the table or column is hidden from that role. **Read**: The table or column is visible to that role.

# [To secure the whole table](#tab/table)
Set categories under *Table Permissions* to *None*.

![Screenshot of setting OLS rule to none for the entire table.](media/service-admin-object-level-security/define-rule-table.png)

# [To secure a specific column](#tab/column)
Select the category and set the *Object Level Security* to *None*.

[![Screenshot of setting OLS rule to none for the address column.](media/service-admin-object-level-security/define-rule-column.png)](media/service-admin-object-level-security/define-rule-column.png#lightbox)

---
6. After you define OLS for the roles, save your changes.

    ![Screenshot of saving role definitions.](media/service-admin-object-level-security/save-roles.png)
7. In Power BI Desktop, publish your semantic model to the Power BI service.
8. In the Power BI service, navigate to the **Security** page by selecting the **More options (...)** menu for the semantic model and assign members or groups to their appropriate roles.

The OLS rules are now defined. Users without the required permission receive a message that the field can't be found for all report visuals using that field.

![Screenshot of error message saying that column cannot be found or may not be used in this expression.](media/service-admin-object-level-security/error-message.png)

## Considerations and limitations

- OLS only applies to *Viewers* in a workspace. Workspace members assigned *Admin*, *Member*, or *Contributor* roles have Edit permission for the semantic model and, therefore, OLS doesn’t apply to them. Read more about [roles in workspaces](/en-us/power-bi/collaborate-share/service-roles-new-workspaces).
- Semantic models with OLS configured for one or more table or column objects aren't supported with these Power BI features:

    - Quick insights visualizations
    - Smart narrative visualizations
    - Excel Data Types gallery
- [Other OLS restrictions](/en-us/analysis-services/tabular-models/object-level-security#restrictions)

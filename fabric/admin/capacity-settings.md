---
source: https://learn.microsoft.com/fabric/admin/capacity-settings
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "ILsxUIJ/YnFD7ctSJ39DmA0uFis="
last_modified: Fri, 04 Dec 2026 02:50:03 GMT
learn_updated_at: 2026-12-03T18:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/fabric/admin/capacity-settings
sha256: 7909b1935a711e9418603839e152429b7b2283f70ce347c87f341e0c44eeddd3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage your Fabric capacity - Microsoft Fabric

This article describes the capacity settings in the Admin portal. The article is aimed at admins who want to understand how to manage their Fabric capacities.

## Get to the capacity settings

To get to the capacity settings, follow these steps:

1. In Fabric, select the gear icon (**⚙**), and then select **Admin portal**.
2. In the Admin portal, select **Capacity settings**.

## View your capacity

The capacity settings page shows a list of all the capacities in your [tenant](../enterprise/licenses#tenant). At the top of the page you can see a list of the different Fabric capacity types. Select a capacity type to view all the capacities of that type in your tenant.

- **Power BI Premium** - A capacity that was bought as part of a Power BI Premium subscription. These capacities use P SKUs.

    Note

    Power BI Premium per-capacity (P SKU) subscriptions are retiring. To keep your Power BI workloads running, migrate to Microsoft Fabric capacity (F SKUs). For an end-to-end view of the migration, see [Power BI Premium to Microsoft Fabric migration overview](/en-us/power-bi/support/premium-migration-overview). For answers to common questions, see the [Power BI Premium to Microsoft Fabric migration FAQ](/en-us/power-bi/support/premium-migration-faq).
- **Power BI Embedded** - A capacity that was bought as part of a Power BI Embedded subscription. These capacities use A or EM SKUs.
- **Trial** - A [Fabric trial](../fundamentals/fabric-trial) capacity. These capacities use Trial SKUs.
- **Fabric capacity** - A Fabric capacity. These capacities use F SKUs.

The rest of this article is divided into sections based on the different capacity types. To view the settings of your capacity, select the tab that matches your capacity type. If there's no tab to select, the section applies to all capacity types.

## Manage your capacity

This section lists basic capacity management tasks, such as creating a new capacity, changing a capacity's name and deleting a capacity.

### Create a new capacity

To create a new capacity you need to be a [Fabric admin](microsoft-fabric-admin).

# [Power BI Premium](#tab/power-bi-premium)
To create a new Power BI Premium capacity, follow these steps:

1. On the **Capacity settings** page, select **Power BI Premium**.
2. Select **Set up new capacity**.
3. On the **Set up a new capacity** page, enter the following information:

    - **Capacity name** - Give your capacity a name.
    - **Capacity admins** - Add capacity admins.
    - **Region** - Select the region you want to create the capacity in.
    - **Available v-cores** - Select the number of v-cores you want to use for the capacity.
    - **Capacity size** - Select the size of the capacity.

        Note

        If you select an EM size, you'll create a Power BI Embedded capacity.
4. Select **Create**.

# [Power BI Embedded](#tab/power-bi-embedded)
You can create a new Power BI Embedded capacity with an A SKU or an EM SKU.

#### Create a new Power BI Embedded capacity with an A SKU

To create a new Power BI Embedded capacity with an A SKU, follow these steps:

1. Log in to Azure and search for **Power BI Embedded**.
2. Select **Create**.
3. On the *Basics* tab, enter the following information:
    - **Subscription** - Select the Azure subscription you want to use for the capacity.
    - **Resource group** - Select the Azure resource group you want to use for the capacity.
    - **Resource name** - Give your capacity a name.
    - **Location** - Select the region you want to create the capacity in.
    - **Size** - Select the size of the capacity.
    - **Power BI capacity administrator** - Select the capacity admins.
4. Select **Review + create**.
5. Review the details of your capacity, and then select **Create**.

#### Create a new Power BI Embedded capacity with an EM SKU

To create a new Power BI Embedded with an EM SKU, follow these steps:

1. On the **Capacity settings** page, select **Power BI Premium**.
2. Select **Set up new capacity**.
3. On the **Set up a new capacity** page, enter the following information:
    - **Capacity name** - Give your capacity a name.
    - **Capacity admins** - Add capacity admins.
    - **Region** - Select the region you want to create the capacity in.
    - **Available v-cores** - Select the number of v-cores you want to use for the capacity.
    - **Capacity size**- Select one of these sizes:
        - **EM1** - 1 v-core
        - **EM2** - 2 v-cores
        - **EM3** - 4 v-cores
4. Select **Create**.

# [Trial](#tab/trial)
To create a new Trial capacity, see [Fabric trial](../fundamentals/fabric-trial#start-the-fabric-capacity-trial).

# [Fabric Capacity](#tab/fabric-capacity)
To create a new Fabric capacity, follow these steps:

1. On the **Capacity settings** page, select **Fabric capacity**.
2. Below the list of capacities, select the link **Set up a new capacity in Azure**. The *Create Fabric capacity* page in Azure, opens in a new tab.
3. On the Azure **Create Fabric capacity** page, enter the following information:
    - **Subscription** - Select the Azure subscription you want to use for the capacity.
    - **Resource group** - Select the Azure resource group you want to use for the capacity.
    - **Capacity name** - Give your capacity a name.
    - **Region** - Select the region you want to create the capacity in.
    - **Size** - Select the size of the capacity.
    - **Fabric capacity administrator** - Select the capacity admins.
4. Select **Review + create**.
5. Review the details of your capacity, and then select **Create**.

---

### Change the name of your capacity

To change the name of your capacity, you need to be a capacity admin. To become a capacity admin, you need to be assigned the capacity admin role in the capacity settings. For more information, see Add and remove admins.

# [Power BI Premium](#tab/power-bi-premium)
To change the name of your Power BI Premium capacity, follow these steps:

1. On the **Capacity settings** page, select **Power BI Premium**.
2. From the list of capacities, select the gear icon (**⚙**) next to the capacity you want to change.
3. Select the pencil icon next to the **Capacity name** field.
4. Enter the new name for the capacity, and then select the checkmark icon (*✓)*.

# [Power BI Embedded](#tab/power-bi-embedded)
#### EM SKUs

To change the name of your EM capacity, follow these steps:

1. On the **Capacity settings** page, select **Power BI Embedded**.
2. From the list of capacities, select the gear icon (**⚙**) next to the capacity you want to change.
3. Select the pencil icon next to the **Capacity name** field.
4. Enter the new name for the capacity, and then select the checkmark icon (*✓)*.

Note

Renaming isn't supported for A SKUs.

# [Trial](#tab/trial)
To change the name of your Trial capacity, follow these steps:

1. On the **Capacity settings** page, select **Trial**.
2. From the list of capacities, select the gear icon (**⚙**) next to the capacity you want to change.
3. Select the pencil icon next to the **Capacity name** field.
4. Enter the new name for the capacity, and then select the checkmark icon (*✓)*.

# [Fabric Capacity](#tab/fabric-capacity)
You can't change a Fabric capacity's name.

---

### Add and remove admins

To add and remove admins from your capacity, you need to be a capacity admin. Only users that belong to the tenant the capacity is part of, can be added as admins to the capacity.

# [Power BI Premium](#tab/power-bi-premium)
To add or remove admins in a Power BI Premium capacity, follow these steps:

1. On the **Capacity settings** page, select **Power BI Premium**.
2. From the list of capacities, select the capacity you want to make changes to.
3. From the *Details* tab, select expand **Admin permissions**.
4. Add or remove admins from the text box.
5. Select **Apply**.

# [Power BI Embedded](#tab/power-bi-embedded)
To add or remove admins in a Power BI Embedded capacity, follow these steps:

1. On the **Capacity settings** page, select **Power BI Embedded**.
2. From the list of capacities, select the gear icon (**⚙**) next to the capacity you want to make changes to.
3. Select the **Manage fabric capacities in Azure** link. Your Power BI Embedded capacity opens in Azure in a new tab.
4. Select **Capacity administrators** and do one of the following:
    - To add an admin, select **Add**, select the user or group to add as an admin, and then select **Select**.
    - To remove an admin, select the admin you want to remove, and then select **Delete**.

# [Trial](#tab/trial)
A [trial capacity](../fundamentals/fabric-trial#start-the-fabric-capacity-trial) is assigned to the user who signed up for the trial. You can't add or remove admins to a Trial capacity.

# [Fabric Capacity](#tab/fabric-capacity)
To add or remove admins in a Fabric capacity, follow these steps:

1. On the **Capacity settings** page, select **Fabric Capacity**.
2. From the list of capacities, select the capacity you want to make changes to.
3. From the *Details* tab, select expand **Admin permissions**.
4. Add or remove admins from the text box.
5. Select **Apply**.

---

### Resize a capacity

To resize your capacity, you need to be a capacity admin. To become a capacity admin, you need to be assigned the capacity admin role in the capacity settings. For more information, see Add and remove admins.

# [Power BI Premium](#tab/power-bi-premium)
To resize a Power BI Premium capacity, follow these steps:

1. On the **Capacity settings** page, select **Power BI Premium**.
2. Select the capacity you want to resize.
3. Select **Change size**.
4. In the *Change size* window, from the **Capacity size** dropdown, select the new size for the capacity.
5. Select **Apply**.

# [Power BI Embedded](#tab/power-bi-embedded)
To resize a Power BI Embedded capacity, follow these steps:

1. From the list of Fabric capacities, select the gear icon (**⚙**) next to the capacity you want to delete.
2. On the **Capacity settings** page, select the link **Manage fabric capacities in Azure**. A list of your Fabric capacities in Azure opens in a new tab.
3. Select the capacity you want to resize.
4. From the *Scale* section, select **Change size**.
5. Select the new size for the capacity.
6. Select **Resize**.

# [Trial](#tab/trial)
You can't resize a trial capacity.

# [Fabric Capacity](#tab/fabric-capacity)
To resize a Fabric capacity, see [Scale your capacity](../enterprise/scale-capacity).

---

### Delete a capacity

To delete a capacity you need to be a [Fabric admin](microsoft-fabric-admin).

When you delete a Power BI Premium, Trial or Fabric Capacity, non-Power BI Fabric items in workspaces assigned to the capacity are soft deleted. These Fabric items can still be seen in OneLake catalog and in the workspace list, but can't be opened or used. To restore the items, assign the workspace to another capacity in the same region as the deleted capacity. The new capacity can't be a Power BI Embedded capacity. If you deleted a trial capacity, reassign the workspace within 14 days. If you deleted a paid Fabric or Power BI Premium capacity, reassign it within 7 days. These recovery periods are separate fromf the workspace that holds these items is associated to a capacity (other than Power BI Embedded) from the same region as the deleted capacity within seven days, the deleted items are restored. This seven-day period is separate from the [workspace retention setting](workspace-retention#set-up-the-retention-period-for-deleted-collaborative-workspaces).

# [Power BI Premium](#tab/power-bi-premium)
To delete a Power BI Premium capacity, follow these steps:

1. On the **Capacity settings** page, select **Power BI Premium**.
2. From the list of *Power BI Premium* capacities, select the gear icon (**⚙**) next to the capacity you want to delete.
3. Select **Delete capacity**.
4. From the confirmation dialog, select **Delete**.

# [Power BI Embedded](#tab/power-bi-embedded)
To delete a Power BI Embedded capacity, follow these steps:

1. On the **Capacity settings** page, select **Power BI Embedded**.
2. From the list of *Power BI Embedded* capacities, select the gear icon (**⚙**) next to the capacity you want to delete.
3. Select **Delete capacity**.
4. From the confirmation dialog, select **Delete**.

# [Trial](#tab/trial)
To delete a trial capacity, you need to cancel the trial. To cancel a trial, see [End a Fabric trial](../fundamentals/fabric-trial#end-a-fabric-trial).

# [Fabric Capacity](#tab/fabric-capacity)
To delete a *Fabric Capacity*, follow these steps:

1. From the list of Fabric capacities, select the gear icon (**⚙**) next to the capacity you want to delete.
2. On the **Capacity settings** page, select the link **Manage fabric capacities in Azure**. A list of your Fabric capacities in Azure opens in a new tab.
3. From the Fabric capacities list in Azure, select the capacity you want to delete by clicking its name.
4. Select **Delete**.
5. From the confirmation dialog, retype the capacity name, and then select **Delete**.

---

### Autoscale

# [Power BI Premium](#tab/power-bi-premium)
To enable autoscale on a Power BI Premium capacity, see [Using Autoscale with Power BI Premium](/en-us/power-bi/enterprise/service-premium-auto-scale).

# [Power BI Embedded](#tab/power-bi-embedded)
To enable autoscale on a Power BI Embedded capacity, see [Using Autoscale with Power BI Premium](/en-us/power-bi/enterprise/service-premium-auto-scale).

# [Trial](#tab/trial)
Autoscale isn't available for Trial capacities.

# [Fabric Capacity](#tab/fabric-capacity)
Autoscale isn't available for Fabric capacities.

---

## Capacity settings

After selecting a capacity, you can control its settings from these two tabs:

- **Details** - Capacity details are settings that are specific to the capacity.
- **Delegated tenant settings** - Tenant settings are delegated by Fabric admins to be managed by capacity admins. Changes to these settings only affect the capacity the changes are made in.

    Note

    Delegated tenant settings are available for Power BI Premium and Fabric capacities.

To view the settings of a specific capacity, follow these steps:

1. Go to the **Capacity settings** page.
2. Select the capacity type your capacity belongs to.
3. From the list, select the capacity you want to view.

### Details

This table summarizes the actions you can take in the details section.

Note

- Some of the features in the table are only available if they are enabled in the tenant.
- Trial capacities only have some of the settings listed in the table.

| Details setting name | Description |
| --- | --- |
| Disaster Recovery | Enable [disaster recovery](/en-us/azure/reliability/reliability-fabric#set-up-disaster-recovery) for the capacity |
| Capacity usage report | The usage report is replaced with the [capacity metrics app](../enterprise/metrics-app) |
| Notifications | Enable [notification](service-admin-premium-capacity-notifications) for your capacity |
| Copilot capacity | Designate this capacity as a [Copilot in Fabric capacity](../enterprise/fabric-copilot-capacity) |
| Contributor permissions | Set up the ability to add workspaces to the capacity. Select one of these two options:- The entire organization<br>- Specific users or security groups |
| Admin permissions | Give specific users the ability to do the following:- Change capacity settings<br>- Add contributors to the capacity<br>- Add or remove workspaces from the capacity |
| Power BI workloads | Configure [Power BI workloads](/en-us/power-bi/enterprise/service-admin-premium-workloads) for:- [Semantic models](/en-us/power-bi/enterprise/service-admin-premium-workloads#semantic-models)<br>- [Paginated reports](/en-us/power-bi/enterprise/service-admin-premium-workloads#paginated-reports)<br>- [AI](/en-us/power-bi/enterprise/service-admin-premium-workloads#ai-preview) |
| Preferred capacity for My workspace | Designate the capacity as the default capacity for [My workspaces](portal-workspaces#govern-my-workspaces) |
| Data Engineering/Science Settings | Allow workspace admins to set the size of their spark [pools](../data-engineering/workspace-admin-settings#pool) |
| Workspaces assigned to this capacity | ^\*^Add or remove workspaces assigned to the capacity |

^\*^ To assign a workspace to a Fabric capacity or a capacity with an A SKU, you need to have a capacity **contributor** role, and a workspace admin role. A **contributor** on a capacity can assign workspaces to that capacity but can't modify capacity settings or delete the capacity. This role is typically used to allow workspace admins to move their workspaces into a managed capacity without giving them full administrative control.

### Delegated tenant settings

Use [Delegating admin settings](admin-overview#delegate-admin-rights) to grant granular access to features in the capacity. The delegated tenant settings section lists these tenant settings:

- Workload management tenant settings that are automatically delegated to the capacity.
- Tenant settings delegated by the Fabric Admin.

By default, delegated tenant settings inherit their configuration from the tenant. To override this configuration, follow the steps below. When the tenant setting delegation is enabled, you can disable delegation by clearing the *Override tenant admin selection* checkbox.

1. From the **Delegate tenant setting** list, open the setting you want to delegate permissions for.
2. Select the **Override tenant admin selection** checkbox.
3. Select **Enabled**.
4. In the *Apply to* section, select one of the following options:

    - **All the users in capacity** - Delegate the setting to all the users in the capacity.
    - **Specific security groups** - Apply the setting to specific security groups. Enter the security groups you want to apply the setting to.

    To exclude specific security groups from the setting, select **Except specific security groups** and enter the security groups you want to exclude. This setting is optional and can be used with together with the *Apply to* setting.
5. Select **Apply**.

## Manage max memory for semantic models

To optimize performance and prevent memory-related errors, administrators can adjust the **Max memory (%)** setting for semantic models within the Power BI Premium and Power BI Embedded capacity settings.

1. Go to the **Admin portal**.
2. Select **Capacity settings**.
3. Choose the relevant capacity and click on the **Workloads** tab.
4. Locate the **Semantic models** section.
5. Adjust the **Max memory (%)** slider to allocate more memory as needed.

Note

Increasing memory allocation may help resolve issues such as model loading failures or performance bottlenecks. For more context on SKU limitations, see [Semantic model SKU limitation](../enterprise/powerbi/service-premium-what-is#semantic-model-sku-limitation).

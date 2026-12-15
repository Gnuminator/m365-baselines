---
source: https://learn.microsoft.com/entra/id-governance/tenant-governance/how-to-create-monitor
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WBfswWs6TbOolzlBiwnrghNX9WQ="
last_modified: Sat, 05 Dec 2026 09:51:29 GMT
learn_updated_at: 2026-11-13T23:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/how-to-create-monitor
sha256: 7581005e88604dc98b2e7565e06e3421cd2664c544251e8eef87b37b730010ad
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a configuration monitor - Microsoft Entra ID Governance

Configuration monitors evaluate a tenant against a configuration baseline and report configuration drift. Use a monitor when you want to track whether a tenant stays aligned with a known-good configuration.

Configuration management supports operations in the home tenant and in other tenants that are connected through governance relationships.

## Prerequisites

- Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a [Global Administrator](../../identity/role-based-access-control/permissions-reference#global-administrator).
- The tenant has licenses for **Tenant Governance Basic** or **Tenant Governance Premium**. Basic includes monitoring in the home tenant and governed tenants; Premium isn't required solely for cross-tenant monitoring. For licensing requirements and resource capacity, see [Microsoft Entra Tenant Governance licensing](licensing).
- You have read permissions for the resource types included in the monitor's configuration baseline.
- The Tenant Configuration Management service has permissions for the workloads and resource types included in the monitor baseline. To assign or remove permissions for the service, see [Configure configuration management service permissions](how-to-set-up-permissions-tenant-monitoring).
- For monitoring another tenant, an active [governance relationship](governance-relationships) connects your tenant to the governed tenant. Configure the required delegated permissions and ensure that your delegated roles allow you to read the selected resources in that tenant.

## Start monitor creation

To start creating a configuration monitor, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a [Global Administrator](../../identity/role-based-access-control/permissions-reference#global-administrator).
2. Browse to **Tenant Governance**. Under **Tenant management**, select **Monitors** for the home tenant. Under **Other tenants**, select **Monitors (Preview)** for a governed tenant.
3. Select **New monitor**.

[![Screenshot of the monitor list with the New monitor command and Tenant Governance navigation.](../media/tenant-governance-configuration-management/monitors-overview.png)](../media/tenant-governance-configuration-management/monitors-overview.png#lightbox)

## Complete the monitor wizard

Complete the wizard steps to configure and create the monitor:

1. For a governed-tenant monitor, select the target tenant on **Tenants**. This step isn't shown for home-tenant monitors, which use your current tenant.
2. On **Settings**, enter a monitor name and an optional description. Governed-tenant monitor names must contain 8 to 256 characters and use only letters, numbers, and spaces.
3. On **Configuration baseline**, upload a baseline JSON file, select **Import from snapshot**, or select a configuration baseline template. If you select **Import from snapshot**, search by snapshot name, select a snapshot, and then select **Import**. You can use the in-page editor to manually compose or edit the configuration baseline.
4. On **Permissions**, review the service's application permissions and role assignments for the selected target tenant, including whether the service has permission to:

    - Read the required Microsoft Graph resources, to monitor Microsoft Entra or Intune resources.
    - Authenticate to Exchange, to monitor Exchange, Defender, or Purview resources.
    - Use the **Teams Reader** role, to monitor Teams resources.

    Note

    This step is read-only. It doesn't evaluate whether the user is authorized to create a monitor with the selected resources. It also doesn't show or validate whether the permissions assigned to the configuration management service locally within Exchange Online, Defender, or Purview are sufficient to create a monitor with resources in those services.
5. If readiness shows missing permissions, configure them on **Configuration management permissions**, and then review readiness again. For another tenant, also verify that the governance relationship and delegated access are active.
6. On **Review**, verify the target tenant and baseline, review the summary, and create the monitor.

After you create the monitor, it runs automatically on its schedule. Results are available after the first run completes. The home-tenant wizard in earlier versions of the experience shows **Permissions** before **Configuration baseline**, rather than starting with **Settings**.

To learn how to review monitor results and configuration drift, see [View monitor results and manage monitors](how-to-see-monitor-results).

## Troubleshoot other-tenant monitoring (Preview)

The governed-tenant monitor list shows the target tenant for each monitor.

[![Screenshot of governed-tenant monitors showing the target tenant and status of each monitor.](../media/tenant-governance-configuration-management/governed-tenant-monitors.png)](../media/tenant-governance-configuration-management/governed-tenant-monitors.png#lightbox)

If the target tenant isn't available, verify the governance relationship and your access to that tenant. If creation or a later run fails, review the error and permission readiness for the target workload. Relationship changes, removed consent, or missing workload-specific roles can prevent later runs even if monitor creation succeeded.

---
source: https://learn.microsoft.com/entra/id-governance/tenant-governance/configuration-deployments
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9Y0TaABeKnfuLWtJ2sKgj+3Lmiw="
last_modified: Sat, 12 Dec 2026 13:50:58 GMT
learn_updated_at: 2026-12-12T08:42:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/configuration-deployments
sha256: e03841cc311974dd30e321ff97978ea0e743b6de2d4fbabca9a4843e82c2bb49
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configuration deployments (Preview) - Microsoft Entra ID Governance

A configuration deployment applies baseline-defined settings to a target tenant. Use Configuration deployments to apply baseline-defined configuration to the home tenant or governed tenants.

Use deployments to roll out approved settings, establish a known-good configuration, or apply controlled changes. Unlike a monitor, which evaluates configuration, a deployment changes resource settings.

The deployment list shows the source template, target tenant, and status for each deployment.

[![Screenshot of configuration deployments with source templates, target tenants, and statuses.](../media/tenant-governance-configuration-management/configuration-deployments.png)](../media/tenant-governance-configuration-management/configuration-deployments.png#lightbox)

## Supported resources

For the list of supported resources for configuration deployments, see [Supported resources for remediation and applyOnce (preview)](/en-us/graph/utcm-remediation-applyonce-resources).

## Baseline and target tenant

Create a deployment from baseline JSON, a snapshot, or a configuration baseline template. Review the resource properties and dependencies before applying the baseline.

Configuration management supports operations in the home tenant and in other tenants that are connected through governance relationships. For a governed tenant, verify the active relationship, delegated access, and workload permissions. A relationship alone doesn't grant permission to change every resource.

## Deployment status

A deployment is asynchronous. Use its status and resource-level results to determine the outcome.

The deployment list displays **Running** or **Completed**. These lifecycle states don't describe whether every resource was applied successfully. Review the run outcome on **Deployment results**, and use **Resource deployment failures** to inspect errors.

| Execution outcome | Meaning | Next action |
| --- | --- | --- |
| **In progress** | The deployment is applying configuration. | Wait for completion and review available resource outcomes. |
| **Successful** | The execution reports successful completion. | Use a monitor to validate alignment with the baseline. |
| **Partially successful** | Some configuration changes succeeded and others didn't. | Review each failed resource and resolve its error before retrying. |
| **Failed** | The deployment didn't complete successfully. | Review errors and actual resource state before planning another deployment. |

Don't treat a failed or partially successful deployment as proof that no settings changed. Inspect resource outcomes and the target tenant before retrying. Don't assume that deployment failure rolls back successful changes.

The following details view illustrates a partially successful deployment and its baseline version.

[![Screenshot of deployment details with the template version and a partial-success status.](../media/tenant-governance-configuration-management/configuration-deployment-details.png)](../media/tenant-governance-configuration-management/configuration-deployment-details.png#lightbox)

## Validate after deployment

Create or update a monitor for the deployed baseline and target tenant. Verify that a monitor run succeeds with zero detected drifts to confirm that the monitored configuration matches the baseline. A successful execution status alone doesn't mean that no drift was detected. Later monitor runs detect changes after deployment.

On **Ongoing monitoring** in the deployment wizard, select **Yes** to create a separate monitor from the same configuration. If monitor creation fails, the deployment can still exist; review the warning and create the monitor separately.

Workload-specific systems remain the source of truth for the resource state.

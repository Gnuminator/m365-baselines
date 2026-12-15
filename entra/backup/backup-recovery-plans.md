---
source: https://learn.microsoft.com/entra/backup/backup-recovery-plans
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "KQ9PMQUZJsNKsfEPNppBMNpL4/g="
last_modified: Tue, 08 Dec 2026 08:58:58 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/backup/backup-recovery-plans
sha256: d4ba77477eb65a04f2ac66f730bd9a621d8d57f8769e27bbe69988c1da3e61c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Backup and Recovery plans - Microsoft Entra

Microsoft Entra Backup and Recovery has Standard and Premium plans for daily backups of supported directory objects. Both plans support the same backup, difference-report, and recovery capabilities. They differ in retention, initial difference-report and recovery performance, licensing, and billing.

Identity administrators can use this comparison to choose the plan that meets their organization's retention and billing needs.

Note

The Premium plan is in preview and must be turned on in the Microsoft 365 admin center. To get started, see [Set up Microsoft 365 Backup](/en-us/microsoft-365/backup/backup-setup?view=o365-worldwide).

## Compare Standard and Premium plans

The following table summarizes the plan differences.

| **Capability** | **Standard plan** | **Premium plan (preview)** |
| --- | --- | --- |
| **Retention** | Up to 7 days of daily backups. | Up to 30 days of daily backups. |
| **Backup frequency** | Once a day. | Once a day. |
| **[Supported objects](scope-supported-objects-limitations)** | All object types supported by Microsoft Entra Backup and Recovery. | The same supported object types as the Standard plan. |
| **Difference reports and recovery** | The first operation against an unloaded backup loads the backup data. Later operations against the same backup reuse the loaded data. | Initial processing skips data loading, allowing faster full difference-report generation or recovery. |
| **Recovery scope** | Recover all supported objects, selected object types, or specific object IDs. | The same recovery scope as the Standard plan. |
| **Licensing prerequisites** | Included with Microsoft Entra ID P1 and P2 licenses. | Microsoft Entra ID P1 and P2 licenses aren't required. The tenant must have at least one SharePoint license or a license that includes SharePoint. |
| **Billing model** | Included with Microsoft Entra ID P1 and P2 licenses. | Consumption-based billing at $0.025 USD per protected object per month. For pricing details, see [Microsoft Entra Backup and Recovery Premium pricing](backup-recovery-premium-pricing). |
| **Default state** | Available automatically for tenants with Microsoft Entra ID P1 or P2 licenses. | Off by default. |

## How Premium retention accumulates

Premium backup history grows after each daily backup cycle until 30 days are available.

For a tenant that already has Standard plan backups:

| **Time after Premium is enabled** | **Available backup history** | **Premium billing** |
| --- | --- | --- |
| **Day 1** | Six Standard backups and one Premium backup. | One day of Premium backup data. |
| **Day 2** | Five Standard backups and two Premium backups. | Two days of Premium backup data. |
| **Day 30** | Thirty Premium backups in a rolling window. | Thirty days of Premium backup data. |

For a tenant without Microsoft Entra ID P1 or P2 licenses, backup history starts with the first Premium backup and grows by one backup after each daily backup cycle.

## How to identify the plan type

To identify your tenant's current plan, go to **Backup and recovery** &gt; **Settings** in the Microsoft Entra admin center. Under **Plan status**, **Current plan** shows **Standard** or **Premium**.

[![Screenshot of the Backup and recovery Settings page showing Premium as the current plan under Plan status.](media/backup-recovery-plans/plan-status.png)](media/backup-recovery-plans/plan-status.png#lightbox)

To identify the plan associated with a specific backup, go to **Backups** and check the **Plan** column. Each backup shows **Standard** or **Premium**. Retained Standard and Premium backups can appear together and are sorted by date.

[![Screenshot of the Backups page showing Standard and Premium values in the Plan column.](media/backup-recovery-plans/backup-plan-column.png)](media/backup-recovery-plans/backup-plan-column.png#lightbox)

## What happens when Premium stops

Premium can stop because an administrator turns it off or because of a billing issue. In either case:

- The service stops creating new Premium backups.
- Existing Premium backups remain available for difference reports and recovery jobs until they expire.
- The **Plan** column continues to identify retained Premium backups.

For tenants with Microsoft Entra ID P1 or P2 licenses, new Standard backups begin accumulating after Premium stops. The backup list can contain retained Premium backups and new Standard backups at the same time.

For tenants without Microsoft Entra ID P1 or P2 licenses, no new Standard backups are created.

If Premium stops because of a billing issue, use the Microsoft 365 admin center to review the billing status.

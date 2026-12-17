---
source: https://learn.microsoft.com/fabric/governance/service-security-sensitivity-label-downstream-inheritance
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "a4Bou7cXDNXuUwvRUzj9olseWZ4="
last_modified: Fri, 04 Dec 2026 08:57:48 GMT
learn_updated_at: 2026-11-24T18:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/fabric/governance/service-security-sensitivity-label-downstream-inheritance
sha256: 8f530983fcd285079e465ae6aef951513ff3ff49494f8f78cbf3743898c4e1e9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sensitivity label downstream inheritance in Power BI - Microsoft Fabric

When a sensitivity label is applied to a semantic model or report in the Power BI service, it's possible to have the label trickle down and be applied to content that's built from that semantic model or report. For semantic models, this means other semantic models, reports, and dashboards. For reports, this means dashboards. This capability is called downstream inheritance.

Downstream inheritance is a critical link in Power BI's end-to-end information protection solution. Together with [inheritance from data sources](service-security-sensitivity-label-inheritance-from-data-sources), [inheritance upon update and relationship changes](service-security-sensitivity-label-inheritance-upon-update), [inheritance upon creation of new content](/en-us/power-bi/enterprise/service-security-sensitivity-label-overview#sensitivity-label-inheritance-upon-creation-of-new-content), [inheritance upon export to file](/en-us/power-bi/enterprise/service-security-sensitivity-label-overview#sensitivity-labels-and-protection-on-exported-data), and other capabilities for applying sensitivity labels, downstream inheritance helps ensure that sensitive data remains protected throughout its journey through Power BI, from data source to point of consumption.

Downstream inheritance is illustrated using [lineage view](/en-us/power-bi/collaborate-share/service-data-lineage). When a label is applied to the semantic model *Customer profitability*, that label filters down and gets applied to the semantic model's downstream content: the reports that are built using that semantic model, and, in this case, a dashboard that's built from visuals from one of those reports.

![Screenshot of lineage view that shows downstream inheritance.](media/sensitivity-labels/downstream-inheritance-lineage-view.png)

Important

- Downstream inheritance never overwrites labels that were applied manually.
- Downstream inheritance never overwrites a label with a less restrictive label.

## Downstream inheritance vs. inheritance upon creation

It's important to understand the difference between downstream inheritance and inheritance upon item creation:

- **Downstream inheritance** applies labels to *existing* downstream items when you change a label on a parent item (semantic model or report). This feature is what this article describes.
- **Inheritance upon creation** automatically applies a label to a *new* item when you create it based on a labeled parent item. This happens regardless of the downstream inheritance settings.

For example, when you create a new report based on a labeled semantic model, the report automatically inherits the semantic model's label to prevent creating unlabeled artifacts that could expose data. This inheritance upon creation occurs even if the **Automatically apply sensitivity labels to downstream content** tenant setting is disabled.

The **Automatically apply sensitivity labels to downstream content** setting only controls whether labels propagate to existing downstream items when you change a parent item's label. It doesn't affect label inheritance when you create new items.

For more information about inheritance upon creation, see [Sensitivity label inheritance upon creation of new content](/en-us/power-bi/enterprise/service-security-sensitivity-label-overview#sensitivity-label-inheritance-upon-creation-of-new-content).

## Downstream inheritance modes

Downstream inheritance operates in one of two modes. The Power BI admin decides via a tenant setting which mode is operable on the tenant.

- **Downstream inheritance with user consent** (default): In this mode, when users apply sensitivity labels on semantic models or reports, they can choose whether to also apply that label downstream. They make their choice by selecting the box that appears with the sensitivity label selector.
- **Fully automated downstream inheritance** (when enabled by a Power BI admin): In this mode, downstream inheritance happens automatically whenever a label is applied to a semantic model or report. There's no checkbox provided for user consent.

The two downstream inheritance modes are explained in more detail in the following sections.

### Downstream inheritance with user consent

In user consent mode, when a user applies a sensitivity label to a semantic model or report, they can choose whether to apply the label to its downstream content as well. A checkbox appears along with the label selector:

![Screenshot of the sensitivity label dialog with the user consent for downstream inheritance checked.](media/sensitivity-labels/downstream-inheritance-user-consent-checkbox.png)

By default, the checkbox is selected. This means that when the user applies a sensitivity label to a semantic model or report, the label propagates down to its downstream content. For each downstream item, the label is applied only if:

- The user who applied or changed the label has Power BI edit permissions on the downstream item (that is, the user is an admin, member, or contributor in the workspace where the downstream item is located).
- The user who applied or changed the label is [authorized](/en-us/power-bi/enterprise/service-security-sensitivity-label-change-enforcement) to change the sensitivity label that already exists on the downstream item.

Clearing the checkbox prevents the label from being inherited downstream.

### Fully automated downstream inheritance

In fully automated mode, a label applied to either a semantic model or report is automatically propagated and applied to the semantic model or report’s downstream content, without regard to edit permissions on the downstream item and the [usage rights](/en-us/power-bi/enterprise/service-security-sensitivity-label-change-enforcement) on the label.

## Relaxed label change enforcement

In certain cases, downstream inheritance (like other automated labeling scenarios) can result in a situation where no user has all the required permissions needed to change a label. For such situations, label change enforcement relaxations are in place to guarantee access to affected items. See [Relaxations to accommodate automatic labeling scenarios](/en-us/power-bi/enterprise/service-security-sensitivity-label-change-enforcement#relaxations-to-accommodate-automatic-labeling-scenarios) for detail.

## Enabling fully automated downstream inheritance

The tenant setting **Automatically apply sensitivity labels to downstream content** controls fully automated downstream inheritance. This setting is enabled by default when information protection is enabled (that is, when the tenant setting **Allow users to apply sensitivity labels for content** is enabled). To change the downstream inheritance setting, [go to the tenant settings](../admin/about-tenant-settings#how-to-get-to-the-tenant-settings) and enable or disable the **Automatically apply sensitivity labels to downstream content** setting as desired.

![Screenshot of tenant setting for automatically applying labels to downstream content.](media/service-security-sensitivity-label-downstream-inheritance/downstream-inheritance-fully-automated-tenant-switch.png)

## Considerations and limitations

- Downstream inheritance is limited to 80 items. If the number of downstream items exceeds 80, no downstream inheritance takes place. Only the item the label was actually applied to receives the label.
- Downstream inheritance never overwrites manually applied labels. See the following section for a significant consideration.
- Downstream inheritance never replaces a label on downstream content with a label that's less restrictive than the currently applied label.
- [Sensitivity labels inherited from data sources](service-security-sensitivity-label-inheritance-from-data-sources) are automatically propagated downstream only when fully automated downstream inheritance mode is enabled.

### Downstream inheritance between semantic models and reports published from *.pbix* files

When you publish a *.pbix* file that has a sensitivity label, the label that's inherited by the semantic model and report created in the service is considered to be automatically or manually applied depending on whether the label on the *.pbix* file was automatically or manually applied. This has implications for subsequent downstream inheritance from the semantic model to its associated report. If the label on the *.pbix* file was automatically applied, then later, after publishing, if the label on the semantic model is changed, the associated report inherits the change. If, however, the label on the *.pbix* file was manually applied, then if the label on the semantic model is changed, the label on its associated report **is not** overwritten, as it's considered to be manually applied. This is in keeping with the rule that downstream inheritance never overwrites a manually applied label.

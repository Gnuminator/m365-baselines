---
source: https://learn.microsoft.com/fabric/enterprise/powerbi/service-security-sensitivity-label-change-enforcement
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "SXUBjTftdH6fv0p9PexbM2EzZA0="
last_modified: Wed, 16 Dec 2026 06:40:30 GMT
learn_updated_at: 2026-12-16T06:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-security-sensitivity-label-change-enforcement
sha256: 6474121587cac84bdac5fba19cf67d843fb38077c14528839fe3bda4fe34f041
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sensitivity label change enforcement - Microsoft Fabric

Power BI restricts permission to change or remove sensitivity labels from Microsoft Purview Information Protection that have file encryption settings to authorized users only.

Authorized users are:

- The user who applied the sensitivity label.
- Users who have been assigned at least one of the following [usage rights](/en-us/microsoft-365/compliance/encryption-sensitivity-labels?view=o365-worldwide&amp;preserve-view=true) to the label in the labeling admin center ([Microsoft Purview compliance portal](https://compliance.microsoft.com/)):
    - OWNER
    - EXPORT
    - EDIT and EDITRIGHTSDATA

Users who try to change a label and can’t should ask the person who applied the label to perform the modification, or they can contact their Microsoft 365/Office security administrator and ask to be granted the necessary usage rights.

## Relaxations to accommodate automatic labeling scenarios

Power BI supports several capabilities, such as [label inheritance from data sources](/en-us/fabric/governance/service-security-sensitivity-label-inheritance-from-data-sources) and [downstream inheritance](/en-us/fabric/governance/service-security-sensitivity-label-downstream-inheritance), which automatically apply sensitivity labels to content. These automated scenarios can result in situations where no user has been set as the RMS label issuer for a label on an item. This means that there is no user who is guaranteed to be able to change or remove the label.

In such cases, the usage rights requirements for changing or removing the label are relaxed - a user needs just one of the following usage rights to be able to change or remove the label:

- OWNER
- EXPORT
- EDIT

If no user has even these usage rights, nobody will be able to change or remove the label from the item, and access to the item is potentially endangered.

To avoid this situation, the Power BI admin can enable the **Allow workspace admins to override automatically applied sensitivity labels (preview)** tenant setting. This makes it possible for workspace admins to override automatically applied sensitivity labels without regard to label change enforcement rules.

To enable this setting, go to **OneLake catalog** &gt; **Govern** &gt; **Configurations** &gt; **Tenant settings** &gt; **Information protection**.

[![Screenshot tenant switch allowing workspace admins to override automatically set sensitivity labels.](media/service-security-sensitivity-label-change-enforcement/relaxations-allow-workspace-admins-tenant-switch.png)](media/service-security-sensitivity-label-change-enforcement/relaxations-allow-workspace-admins-tenant-switch.png#lightbox)

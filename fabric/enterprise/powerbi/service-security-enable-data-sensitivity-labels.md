---
source: https://learn.microsoft.com/fabric/enterprise/powerbi/service-security-enable-data-sensitivity-labels
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "msSlAsIUHOi91OZdSSsDbX8bZQM="
last_modified: Wed, 16 Dec 2026 06:40:10 GMT
learn_updated_at: 2026-12-16T06:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-security-enable-data-sensitivity-labels
sha256: ba1a8a24fe73a781774a976959c9518f5826d207137874ff9386f881adcfe14d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable sensitivity labels in Fabric and Power BI - Microsoft Fabric

In order for [sensitivity labels from Microsoft Purview Information Protection](/en-us/microsoft-365/compliance/sensitivity-labels) to be used in Fabric and Power BI (including Power BI Desktop), they must be enabled on the tenant. This article shows Fabric admins how to do this. For an overview about sensitivity labels in Fabric, see [Sensitivity labels in Fabric](service-security-sensitivity-label-overview). For information about applying sensitivity labels in Fabric, see [Apply sensitivity labels to Fabric items](/en-us/fabric/get-started/apply-sensitivity-labels).

When sensitivity labels are enabled:

- Specified users and security groups in the organization can [apply sensitivity labels](/en-us/fabric/get-started/apply-sensitivity-labels) to their Fabric content. In the Fabric service, this means any Fabric item. In Power BI Desktop, it means their *.pbix* files.
- In the service, all members of the organization can see those labels. In Desktop, only members of the organization who have the labels published to them can see the labels.

Enabling sensitivity labels requires an Azure Information Protection license. For details, see Licensing and requirements.

#### Give us your feedback

The product team would love to get your **[feedback](https://forms.office.com/pages/responsepage.aspx?id=v4j5cvGGr0GRqy180BHbR-PPBJBIRPlBpEYIBVrF5lRUREtUREJJRzJZSzcyM1pZWU9LOUdSVkFKWC4u)** about Fabric's information protection capabilities and its integration with Microsoft Purview Information Protection. Help us meet your information protection needs! Thanks!

## Licensing and requirements

- An Azure Information Protection Premium P1 or Premium P2 license is required to apply or view sensitivity labels from Purview Information Protection. Azure Information Protection can be purchased either standalone or through one of the Microsoft licensing suites. For details, see [Azure Information Protection pricing](https://microsoft.com/security/business/information-protection/microsoft-purview-information-protection#Pricing).

    Note

    If your organization uses Azure Information Protection sensitivity labels, they need to be migrated to the Purview Information Protection Unified Labeling platform in order for the them to be used in Fabric. [Learn more about migrating sensitivity labels](/en-us/azure/information-protection/configure-policy-migrate-labels).
- To be able to apply labels to Power BI Fabric items, a user must have a Power BI Pro or Premium Per User (PPU) license in addition to one of the Azure Information Protection licenses mentioned above.
- Office apps have their own [licensing requirements for viewing and applying sensitivity labels](/en-us/microsoft-365/compliance/get-started-with-sensitivity-labels#subscription-and-licensing-requirements-for-sensitivity-labels).
- Before enabling sensitivity labels on your tenant, make sure that sensitivity labels have been defined and published for relevant users and groups. For details, see [Create and configure sensitivity labels and their policies](/en-us/microsoft-365/compliance/create-sensitivity-labels).
- Customers in China must enable rights management for the tenant and add the Microsoft Purview Information Protection Sync Service service principal, as described in steps 1 and 2 under [Configuration for customers in 21Vianet](/en-us/azure/information-protection/parity-between-azure-information-protection#configuration-for-customers-in-21vianet).
- Using sensitivity labels in Desktop requires the Desktop December 2020 release or later.

    Note

    If you try to open a protected .pbix file with a Desktop version earlier than December 2020, it will fail, and you'll be prompted to upgrade your Desktop version.

## Enable sensitivity labels

Sensitivity labels must be enabled in your tenant before they can be used in both in the Fabric service and in Power BI Desktop. This section describes how to enable them in the Fabric tenant settings.

To enable sensitivity labels on your tenant:

1. Go to the [Fabric admin portal](/en-us/fabric/admin/admin-center#how-to-get-to-the-admin-portal).
2. Choose **Tenant settings** on the navigation pane.
3. Find the **Information protection** section and expand **Allow users to apply sensitivity labels for content**.
4. Turn on the toggle switch.
5. Define who can apply and change sensitivity labels on Fabric items:

    - Select **The entire organization** if you want everyone in the organization to be able to apply and change labels on items. This is the default setting.
    - Select **Specific security groups** if you want to allow this capability for only certain users. Make sure that the security group(s) you specify contain only users who you want to be able to apply and change sensitivity labels on items.
6. If you want certain users not to be able to apply and change sensitivity labels on items, mark the **Except specific security groups** checkbox and specify a security group(s) that contains just those users.
7. When done, press **Apply**.

Important

Users who this setting allows to apply and change sensitivity labels must also have *Create* and *Edit* permissions on any item they wish to apply or change a label on.

## Troubleshooting

Fabric uses sensitivity labels from Microsoft Purview Information Protection. Thus if you encounter an error message when trying to enable sensitivity labels, it might be due to one of the following reasons:

- Sensitivity labels haven't been migrated to the Microsoft Purview Information Protection version supported by Fabric.
- No sensitivity labels from Microsoft Purview Information Protection have been defined in the organization.

## Considerations and limitations

For a list of sensitivity label limitations in Fabric and Power BI, see [Sensitivity labels in Power BI](service-security-sensitivity-label-overview#considerations-and-limitations).

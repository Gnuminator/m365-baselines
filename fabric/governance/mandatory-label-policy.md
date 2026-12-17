---
source: https://learn.microsoft.com/fabric/governance/mandatory-label-policy
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "bIa/qahYEHzJ2hZB/3BjWaY32h4="
last_modified: Fri, 04 Dec 2026 08:57:43 GMT
learn_updated_at: 2026-11-24T18:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/fabric/governance/mandatory-label-policy
sha256: 2d2e188757e495431e9e9edfc91a6d5b57f1f603f3b664de9dc8c10d3664c3b8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Mandatory label policy in Fabric and Power BI - Microsoft Fabric

To help ensure comprehensive protection and governance of sensitive data, you can require your organization's Fabric and Power BI users to apply sensitivity labels to items they create or edit. You do this by enabling, in their sensitivity label policies, a special setting for mandatory labeling in Fabric and Power BI. This article describes the user actions that are affected by a mandatory labeling policy, and explains how to enable a mandatory labeling policy for Fabric and Power BI.

Note

The mandatory label policy setting for Fabric and Power BI is independent of the mandatory label policy setting for files and email.

Mandatory labeling in Fabric and Power BI isn't supported for service principals and APIs. Service principals and APIs aren't subject to mandatory label policies.

## What happens when a mandatory label policy is in effect?

**In Fabric and the Power BI service**:

- Users must apply a sensitivity label before they can save new items (if the item is a supported item type).
- Users must apply a sensitivity label before they can save changes to the settings or content of existing, unlabeled items (if the item is a supported item type).
- If users try to import data from an unlabeled *.pbix* file, a prompt requires them to select a label before the import can continue. The label they select is applied to the resulting semantic model and report in the service. **It's not applied to the *.pbix* file itself**.

**In Power BI Desktop**:

- Users must apply sensitivity labels to unlabeled *.pbix* files before they can save or publish to the service.

## Supported item types

Mandatory labeling in Fabric and Power BI is supported for all item types except:

- Scorecard
- Dataflow Gen 1
- Dataflow Gen 2
- Streaming semantic model
- Streaming dataflow

## Enabling a mandatory label policy for Fabric and Power BI

Users with [appropriate permissions](/en-us/purview/dlp-create-deploy-policy?tabs=purview#permissions) can enable a mandatory label policy for Fabric and Power BI by selecting the **Require users to apply a label to their Fabric and Power BI content** checkbox at the **Default settings for Fabric and Power BI content** stage of the policy configuration process in the [Microsoft Purview portal](https://purview.microsoft.com/informationprotection/labelpolicies). For more information, see [What label policies can do](/en-us/purview/sensitivity-labels#what-label-policies-can-do).

![Screenshot of mandatory label setting in the Microsoft Purview compliance portal.](media/mandatory-label-policy/require-users-set-label.png)

If you have an existing policy, and you want to enable mandatory labeling in Power BI, you can use the [Security & Compliance PowerShell setLabelPolicy API](/en-us/powershell/module/exchange/set-labelpolicy).

```powershell
Set-LabelPolicy -Identity "<policy name>" -AdvancedSettings @{powerbimandatory="true"}
```

Where:

- `<policy name>` is the name of the policy where you want to set labeling in Fabric and Power BI as mandatory.

**Requirements for using PowerShell**

- You need the Exchange Online PowerShell (EXO) module to run this command. For more information, see [About the Exchange Online PowerShell module](/en-us/powershell/exchange/exchange-online-powershell-v2#install-and-maintain-the-exchange-online-powershell-module).
- A connection to the Microsoft Purview portal is also required. For more information, see [Connect to Security & Compliance PowerShell using the EXO module](/en-us/powershell/exchange/connect-to-scc-powershell).

### Documentation

- [Admin Guide: Advanced settings for Microsoft Purview Information Protection client](/en-us/azure/information-protection/rms-client/clientv2-admin-guide-customizations)
- [Use PowerShell for sensitivity labels and their policies](/en-us/purview/create-sensitivity-labels#use-powershell-for-sensitivity-labels-and-their-policies)
- [Set-LabelPolicy documentation](/en-us/powershell/module/exchange/set-labelpolicy)

## Considerations and limitations

- Mandatory labeling in Fabric and Power BI covers most common scenarios, but there might be some less common flows that still allow a user to create or edit unlabeled content.
- The mandatory label policy setting for Fabric and Power BI is independent of the mandatory label policy setting for files and email.
- Mandatory labeling in Fabric and Power BI isn't supported for service principals and APIs. Service principals and APIs aren't subject to mandatory label policies.
- Mandatory labeling in Fabric and Power BI isn't supported for [external guest users (B2B users)](/en-us/fabric/enterprise/powerbi/service-admin-entra-b2b). B2B users aren't subject to mandatory label policies.

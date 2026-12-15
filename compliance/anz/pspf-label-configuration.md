---
source: https://learn.microsoft.com/compliance/anz/pspf-label-configuration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "prQZKm3tlA8+YjcB75u4uTyxiIo="
last_modified: Sat, 05 Dec 2026 08:22:57 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/pspf-label-configuration
sha256: dc0dcf784021426210dd35568825f324f33ed0f165c9f7a6ad96e6ca622b31d9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sensitivity label configuration for the Australian Government - PSPF

This article provides guidance for Australian Government organizations on the configuration of Microsoft Purview sensitivity labeling. Its purpose is to help organizations to strengthen their approaches to data security and to streamline the deployment of Microsoft Purview capabilities. Recommendations in this guide closely align with requirements outlined in the [Protective Security Policy Framework (PSPF)](https://protectivesecurity.gov.au) and [Information Security Manual (ISM)](https://www.cyber.gov.au/ism).

Sensitivity labels are created from the *Microsoft Purview portal*, under the **Information Protection** menu.

To create a sensitivity label, administrators need to provide a label name, a description for users and some other configuration items, which are discussed in this article.

## Label naming

**Label name** is a unique identifier for a sensitivity label. This field isn't visible to users but is visible to administrators when configuring labels.

Label names can't contain special characters, which means that administrators need to omit certain characters, such as the `:` in `OFFICIAL: Sensitive.` Some special characters like colons are permitted elsewhere such as in [sensitivity label content marking](pspf-label-configuration?sensitivity-label-content-marking). When marking items, it's the content marking which applies, so lack of colon characters in label names has no effect on PSPF compliance.

The **label display name** is visible to users when selecting a sensitivity label. It doesn't need to be unique and can contain some special characters. As with label name, display name can't contain the colon `:` character.

The configuration in this guide makes use of a tiered label taxonomy that includes label groups. A group is defined by a category label that contains a set of sublabels. In a PSPF aligned label configuration, there can be clashes in label naming. For example, OFFICIAL Sensitive as both a label group and a sublabel.

![Example naming clash between parent and sublabel.](../media/pspf-sublabels.png)

Label groups are only used for navigation and user experience. Sublabels are what is applied to actual items. There are certain situations where underlying label names can be visible to administrators. For simplicity, Microsoft recommends keeping the sublabel name in alignment with label display name, and naming the parent label differently. For example, apply a prefix to the parent label name, such as 'Group\_' for label group:

| Label name (not seen by end user) | Label type | Label purpose | label display name (seen by end user) |
| --- | --- | --- | --- |
| Group\_OFFICIAL Sensitive | Label group | Used in sensitivity menu to display a set of sublabels. Not applied to items. | OFFICIAL Sensitive |
| OFFICIAL Sensitive | Sublabel | Is applied to items and contains configuration. | OFFICIAL Sensitive |

Tip

Underlying label names are of little consequence. For new deployments, it's worthwhile paying attention to label naming. If sensitivity labeling is already deployed, there's little benefit in recreating labels to tidy up label naming.

## Label descriptions for users

**Label descriptions for users** field is displayed as 'tooltips' to users, to assist them in their label selection. For example:

![PSPF description in label tooltip.](../media/pspf-mip-tooltip-example.png)

Important

Make sure that label description wording is clearly understandable to help ensure correct application of labels to items. If descriptions are poorly worded, there's risk that users could apply incorrect labels to items, resulting in improper data security controls.

Label descriptions should include information on all elements included in a label, such as:

- Classifications
- Caveats
- Information Management Markers (IMMs)

For example, if marking an item as 'PROTECTED CABINET', be sure to include descriptions for both 'PROTECTED' and 'CABINET' markings. Both descriptions are required for a user to understand their full obligations to protect the enclosed information.

### Label descriptions examples

The following extract from [Protective Security Policy Framework (PSPF)](https://protectivesecurity.gov.au) provides basic label description suggestions based on potential damage of compromise. Wording can be tailored to each Government organization's requirements:

| Sensitivity label | Label description |
| --- | --- |
| `UNOFFICIAL` | *No business impact* No damage.  This information doesn't form part of official duty. |
| `OFFICIAL` | *Low business impact* No or insignificant damage.  This is most routine information. |
| `OFFICIAL Sensitive` (Group) | *Low to medium business impact* OFFICIAL information that due to its sensitive nature requires limited dissemination. Compromise of the information would result in limited damage to an individual, organization, or government. |
| `OFFICIAL Sensitive` &gt;`OFFICIAL Sensitive` | *Low to medium Business impact* Limited damage to an individual, organization, or government generally if compromised. |
| `OFFICIAL Sensitive` &gt; `Personal Privacy` | *Low to medium business impact* Limited damage to an individual, organization, or government generally if compromised. Personal Privacy indicates that the item also contains personal information collected for business purposes. |
| `OFFICIAL Sensitive` &gt; `Legal Privilege` | *Low to medium business impact* Limited damage to an individual, organization, or government generally if compromised. Legal Privilege indicates that the item also contains information is subject to legal professional privilege. Compromise of the confidentiality of the information is likely to cause at least limited damage to the national interest, organizations, or individuals. |
| `OFFICIAL Sensitive` &gt; `Legislative Secrecy` | *Low to medium business impact* Limited damage to an individual, organization, or government generally if compromised. Information is also subject to one or more legislative secrecy provisions. Compromise of the confidentiality of this information is likely to cause at least limited damage to the national interest, organizations, or individuals. |
| `PROTECTED` (Group) | *High business impact* Damage to the national interest, organizations, or individuals. |
| `PROTECTED` &gt; `PROTECTED` | *High business impact* Damage to the national interest, organizations, or individuals. |
| `PROTECTED` &gt; `Personal Privacy` | *High business impact* Damage to the national interest, organizations, or individuals. Personal Privacy indicates that the item also contains personal information collected for business purposes. |
| `PROTECTED` &gt; `Legal Privilege` | *High business impact* Damage to the national interest, organizations, or individuals. Legal Privilege indicates that the item also contains information is subject to legal professional privilege. Compromise of the confidentiality of the information is likely to cause at least limited damage to the national interest, organizations, or individuals. |
| `PROTECTED` &gt; `Legislative Secrecy` | *High business impact* Damage to the national interest, organizations, or individuals. Information is also subject to one or more legislative secrecy provisions. Compromise of the confidentiality of this information is likely to cause at least limited damage to the national interest, organizations, or individuals. |
| `PROTECTED CABINET` (Group) | *High business impact* Damage to the national interest, organizations, or individuals. The CABINET caveat identifies any information that has been prepared for informing the Cabinet, reveals decision or deliberations of Cabinet, is prepared by departments to brief their ministers on matters proposed for Cabinet or has been created for informing a proposal to be considered by the Cabinet. |
| `PROTECTED CABINET` &gt; `PROTECTED CABINET` | *High business impact* Damage to the national interest, organizations, or individuals. The CABINET caveat identifies any information that has been prepared for informing the Cabinet, reveals decision or deliberations of Cabinet, is prepared by departments to brief their ministers on matters proposed for Cabinet or has been created for informing a proposal to be considered by the Cabinet. |
| `PROTECTED CABINET` &gt; `Personal Privacy` | *High business impact* Damage to the national interest, organizations, or individuals. The CABINET caveat identifies any information that has been prepared for informing the Cabinet, reveals decision or deliberations of Cabinet, is prepared by departments to brief their ministers on matters proposed for Cabinet or has been created for informing a proposal to be considered by the Cabinet.  Personal Privacy indicates that the item also contains personal information collected for business purposes. |
| `PROTECTED CABINET` &gt; `Legal Privilege` | *High business impact* Damage to the national interest, organizations, or individuals. The CABINET caveat identifies any information that has been prepared for informing the Cabinet, reveals decision or deliberations of Cabinet, is prepared by departments to brief their ministers on matters proposed for Cabinet or has been created for informing a proposal to be considered by the Cabinet.  Legal Privilege indicates that the item also contains information is subject to legal professional privilege. Compromise of the confidentiality of the information is likely to cause at least limited damage to the national interest, organizations, or individuals. |
| `PROTECTED CABINET` &gt; `Legislative Secrecy` | *High business impact* Damage to the national interest, organizations, or individuals. The CABINET caveat identifies any information that has been prepared for informing the Cabinet, reveals decision or deliberations of Cabinet, is prepared by departments to brief their ministers on matters proposed for Cabinet or has been created for informing a proposal to be considered by the Cabinet.  Information is also subject to one or more legislative secrecy provisions. Compromise of the confidentiality of this information is likely to cause at least limited damage to the national interest, organizations, or individuals. |

## Sensitivity label color

Sensitivity label colors help to improve user awareness of item sensitivity and enhance the user interface of label aware clients. They provide a color coded shield icon that appears alongside sensitivity labels on labeled items.

![Color coded label icons.](../media/pspf-label-color.png)

Colors could traditionally be used in place of text-based markings for situations where such capabilities weren't available. PSPF 2026 recommends grey, yellow and blue for color-based markings. The following table provides a mapping of PSPF color recommendations to Microsoft Purview sensitivity label colors available via the Microsoft Purview admin interface. Note that CABINET is a caveat and not a classification, so it doesn't have a color recommendation. However, Microsoft recommends that the PROTECTED CABINET label be configured with a color to help users identify the sensitivity of items. Lavender is recommended as it is the closest available within the user interface that allows for distinction between PROTECTED and PROTECTED CABINET and most closely aligns with the blue of PROTECTED.

| Security classification | Traditional PSPF Color | Recommended Color |
| --- | --- | --- |
| `UNOFFICIAL` | None | Charcoal |
| `OFFICIAL` | Grey | Silver |
| `OFFICIAL: Sensitive` | Yellow | Marigold |
| `PROTECTED` | Blue | Light blue |
| `PROTECTED CABINET` | Blue | Lavender |

Note

Microsoft recommends use of both color and word based markings to improve user experience and [accessibility](/en-us/microsoft-365/community/accessibility-by-design).

## Label scope

Label scope options enable extension of sensitivity label configurations to cover additional services or scenarios. Scope options include:

- **Files & other data assets** allowing for this label to be applied to files (office documents & PDFs).
- **Emails** allowing for emails to be marked via Outlook or other label aware email clients.
- **Meetings** allowing for Teams meetings or outlook calendar items to be labeled.
- **Groups and sites** allowing for the label to be applied to SharePoint sites, Microsoft 365 groups, and Teams.

The *groups and sites* option requires enablement before available for selection. Configuration steps for groups and sites are outlined in [Assign sensitivity labels to Microsoft 365 groups in Microsoft Entra ID](/en-us/entra/identity/users/groups-assign-sensitivity-labels).

Note

The *groups and sites* label scope option is often not required for every sensitivity label. Some labels, such as those containing IMMs (for example, `OFFICIAL Sensitive` &gt; `Personal Privacy`), are more likely to apply to individual items, such as documents or emails. If so, enablement of the *groups and sites* option for the `OFFICIAL Sensitive` label only could be the most appropriate configuration, with the setting left off for IMMs and caveats.

## Label encryption

The label encryption scope options allow Azure Rights Management to apply encryption to items when they're labeled. Azure Rights Management encryption ensures that items can't be accessed by unauthorized users and allows us to control the permissions and access rights for those items.

For organizations and administrators that are new to Microsoft Purview, it's recommended that encryption is disabled while building and completing initial testing. This feature can affect usability and integration with other services and often requires a higher level of capability maturity for successful enablement. More information on encryption configuration is provided in [sensitivity label encryption](pspf-label-encryption).

## Sensitivity label content marking

This set of options allows for the application of text-based visual markings to documents and emails. The available options are header, footer, and watermark. These configuration options align with PSPF marking requirements.

| Requirement | Detail |
| --- | --- |
| PSPF 2026 - 09. Classifications & Caveats - Requirement 61 | Security classified information is clearly marked with the applicable security classification, and when relevant, security caveat, by using text-based markings, unless impractical for operational reasons. |

Note

PSPF Release 2026 states that text based markings are optional for UNOFFICIAL and OFFICIAL items. Microsoft recommends that content markings are configured for all sensitivity labels as they provide important clues to the sensitivity of the enclosed information. This is especially important for items that are sent to external recipients, who might not be using a Microsoft 365 Apps client.

PSPF section 9.3.1, Protections, and Handling Requirements for Physical information specifies that text based markings should be "Center top and center bottom of each page; capitals, bold text, large fonts, and distinctive color (red preferred)."

If desired, configurations of label visual markings can be further refined via PowerShell. For example, to change the font applied to items in font 'Franklin Gothic Medium,' size 14, along with red text, the following PowerShell script can be used.

```Powershell
Set-Label -Identity UNOFFICIAL -ApplyContentMarkingHeaderFontName "Franklin Gothic Medium"
```

This command provides the following visual marking, which very closely aligns with visual examples included in PSPF:

![Label visual marking with bold text.](../media/pspf-visual-marking-bold.png)

Content marking is important because sensitivity label indicators provided by the various Microsoft user interfaces are only visible within an organization's environment. When labeled items are sent to external organizations, such indicators won't be present, unless addressed via approaches covered in [automatic application of sensitivity labels](pspf-auto-labeling-overview).

When content marking is configured, security classifications are embedded into items and are visible regardless of the client being used to open or edit them. This allows for external recipients, who might not be using a Microsoft 365 Apps client, to still see its applied security classification. Markings are also visible on items that are exported to PDF or printed.

## Auto-labeling

There are two categories of auto-labeling configurations; client and service-based. The auto-labeling options configured as part of a sensitivity label's configuration are referred to as client-based auto-labeling. This can be used to provide label recommendations to users working in Outlook or Microsoft 365 Apps clients, that prompt the users to raise the sensitivity label based on the detection of sensitive content. For example, a user drafting an UNOFFICIAL email that contains either a sensitive keyword or patterns that align with PROTECTED information, could be prompted to raise the item’s sensitivity to PROTECTED.

![Example label recommendation.](../media/pspf-client-auto-labeling-example.png)

Client-based auto-labeling is of benefit to Australian government agencies as it:

- Helps to ensure label correctness.
- Will help to ensure that security classifications applied to legacy items are maintained when they are opened and edited in Microsoft 365 Apps clients.
- Allows for items to inherit the highest sensitivity of paragraph markings used within the item.
- Helps ensure that applied labels are maintained on any downstream items, such as reply emails or Copilot for Microsoft 365 generated content.
- Helps to educate users on correct label application.

Client-based auto-labeling is a capability that can be used in two overarching scenarios:

1. Provide recommendations when security classifications are detected.
2. Provide recommendations when sensitive content is detected.

Providing recommendations aligning with security classifications is a straightforward configuration as we can base these rules on a fixed set of protective markings. Recommendations based on sensitive content can be quite nuanced as it will depend on the organisations definition of sensitive information. Organizations should consider this varied complexity in their approach, start with a simple configuration based on protective markings, and then expand the configuration over time as they gain experience with the capability.

For further guidance on the configuration of client-based auto-labeling in alignment with Australian government requirements, see [client-based auto-labeling recommendations](pspf-client-based-auto).

## Sensitivity label configuration examples

The following table provides sample configuration, which aligns with PSPF requirements. Note in the following that all content markings should be configured with red size 12 font, center aligned:

| Label Name | Label display name | Scope | Label Color | Content marking |
| --- | --- | --- | --- | --- |
| UNOFFICIAL | UNOFFICIAL | Files & other data assets, Email, Groups & Sites, Meetings | None | Header: UNOFFICIAL Footer: UNOFFICIAL |
| OFFICIAL | OFFICIAL | Files & other data assets, Email, Groups & Sites, Meetings | Silver | Header: OFFICIAL Footer: OFFICIAL |
| Group OFFICIAL Sensitive | OFFICIAL Sensitive | N/A | Marigold | N/A |
| OFFICIAL Sensitive | OFFICIAL Sensitive | Files & other data assets, Email, Groups & Sites, Meetings | N/A | Header: OFFICIAL: Sensitive Footer: OFFICIAL: Sensitive |
| OS PP | Personal Privacy | Files & other data assets, Email | N/A | Header: OFFICIAL: Sensitive//Personal Privacy Footer: OFFICIAL: Sensitive//Personal Privacy |
| OS LP | Legal Privilege | Files & other data assets, Email | N/A | Header: OFFICIAL: Sensitive//Legal Privilege Footer: OFFICIAL: Sensitive//Legal Privilege |
| OS LS | Legislative Secrecy | Files & other data assets, Email | N/A | Header: OFFICIAL: Sensitive//Legislative Secrecy Footer: OFFICIAL: Sensitive//Legislative Secrecy |
| Group PROTECTED | PROTECTED | N/A | Light blue | N/A |
| PROTECTED | PROTECTED | Files & other data assets, Email, Groups & Sites, Meetings | N/A | Header: PROTECTED Footer: PROTECTED |
| P PP | Personal Privacy | Files & other data assets, Email | N/A | Header: PROTECTED//Personal Privacy Footer: PROTECTED//Personal Privacy |
| P LP | Legal Privilege | Files & other data assets, Email | N/A | Header: PROTECTED//Legal Privilege Footer: PROTECTED//Legal Privilege |
| P LS | Legislative Secrecy | Files & other data assets, Email | N/A | Header: PROTECTED//Legislative Secrecy Footer: PROTECTED//Legislative Secrecy |
| Group P C | PROTECTED CABINET | N/A | Lavender | N/A |
| P C | PROTECTED CABINET | Files & other data assets, Email, Groups & Sites | N/A | Header: PROTECTED//CABINET Footer: PROTECTED//CABINET |
| P C PP | Personal Privacy | Files & other data assets, Email, Groups & Sites | N/A | Header: PROTECTED//CABINET//Personal Privacy Footer: PROTECTED//CABINET//Personal Privacy |
| P C LP | Legal Privilege | Files & other data assets, Email, Groups & Sites | N/A | Header: PROTECTED//CABINET//Legal Privilege Footer: PROTECTED//CABINET//Legal Privilege |
| P C LS | Legislative Secrecy | Files & other data assets, Email, Groups & Sites | N/A | Header: PROTECTED//CABINET//Legislative Secrecy Footer: PROTECTED//CABINET//Legislative Secrecy |

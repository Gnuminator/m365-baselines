---
source: https://learn.microsoft.com/defender-cloud-apps/dcs-inspection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZXESnhrbJ4Ek9tndqTHPs9TNifo="
last_modified: Mon, 14 Dec 2026 09:05:03 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/dcs-inspection
sha256: eb0f05b4877ec520590c4248dda70aa560a4ffa7508b18ec0aacd889cd8f4c63
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Data Classification Services integration - Microsoft Defender for Cloud Apps

Important

Data Loss Prevention (DLP) file policies in Microsoft Defender for Cloud Apps are being retired:

- SharePoint and OneDrive workloads: January 6, 2027.
- Non-Microsoft workloads: April 30, 2027.

To maintain file-based data protection, [Migrate file policies to Microsoft Purview](migrate-file-policies-to-purview).

Microsoft Defender for Cloud Apps enables you to natively use the Microsoft Data Classification Service to classify the files in your cloud apps. Microsoft Data Classification Service provides a unified information protection experience across Microsoft 365, Microsoft Information Protection, and Microsoft Defender for Cloud Apps. The classification service allows you to extend your data classification efforts to the third-party cloud apps protected by Microsoft Defender for Cloud Apps, using the decisions you already made across an even greater number of apps.

Note

The Microsoft Data Classification Service integration is currently available in the US, Europe, Australia, India, Canada, Japan, and APAC.

Note

To enable the Data Classification Service option in File Policies, the "Microsoft 365" App Connector is required.

## Enable content inspection with Data Classification Services

You can set the **Inspection method** to use the **Microsoft Data Classification Service** with no additional configuration required. This option is useful when creating a data leak prevention policy for your files in Microsoft Defender for Cloud Apps.

1. In the [file policy](data-protection-policies) page, under **Inspection method**, select **Data Classification Service**. You can also set the **Inspection method** in the [session policy](session-policy-aad) page with **Control file download (with inspection)** selected.

    ![Data Classification Service inspection method setting in file policy.](media/dcs-enable.png)
2. Select whether the policy should apply when **any** or **all** of the criteria are met.
3. **Choose inspection type** by selecting the **Sensitive information types**.

    ![Screenshot of the file policy configuration page with sensitive information types selected as the Data Classification Service inspection type.](media/dcs-sensitive-information-type.png)
4. You can use the [default sensitive information types](/en-us/microsoft-365/compliance/sensitive-information-type-entity-definitions) to define what happens to files protected by Microsoft Defender for Cloud Apps. You can also reuse any of your [Microsoft 365 custom sensitive information types](/en-us/microsoft-365/compliance/create-a-custom-sensitive-information-type).

    Note

    You can configure your policy to use advanced classification types such as [Fingerprints](/en-us/microsoft-365/compliance/document-fingerprinting?view=o365-worldwide&amp;preserve-view=true), [Exact Data Match](/en-us/microsoft-365/compliance/sit-learn-about-exact-data-match-based-sits), and [trainable classifiers](/en-us/microsoft-365/compliance/classifier-get-started-with).
5. Optionally, you can unmask the last four characters of a match. By default, matches are masked and shown in their context, and include the 40 characters before and after the match. If you select this checkbox, the policy unmasks the last four characters of the match itself.
6. Leveraging file policies, you can also set alerts and governance actions for the policy. For more information, see [file policies](data-protection-policies) and [governance actions](governance-actions). Leveraging session policies, you can also monitor and control actions in real-time when a file matches a DCS type. For more information, see [session policy](session-policy-aad).

Setting these policies enables you to easily extend the strength of the Microsoft 365 DLP capabilities to all your other sanctioned cloud apps and protect the data stored in them with the full toolset provided to you by Microsoft Defender for Cloud Apps – such as the ability to [automatically apply Microsoft Information Protection sensitivity labels](azip-integration) and the ability to control sharing permissions.

## Examine evidence (preview)

Defender for Cloud Apps already includes the ability to explore policy file matches that contain sensitive information types (SITs). Now Defender for Cloud Apps also allows you to differentiate between multiple SITs in the same file match. This feature, known as short evidence, lets Defender for Cloud Apps better manage and protect your organization's sensitive data.

The short evidence feature is relevant for file policies that contain content inspection using the Data Classification Service (DCS) engine.

1. Configure a file policy and choose the relevant DCS classifiers. If you already use a file policy with DCS, the short evidence feature will work for all files evaluated by that policy.
2. On the **Policies** page, enter the relevant file policy and select the policy matches.
3. You can then analyze the different SITs with a clickable, color-coding distinguisher.

[![Configure short evidence.](media/short-evidence.png)](media/short-evidence.png#lightbox)

---
source: https://learn.microsoft.com/purview/dlp-o365-default-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "55U7X1b70TcYawVLnC96dM79JXw="
last_modified: Wed, 09 Dec 2026 03:27:10 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/dlp-o365-default-policy
sha256: e68bb6a6bbd24fc737289e28e63d26838abf6de3cfc6a1783015fe6404b49230
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Learn about the default Office 365 DLP policy

To help you protect sensitive data in Microsoft Office 365 apps, Microsoft created a default Microsoft Purview data loss prevention (DLP) policy called **Default Office 365 DLP policy**.

Tip

Get started with Microsoft Security Copilot to explore new ways to work smarter and faster using the power of AI. Learn more about [Microsoft Security Copilot in Microsoft Purview](copilot-in-purview-overview).

## Licensing

For information on licensing, see

- [Microsoft 365 Enterprise Plans](https://aka.ms/M365EnterprisePlans)
- [Microsoft 365 Service Descriptions](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-365-security-compliance-licensing-guidance)

## What does the default policy do?

This default policy looks for items with the sensitive information type [Credit card number](sit-defn-credit-card-number) It's configured like this.

- Admin units: **Full directory**
- Choose where to apply the policy:
    - **Exchange email** &gt; **All groups**
    - **SharePoint sites** &gt; **All sites**
    - **OneDrive accounts** &gt; **All users and groups**
- Conditions:
    - **Content is shared from Microsoft 365** &gt; **with people outside my organization** AND
    - **Content contains** &gt; **Credit card number**
- User Notifications:
    - **On**
    - **Notify these people** &gt; **The person who sent, shared, or modified the content** and **Owner of the SharePoint site or OneDrive account** and **Owner of the SharePoint or OneDrive content**.
    - **Attach matching email message to the notification (applies only to Exchange)**
    - With customized policy tip text.
- Policy mode: **Turn the policy on immediately**

Administrator can view the activities and edit the policies details by logging into the Microsoft Purview portal.

Admins can view this policy in the Microsoft Purview portal. Navigate to **Data Loss prevention** &gt; **Policies**.

## Edit or delete the default policy

To [edit the default policy for better performance or to delete it](dlp-create-deploy-policy), just use an account with **DLP Compliance Management** permissions. For more information, see, [Permissions](dlp-create-deploy-policy#permissions).

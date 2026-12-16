---
source: https://learn.microsoft.com/purview/endpoint-dlp-default-device-policy
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "GGbekGBBJ6YkhgUXBOhn7F+2/S4="
last_modified: Wed, 09 Dec 2026 06:49:54 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/endpoint-dlp-default-device-policy
sha256: aa89eba2a9b892441555cbb250144fe116367a714434d93124104edced17a4d9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Learn about the default DLP policy for devices

To help you protect sensitive data on endpoint devices, Microsoft provides a default Microsoft Purview data loss prevention (DLP) policy called **Default policy for devices**.

Tip

Get started with Microsoft Security Copilot to explore new ways to work smarter and faster using the power of AI. Learn more about [Microsoft Security Copilot in Microsoft Purview](copilot-in-purview-overview).

## Licensing

For information on licensing, see

- [Microsoft 365 Enterprise Plans](https://aka.ms/M365EnterprisePlans)
- [Microsoft 365 Service Descriptions](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-365-security-compliance-licensing-guidance)

## What does the default policy do?

This default policy looks for items with the sensitive information type [Credit card number](sit-defn-credit-card-number) It's configured like this.

- Admin units: **Full directory**
- Choose where to apply the policy: **Devices** &gt; **All users, groups, devices, device groups**
    - **SharePoint sites** &gt; **All sites**
    - **OneDrive accounts** &gt; **All users and groups**
- Conditions:
    - **Content contains** &gt; **Credit card number**
- Action:
    - **Audit or restrict activities on devices**
        - **Upload to a restricted cloud service domain or access from an unallowed browser** &gt; **Audit only**
        - **Copy to clipboard** &gt; **Audit only**
        - **Copy to a removable USB device** &gt; **Audit only**
        - **Copy to a network share** &gt; **Audit only**
        - **Print** &gt; **Audit only**
        - **Copy or move using unallowed Bluetooth app** &gt; **Audit only**
        - **Copy or move using RDP** &gt; **Audit only**
    - **App access restrictions** &gt; **Access by restricted apps** &gt; **Audit only**
- Policy mode: **Turn the policy on immediately**

Administrator can view the activities and edit the policies details by logging into the Microsoft Purview portal.

Admins can view this policy in the Microsoft Purview portal. Navigate to **Data Loss prevention** &gt; **Policies**.

## Edit or delete the default policy

To [edit the default policy for better performance or to delete it](dlp-create-deploy-policy), just use an account with **DLP Compliance Management** permissions. For more information, see, [Permissions](dlp-create-deploy-policy#permissions).

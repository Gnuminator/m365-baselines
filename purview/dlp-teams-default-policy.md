---
source: https://learn.microsoft.com/purview/dlp-teams-default-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+YZkwRV5SSzZAtAZJumjrrvdnSw="
last_modified: Wed, 09 Dec 2026 02:23:50 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/dlp-teams-default-policy
sha256: 5ac22835867ab75ccd220967387fd915ebdd0e0364b9ff4ae569bae5aa4da2d5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Learn about the default DLP policy in Microsoft Teams

[Microsoft Purview Data Loss Prevention](dlp-learn-about-dlp) capabilities have been extended to include Microsoft Teams chat and channel messages, including private channel messages. As a part of this release, we created a default DLP policy for Microsoft Teams for first-time customers to the [Microsoft Purview portal](https://purview.microsoft.com).

Tip

Get started with Microsoft Security Copilot to explore new ways to work smarter and faster using the power of AI. Learn more about [Microsoft Security Copilot in Microsoft Purview](copilot-in-purview-overview).

## Licensing

For information on licensing, see

- [Microsoft 365 Enterprise Plans](https://aka.ms/M365EnterprisePlans)
- [Microsoft 365 Service Descriptions](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-365-security-compliance-licensing-guidance)

## What does the default policy do?

The default DLP policy for Teams tracks all the credit card numbers shared internally and externally to the organization. This policy is on by default for all users of the tenant. It does not generate any policy tips for end users but does generate an Alert event and also triggers a low severity email to the admin (added in the policy). Administrator can view the activities and edit the policies details by logging into the Microsoft Purview portal.

Admins can view this policy in the Microsoft Purview portal. Navigate to **Data Loss prevention** &gt; **Policies**.

![default Teams DLP policy.](media/default-teams-dlp-policy.png)

## Edit or delete the default policy

To [edit the default policy for better performance or to delete it](dlp-create-deploy-policy), just use an account with **DLP Compliance Management** permissions. For more information, see, [Permissions](dlp-create-deploy-policy#permissions).

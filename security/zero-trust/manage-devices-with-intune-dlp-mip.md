---
source: https://learn.microsoft.com/security/zero-trust/manage-devices-with-intune-dlp-mip
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "1MvtxyEN4+oNnnD11Y3OUxm/0kM="
last_modified: Fri, 04 Dec 2026 08:56:20 GMT
learn_updated_at: 2026-04-08T22:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/manage-devices-with-intune-dlp-mip
sha256: 36fbda5e6b8d2adfea41abf209e7144a582e1f85b8cdf0df204eb5fe0218fff3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 7. Implement data loss prevention (DLP) with information protection capabilities

If your organization has already put the time into understanding your data, developing a data sensitivity schema, and applying the schema, you might be ready to extend elements of this schema to endpoints by using Microsoft Purview Data Loss Prevention (DLP) policies.

Endpoint data loss prevention (Endpoint DLP) currently applies to:

- Windows 10 and Windows 11
- macOS

DLP policies are created by your data security and privacy team. Each DLP policy defines what elements within a data set to look for, like sensitive information types or labels, and how to protect this data.

For example, a DLP policy can look for personal data like a passport number. The DLP policy includes a condition that triggers the policy to take action, such as when a passport number is shared with people outside your organization. The action the policy takes can be configured as well. Options range from simply reporting the action to admins, warning users, or even preventing the data from being shared.

The DLP policy also specifies the location to apply the policy to, such as Exchange email and SharePoint sites. One of the locations available to admins is devices. If devices are selected, you can specify which users and user groups to apply the policy to. You can also specify users and user groups to exclude from the policy.

If your data security and privacy team is ready to extend DLP policies to endpoints, you need to coordinate with them to enable devices for Endpoint DLP, test and tune DLP policies, train users, and monitor the results.

[![The three steps to implement Endpoint DLP steps for device admins.](media/devices/endpoint-dlp-steps.png)](media/devices/endpoint-dlp-steps.png#lightbox)

Use the following steps to work with your information protection team.

| Step | Description |
| --- | --- |
| 1 | [Learn about Endpoint DLP](/en-us/purview/endpoint-dlp-learn-about). |
| 2 | Enable devices for Endpoint DLP. If you onboarded devices to Microsoft Defender for Endpoint, your devices are already enabled for Endpoint DLP. If your devices aren't onboarded to Defender for Endpoint, see [Get started with Endpoint data loss prevention](/en-us/purview/endpoint-dlp-getting-started) for instructions. |
| 3 | Work with your data security and privacy team to define, test, and tune policies. This includes monitoring the results. See these resources:  - [Using Endpoint data loss prevention](/en-us/purview/endpoint-dlp-using) - [Get started with Activity Explorer](/en-us/purview/data-classification-activity-explorer) |

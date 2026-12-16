---
source: https://learn.microsoft.com/defender-for-identity/configure-scoped-access
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "AacqHHxRwMhmGt3zETmyBrkm2Ro="
last_modified: Sat, 05 Dec 2026 09:22:38 GMT
learn_updated_at: 2026-11-17T18:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/configure-scoped-access
sha256: 0e57163427c3e4e0b0c31aaa69f9e6c02b961213d95ee7d3610e65c3dd803b27
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure scoped access for identity security in Microsoft Defender - Microsoft Defender for Identity

## Overview

As your organization grows, you need to control who can access which resources. Identity security scoping in Microsoft Defender lets you focus monitoring on specific Active Directory domains or organizational units. Scoping reduces noise from data you don't need and helps you focus on critical assets. You can also limit visibility to specific entities so that access matches each person's role. To set up scoped access, [create a custom role using Microsoft Defender unified RBAC](/en-us/defender-xdr/create-custom-rbac-roles). When you configure the role, you choose which users or Entra ID groups can access specific Active Directory domains or organizational units.

## Prerequisites

Before you begin, make sure you meet the following requirements:

- A Microsoft Defender for Identity sensor is installed.
- The [Identity workload in Microsoft Defender unified RBAC](/en-us/defender-xdr/activate-defender-rbac#activate-from-the-permissions-and-roles-page) is turned on.
- You have the [Security Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference) role in Microsoft Entra ID.
- Authorization permissions are set up through [URBAC](/en-us/defender-xdr/manage-rbac) if you want to manage roles without the Security Administrator role.

### Configure scoping rules

To enable identity scoping, follow these steps:​

1. Navigate to **Permissions &gt; Microsoft Defender XDR &gt; Roles​**.

    ![Screenshot showing the roles page in the Microsoft Defender portal.](media/custom-roles/permissions-roles.png)
2. Select **+ Create custom role** and follow the instructions in [Create custom roles with Microsoft Defender unified RBAC.](/en-us/defender-xdr/create-custom-rbac-roles#create-a-custom-role)

    ![Screenshot showing the create custom roles button.](media/custom-roles/create-custom-role.png)
3. You can edit the role at any time. Select the role from the list of custom roles and choose **Edit**.

    ![Screenshot showing how to edit a custom role.](media/custom-roles/edit-custom-role.png)
4. Select Add assignments and add the Assignment name.

    1. Under **Assign users and groups**, enter the usernames or Microsoft Entra ID groups you want to assign to the role.
    2. Select Microsoft Defender for Identity as the data source.
    3. Under **Scope**, select the user groups (AD domains or OU's) that will be scoped to the assignment. For an optimal experience, use the filter or search box. ![Screenshot of the scoped assignment page with a user group selected for the assignment.](media/configure-scoped-access/add-scope.png)

    ![Screenshot of the custom scope creation page with options for defining a custom scope.](media/configure-scoped-access/custom-scope.png)
5. Select **Apply** and **Add**.

### Known limitations

The following table lists the current limitations and supported scenarios for scoped access in Microsoft Defender for Identity.

Note

- Custom roles apply only to new alerts and activities. Alerts and activities triggered before a custom role was created aren't retroactively tagged or filtered.
- The Exposure Management section in the Defender Portal is not visible to users with an MDI scope assignment.
- Microsoft Entra ID IP alerts aren't included within scoped MDI detections.

| Defender for Identity experience | Scoping by OU's | Scoping by AD domain |
| --- | --- | --- |
| MDI alerts and incidents | Available | Available |
| Hunting tables: AlertEvidence+Info, IdentityInfo, AccountInfo, IdentityDirectoryEvents, IdentityLogonEvents, IdentityQueryEvents | Available | Available |
| User page and user global search | Available | Available |
| MDI alerts based on XDR detection platform (detection source is XDR and service source is MDI) | Available | Available |
| Health issues | Unavailable | Available |
| Identities inventory and service accounts discovery page | Available | Available |
| Identities settings: manual tagging | Available | Available |
| Identities settings: On-premises &gt; Sensor management \* | Unavailable | Available |
| Identities settings: Health issues notifications \* | Unavailable | Available |
| Defender XDR Incident email notifications | Available | Unavailable |
| Domain page | Available | Available |
| Dashboard and Coverage & Maturity | Unavailable | Unavailable |
| Identity reports | Unavailable | Unavailable |
| ISPMs and exposure management | Unavailable | Unavailable |
| Identity Explorer | Unavailable | Unavailable |
| Password protection - 3 out of 4 tabs hidden (Password hygiene, Leaked credentials, and Exposed passwords) | Unavailable | Unavailable |
| Download scheduled reports and Graph API | Unavailable | Unavailable |
| Device and group global search and entity page | Available | Available |
| Alert tuning | Available | Available |
| Critical asset management | Unavailable | Unavailable |

Note

\* For AD domain-scoped users, the following behavior applies under **Settings &gt; Identities**:

- **On-premises &gt; Sensor management**: You see only sensors and servers in your assigned domains. Your device group permissions also affect whether you can onboard a device to Defender for Identity. See [Manage sensors](sensor-settings).
- **Health issues notifications**: You see entries that include at least one assigned domain, and entries with no domain scope. Entries for other domains only are hidden. In visible entries, domain names outside your scope appear as **Not in scope**. See [Configure email notifications](notifications#configure-email-notifications).

### Related articles

- [Microsoft Defender for Identity role groups](role-groups)
- [Microsoft Defender unified role-based access control (RBAC)](/en-us/defender-xdr/manage-rbac)
- [Create custom roles with Microsoft Defender unified RBAC](/en-us/defender-xdr/create-custom-rbac-roles)
- [Import roles to Microsoft Defender unified role-based access control (RBAC)](/en-us/defender-xdr/import-rbac-roles)
- [Activate Microsoft Defender unified role-based access control (RBAC)](/en-us/defender-xdr/activate-defender-rbac)

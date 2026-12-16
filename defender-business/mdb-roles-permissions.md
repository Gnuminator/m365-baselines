---
source: https://learn.microsoft.com/defender-business/mdb-roles-permissions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "6RyLWLydMNE7WgQli7ZauonKFjY="
last_modified: Sat, 05 Dec 2026 08:59:57 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-business/mdb-roles-permissions
sha256: d6ad468e1a6ddc4aad34a12df77d2f3afac15344e73ad95f7b0b07cb7a3eb1f9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Assign Security Roles and Permissions in Microsoft Defender for Business - Microsoft Defender for Business

This article describes how to assign security roles and permissions in Defender for Business.

![Visual depicting step 3 - assign security roles and permissions in Defender for Business.](media/mdb-setup-step3.png)

Your organization's security team needs certain permissions to perform tasks, such as:

- Configuring Defender for Business
- Onboarding or removing devices
- Viewing reports about devices and threat detections
- Viewing incidents and alerts
- Taking response actions on detected threats

You grant permissions through certain roles in the [Microsoft Entra ID](/en-us/entra/identity/role-based-access-control/manage-roles-portal). You can assign these roles in the Microsoft 365 admin center or in the Microsoft Entra admin center.

## Roles in Defender for Business

The following table describes the main roles that are assigned in Defender for Business.

| Permission level | Description |
| --- | --- |
| **Security Administrator** | Security Administrators can perform the following tasks: <br>- View and manage security policies<br>- View, respond to, and manage alerts<br>- Take response actions on devices with detected threats<br>- View security information and reports<br><br> In general, security admins use the [Microsoft Defender portal](https://security.microsoft.com) to perform security tasks. |
| **Security Reader** | Security Readers can perform the following tasks: <br>- View a list of onboarded devices<br>- View security policies<br>- View alerts and detected threats<br>- View security information and reports<br><br> Security readers can't add or edit security policies, nor can they onboard devices. |

For more information about roles, see the following articles:

- [About admin roles](/en-us/microsoft-365/admin/add-users/about-admin-roles)
- [Security guidelines for assigning roles](/en-us/microsoft-365/admin/add-users/about-admin-roles#security-guidelines-for-assigning-roles)

## View and edit role assignments

Important

Microsoft recommends that you grant people access to only what they need to perform their tasks. This concept is called *least privilege* for permissions. To learn more, see [Best practices for least-privileged access for applications](/en-us/entra/identity-platform/secure-least-privileged-access).

You can use the Microsoft 365 admin center or the Microsoft Entra admin center to view and edit role assignments.

# [Microsoft 365 admin center](#tab/M365Admin)
Use the following steps to open a user account in the Microsoft 365 admin center and manage role assignments:

1. Go to the [Microsoft 365 admin center](https://admin.microsoft.com) and sign in.
2. In the navigation pane, go to **Users** &gt; **Active users**.
3. Select a user account to open their flyout pane.
4. On the **Account** tab, under **Roles**, select **Manage roles**.
5. To add or remove a role, use one of the following procedures:

    | Task | Procedure |
    | --- | --- |
    | Add a role to a user account | 1. Select **Admin center access**, scroll down, and then expand **Show all by category**.<br>    2. Select one of the following roles:<br>        - Security Administrator (listed under **Security & Compliance**)<br>        - Security Reader (listed under **Read-only**)<br>    3. Select **Save changes**. |
    | Remove a role from a user account | 1. Either select **User (no admin center access)** to remove *all* admin roles, or clear the checkbox next to one or more of the assigned roles.<br>    2. Select **Save changes**. |

# [Microsoft Entra admin center](#tab/Entra)
Use the following steps in the Entra admin center to open a user account and manage assigned roles:

1. Go to the [Microsoft Entra admin center](https://entra.microsoft.com/) and sign in.
2. In the navigation pane, go to **Users** &gt; **All users**.
3. Open a user profile by selecting the user account.
4. To add or remove a role, use one of the following procedures:

    | Task | Procedure |
    | --- | --- |
    | Add a role to a user account | 1. Under **Manage**, select **Assigned roles**, and then choose **+ Add assignments**.2. Search for one of the following roles, select it, and then choose **Add** to assign that role to the user account. - Security Administrator - Security Reader |
    | Remove a role from a user account | 1. Under **Manage**, select **Assigned roles**.2. Select one or more administrative roles, and then select **X Remove assignments**. |

---

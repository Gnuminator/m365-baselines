---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-manage-remote-networks
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4fDRnkPZsQJxkv9VDhzJd8Kp624="
last_modified: Sat, 05 Dec 2026 09:50:44 GMT
learn_updated_at: 2026-03-25T22:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-manage-remote-networks
sha256: e3d8505c61946e1497db5428dfdfc9e4f86707749db0c9f683751101a6972c04
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to Update and Delete Remote Networks for Global Secure Access - Global Secure Access

## Overview

Remote networks connect your users in remote locations to Global Secure Access. Adding, updating, and removing remote networks from your environment are likely common tasks for many organizations.

This article explains how to manage your existing remote networks for Global Secure Access.

## Prerequisites

- A **Global Secure Access Administrator** role in Microsoft Entra ID.
- The product requires licensing. For details, see the licensing section of [What is Global Secure Access](overview-what-is-global-secure-access). If needed, you can [purchase licenses or get trial licenses](https://aka.ms/azureadlicense).

### Known limitations

For detailed information about known issues and limitations, see [Known limitations for Global Secure Access](reference-current-known-limitations).

## Update remote networks

You can update remote networks in the Microsoft Entra admin center or using the Microsoft Graph API.

# [Microsoft Entra admin center](#tab/microsoft-entra-admin-center)
To update the details of your remote networks:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a [Global Secure Access Administrator](/en-us/azure/active-directory/roles/permissions-reference#global-secure-access-administrator).
2. Browse to **Global Secure Access** &gt; **Connect** &gt; **Remote networks**.
3. Select the remote network you need to update.

There are three sections with details you can edit. **Basics**, **Links**, and **Traffic profiles**.

#### Update basic settings

The basics page provides a way to delete a selected remote network. You change the name of a remote network after you create it. Select the pencil icon to edit the name of the remote network.

![Screenshot that shows the basics tab with the pencil icon highlighted.](media/how-to-manage-remote-networks/remote-network-basics.png)

#### Update device links

Add a new device link or delete an existing device link from this page. You can't edit the details of a device link after it was created. Select the trash can icon to delete a remote network device link.

![Screenshot that shows the delete option in the device links page.](media/how-to-manage-remote-networks/delete-device-link.png)

#### Update traffic profiles

From this page, you can enable or disable the available traffic forwarding profiles. The Microsoft traffic and Internet Access profiles can be assigned to remote networks. The Private Access profile requires the Global Secure Access client. For more information, see [Assign a traffic profile to a remote network](how-to-assign-traffic-profile-to-remote-network).

![Screenshot of the Create a remote network page, open to the Traffic profiles tab, with Microsoft traffic profile selected.](media/how-to-manage-remote-networks/microsoft-traffic-profile-selected.png)

You can also assign a remote network to the Microsoft traffic forwarding profile from **Traffic forwarding** area of Global Secure Access. Browse to **Connect** &gt; **Traffic forwarding** and select **Add/edit assignments** for the traffic profile. For more information, see [Global Secure Access traffic forwarding](concept-traffic-forwarding).

# [Microsoft Graph API](#tab/microsoft-graph-api)
To edit the details of a remote network:

1. Sign in to [Graph Explorer](https://aka.ms/ge).
2. Select **PATCH** as the HTTP method from the dropdown.
3. Select the API version to **BETA**.
4. Enter the query.

```http
    PATCH https://graph.microsoft.com/beta/networkaccess/connectivity/branches/8d2b05c5-1e2e-4f1d-ba5a-1a678382ef16
    {
        "@odata.context": "#$delta",
        "name": "ContosoRemoteNetwork2"
    }
```

1. Select **Run query** to update the remote network.

---

## Delete a remote network

You can delete remote networks in the Microsoft Entra admin center or using the Microsoft Graph API.

# [Microsoft Entra admin center](#tab/microsoft-entra-admin-center)
1. Sign in to the Microsoft Entra admin center at https://entra.microsoft.com.
2. Browse to **Global Secure Access** &gt; **Connect** &gt; **Remote networks**.
3. Select the remote network you need to delete.
4. Select **Delete**.
5. Select **Delete** from the confirmation message.

![Screenshot that shows delete remote network.](media/how-to-manage-remote-networks/delete-remote-network.png)

# [Microsoft Graph API](#tab/microsoft-graph-api)
1. Sign in to [Graph Explorer](https://aka.ms/ge).
2. Select **PATCH** as the HTTP method from the dropdown.
3. Select the API version to **beta**.
4. Enter the query.

```http
   DELETE https://graph.microsoft.com/beta/networkaccess/connectivity/branches/97e2a6ea-c6c4-4bbe-83ca-add9b18b1c6b
```

1. Select **Run query** to delete the remote network.

---

---
source: https://learn.microsoft.com/fabric/admin/fabric-identities-manage
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "vJbakf3qyCVbt17/r8gJFP8KYpk="
last_modified: Fri, 04 Dec 2026 04:08:28 GMT
learn_updated_at: 2026-11-30T23:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/fabric/admin/fabric-identities-manage
sha256: 3b9426a4fca593bcd769d684c11e679ca4a65163110ca520c9ddad3aa566ec4a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Fabric identities - Microsoft Fabric

As a Fabric administrator, you can manage your organization's Fabric identities from **Fabric identities** in the [Govern section of the OneLake catalog](../governance/onelake-catalog-govern).

In the **OneLake catalog**, select **Govern** &gt; **Configurations** &gt; **Fabric identities**. The **Fabric identities** page lists all the Fabric identities in your tenant.

The following table describes the columns in the list of identities.

| Column | Description |
| --- | --- |
| **Name** | The name of the identity. |
| **Service principal ID** | The object ID of the Enterprise application that's associated with the identity in Microsoft Entra. |
| **State** | The state of the identity. See [workspace identity state values](../security/workspace-identity#identity-details). |
| **Workspace** | The workspace ID. |

## View identity details

1. Select the identity that you want to view.
2. Select **Details** on the command bar. The **Details** side pane opens and displays the identity's details.

| Field | Description |
| --- | --- |
| **Workspace name** | The name of the workspace the identity is associated with. |
| **State** | The state of the identity. |
| **State changed date** | The date of the last change of state of the identity. |
| **Service principal ID** | The object ID of the Enterprise application that is associated with the identity in Microsoft Entra. |
| **Application ID** | The application ID of the Enterprise application that is associated with the identity in Microsoft Entra. |
| **Tenant ID** | The ID of the tenant the identity is defined in. |
| **Role** | The workspace role the identity has been assigned. |

## Delete an identity

Caution

Deleting a workspace identity breaks any Fabric item relying on that identity for trusted workspace access or authentication. Deleted identities can't be restored.

To delete an identity:

1. Select the identity you want to delete.
2. Select **Delete** on the command bar.

## Refresh the identities list

Select **Refresh** on the command bar to refresh the list of identities.

## Export the identities list as a .csv file

Select **Export** on the command bar to download the list of identities as a *.csv* file.

---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "C9d/5Tq+CxfbgijFvYKTh7W8hG4="
last_modified: Fri, 04 Dec 2026 04:05:02 GMT
learn_updated_at: 2026-11-13T21:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/manage-access-permissions
sha256: cb5d9e80062cb27cfb282d04c5487a98112994aa20717ed830a8b8825b661de3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage access permissions for connectors - Microsoft 365 Copilot connectors

Microsoft 365 Copilot connectors index content from external data sources into Microsoft 365 Copilot and Microsoft Copilot. To ensure secure and compliant access, the access permissions configured during connector setup must reflect your organization's intended visibility model. Incorrect access permission settings, such as granting access to **Everyone**, can lead to oversharing of sensitive content.

You can review and validate access permissions for each Microsoft 365 Copilot connector from the connection details pane in the Microsoft 365 admin center. This article describes how to verify whether the configured permissions align with your intended settings, and how to update them.

## View and update access permissions

To manage access permissions for a configured connector:

1. In the [Microsoft 365 Admin Center](https://admin.microsoft.com), go to **Copilot** &gt; **Connectors** &gt; **Your Connections**.
2. Select the connector you want to review to open the details pane.
3. Under **Permissions**, you can view the permissions set for the connector. One of the following permissions is applied:

    - **Only people with access to this data source**: The connector respects source system access control lists (ACLs).
    - **Visible to everyone**: The connector grants access to all users in the organization.

If the access permissions configured for the connector don't match your intended visibility model:

1. In the connector pane, choose **Delete** to delete the existing connection.
2. Recreate the connection using the **Custom setup** flow and explicitly configure access permissions.

Note

Updating access permissions after you create the connection isn't currently supported.

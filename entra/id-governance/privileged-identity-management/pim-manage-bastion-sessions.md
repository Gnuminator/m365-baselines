---
source: https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-manage-bastion-sessions
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "+t+PkO557El9krUd5A1VMiUXInw="
last_modified: Sat, 05 Dec 2026 09:51:22 GMT
learn_updated_at: 2026-11-17T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-manage-bastion-sessions
sha256: 9ad6667cfa76469ec00136fb5a6e49b189c93956ff4b42ef13e795420e0d1d30
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Monitor and disconnect Azure Bastion sessions in PIM - Microsoft Entra ID Governance

Use Microsoft Entra Privileged Identity Management (PIM) to find active Azure Bastion sessions in an Azure subscription or resource group and disconnect a selected session.

Session Management in PIM is in preview and supports RDP and SSH sessions.

## Prerequisites

- Microsoft Entra ID Governance licensing is required for Session Management. See [Microsoft Entra ID Governance licensing fundamentals](../licensing-fundamentals).
- A deployed Azure Bastion host and an active session in the scope you want to manage. For deployment, see [Deploy Azure Bastion](/en-us/azure/bastion/quickstart-host-portal).
- The **Network Contributor** role on the resource group containing the Azure Bastion host, for viewing and disconnecting sessions.

## Find and disconnect a session

Find the session before you disconnect it so that you act on the intended user and Azure Virtual Machine.

1. Sign in to the [Azure portal](https://portal.azure.com).
2. Open **Privileged Identity Management**, select **Azure resources**, and select the Azure subscription or resource group you want to manage.
3. Under **Activity**, select **Session Management (Preview)**.
4. Search for the user, Azure Virtual Machine, Bastion host, protocol, or IP address.

    [![Screenshot of Session Management with an active SSH session selected and the Disconnect action available.](media/pim-manage-bastion-sessions/session-management-active-session.png)](media/pim-manage-bastion-sessions/session-management-active-session.png#lightbox)
5. Select the session, and then select **Disconnect**.

    In the confirmation dialog, select **Disconnect** to confirm, or **Cancel** to keep the session connected.

    After a successful disconnection, the session automatically disappears from the list.
6. Optional: Select **Refresh** to reload the session list. Use **Load more** to scan additional hosts.

Selecting **Disconnect** ends the selected Azure Bastion connection without deactivating the user’s role assignments. The user can reconnect if they still meet the connection requirements. For more information, see [Azure Bastion session monitoring and management](/en-us/azure/bastion/session-monitoring).

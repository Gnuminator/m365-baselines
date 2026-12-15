---
source: https://learn.microsoft.com/windows-365/enterprise/create-azure-network-connection
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "Z6WkffV4l46JmzvkSBN28T1YrTQ="
last_modified: Fri, 04 Dec 2026 03:04:27 GMT
learn_updated_at: 2026-06-03T21:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/create-azure-network-connection
sha256: 98195bd0ec89f3b02858900f4a8c17edf40681db50c6c140876f1ab88e52cd31
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create Azure network connections for Windows 365

[Azure network connections](azure-network-connections) (ANC) let you provision Cloud PCs that are attached to a virtual network that you manage.

You can have up to 50 ANCs per tenant.

As part of the connection process, the Windows 365 service is granted the following permissions:

- Reader permission on the Azure subscription.
- Windows 365 Network Interface Contributor role on the specified resource group.
- Windows 365 Network User role on the virtual network.

## Requirements

To create an ANC, you must meet these requirements:

- Have the [Intune Administrator](/en-us/azure/active-directory/roles/permissions-reference#intune-administrator) or [Windows 365 Administrator](/en-us/azure/active-directory/roles/permissions-reference) role.
- Have an Active Directory user account with sufficient permissions to join the AD domain into this Organizational Unit (hybrid Microsoft Entra join ANCs only).
- To create the first ANC, you must have the Subscription Owner or User Administrator role in the subscription where the Azure Virtual Network resides; for any subsequent ANCs, only the Subscription Reader role is required.
- For Disaster Recovery (DR) purposes, make sure that there are at least 50% of the IP addresses available in your subnet. If reprovisioning for DR is required, sufficient new IP addresses are required for each Cloud PC provisioned on the subnet.
- Don't rely on a Cloud PC keeping the same private IP. Addresses are assigned dynamically from the configured subnet by a service-managed vNIC and can change on reprovision, resize, region or single sign-on changes, or service maintenance, so avoid firewall or access rules bound to per-device private IPs.
- For Windows 365 Government - Government Community Cloud (GCC) only and not GCC-High - make sure to complete the script options listed in [Set up tenants for Windows 365 Government](set-up-tenants-windows-365-gcc).
- Make sure that your PowerShell execution policy is configured to allow RemoteSigned scripts. If you use Group Policy to set execution policy, make sure that the Group Policy Object (GPO) targeted at the Organizational Unit (OU) defined in the ANC is configured to allow RemoteSigned scripts. For more information, see [Set-ExecutionPolicy](/en-us/powershell/module/microsoft.powershell.security/set-executionpolicy).

When planning your ANC vNets with ExpressRoute as the on-premises connectivity model, refer to [Azure’s documentation on virtual machines limits](/en-us/azure/expressroute/expressroute-about-virtual-network-gateways#performance-results). For the ExpressRoute Gateway SKU, make sure that you have the correct sized Gateway for the number of Cloud PCs planned within the vNet. Exceeding this limit could cause instability in your connectivity.

## Create an ANC

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Provision Cloud PCs** &gt; **Azure network connection** &gt; **Create**.
2. Depending on the type of ANC you want to create, choose **Microsoft Entra Join** or **Hybrid Microsoft Entra Join**.
3. On the **Network details** page, enter a **Name** for the new connection. The connection name must be unique within the customer tenant.

    ![Screenshot of Name field](media/create-azure-network-connection/connection-name.png)
4. Select a **Subscription** and **Resource group** for the new connection. Create a new resource group to contain your Cloud PC resources. Optionally, you can instead select an existing resource group in the list (which grant Windows 365 permissions to the existing resource group). If you don’t have a [healthy ANC](health-checks), you can't proceed.
5. Select a **Virtual network** and **Subnet**. When selecting a vNET:

    - To maintain a stable and performant connection, make sure the vNET is in the region closest to the Windows 365 users.
    - To accommodate all required Cloud PCs, make sure there are enough IP addresses in the vNET subnet. Also, consider future growth and [resizing](resize-cloud-pc) needs.
    - Make sure the vNET has line of sight to a domain controller. This line of sight is required for initial provisioning and successful sign in for hybrid joined Cloud PCs.
    - Make sure all [required endpoints](requirements-network) are allowed through the vNET and aren't blocked by any firewall, proxy, or Software Gateways.
6. Select **Next**.
7. For hybrid Microsoft Entra join ANCs, on the **AD domain** page, provide the following information:

    - **AD domain name**: The DNS name of the Active Directory domain that you want to use for connecting and provisioning Cloud PCs. For example, corp.contoso.com.

        Note

        If your on-premises Active Directory environment has more than one domain or parent-child domains, be sure to enter the specific domain in which the Cloud PCs need to be domain joined.
    - **Organizational unit**: (Optional.) An organizational unit (OU) is a container within an Active Directory domain, which can hold users, groups, and computers. Make sure that this OU is enabled to sync with Microsoft Entra Connect. Provisioning fails if this OU isn't syncing.
    - **AD domain username**: The username, in user principal name (UPN) format, that you want to use for connecting the Cloud PCs to your Active Directory domain. For example, svcDomainJoin@corp.contoso.com. This service account must have permission to join computers to the domain and, if set, the target OU.
    - **AD domain password**: The password for the user.
    - **Confirm AD domain password**: The password for the user.

    Cloud PCs that use the defined ANC are joined to the domain and OU specified. Make sure that the domain selected is the desired domain for the computers to join
8. Select **Next**.
9. On the **Review + Create** page, select **Create**.

When an ANC is in use, it can't be deleted and certain configuration settings can't be edited. For more information, see [Edit Azure network connection](edit-azure-network-connection) and [Delete Azure network connection](delete-azure-network-connection).

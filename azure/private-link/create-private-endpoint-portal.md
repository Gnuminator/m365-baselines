---
source: https://learn.microsoft.com/azure/private-link/create-private-endpoint-portal
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "l7u4iL/NffyT2u18G+oflXHa5nI="
last_modified: Fri, 04 Dec 2026 03:32:23 GMT
learn_updated_at: 2026-04-02T06:24:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/private-link/create-private-endpoint-portal
sha256: d64356c86a14c783766325e061693ef6568a020ee155aaf458781a692014e10d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Quickstart: Create a private endpoint - Azure portal - Azure Private Link

Get started with Azure Private Link by creating and using a private endpoint to connect securely to an Azure web app.

In this quickstart, create a private endpoint for an Azure App Services web app and then create and deploy a virtual machine (VM) to test the private connection.

You can create private endpoints for various Azure services, such as Azure SQL and Azure Storage.

[![Diagram of resources created in private endpoint quickstart.](media/create-private-endpoint-portal/private-endpoint-qs-resources.png)](media/create-private-endpoint-portal/private-endpoint-qs-resources.png#lightbox)

## Prerequisites

- An Azure account with an active subscription. If you don't already have an Azure account, [create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- An Azure App Services web app with a Basic, Standard, PremiumV2, PremiumV3, IsolatedV2, Functions Premium (sometimes referred to as the Elastic Premium plan) app service plan, deployed in your Azure subscription.

    - For more information and an example, see [Quickstart: Create an ASP.NET Core web app in Azure](../app-service/quickstart-dotnetcore).
    - The example webapp in this article is named **webapp-1**. Replace the example with your webapp name.

## Sign in to Azure

Sign in to the [Azure portal](https://portal.azure.com).

## Create a resource group

1. In the portal, search for and select **Resource groups**.
2. Select **+ Create**.
3. In the **Basics** tab of **Create a resource group**, enter, or select the following information:

    | Setting | Value |
    | --- | --- |
    | Subscription | Select your subscription. |
    | Resource group | Enter **test-rg**. |
    | Region | Select **East US 2**. |
4. Select **Review + create**.
5. Select **Create**.

## Create a virtual network

The following procedure creates a virtual network with a resource subnet.

1. In the portal, search for and select **Virtual networks**.
2. On the **Virtual networks** page, select **+ Create**.
3. On the **Basics** tab of **Create virtual network**, enter, or select the following information:

    | Setting | Value |
    | --- | --- |
    | **Project details** |  |
    | Subscription | Select your subscription. |
    | Resource group | Select **test-rg**. |
    | **Instance details** |  |
    | Name | Enter **vnet-1**. |
    | Region | Select **East US 2**. |
4. Select **Next** to proceed to the **Security** tab.
5. Select **Next** to proceed to the **IP Addresses** tab.
6. In the address space box in **Subnets**, select the **default** subnet.
7. In **Edit subnet**, enter or select the following information:

    | Setting | Value |
    | --- | --- |
    | **Subnet details** |  |
    | Subnet template | Leave the default **Default**. |
    | Name | Enter **subnet-1**. |
    | Starting address | Leave the default of **10.0.0.0**. |
    | Subnet size | Leave the default of **/24 (256 addresses)**. |
8. Select **Save**.
9. Select **Review + create** at the bottom of the screen, and when validation passes, select **Create**.

## Deploy Azure Bastion

Azure Bastion uses your browser to connect to VMs in your virtual network over Secure Shell (SSH) or Remote Desktop Protocol (RDP) by using their private IP addresses. The VMs don't need public IP addresses, client software, or special configuration. For more information about Azure Bastion, see [Azure Bastion](/en-us/azure/bastion/bastion-overview).

Note

Hourly pricing starts from the moment that Bastion is deployed, regardless of outbound data usage. For more information, see [Pricing](https://azure.microsoft.com/pricing/details/azure-bastion/) and [SKUs](/en-us/azure/bastion/configuration-settings#skus). If you're deploying Bastion as part of a tutorial or test, we recommend that you delete this resource after you finish using it.

1. In the search box at the top of the portal, enter **Bastion**. Select **Bastions** in the search results.
2. Select **+ Create**.
3. In the **Basics** tab of **Create a Bastion**, enter, or select the following information:

    | Setting | Value |
    | --- | --- |
    | **Project details** |  |
    | Subscription | Select your subscription. |
    | Resource group | Select **test-rg**. |
    | **Instance details** |  |
    | Name | Enter **bastion**. |
    | Region | Select **East US 2**. |
    | Tier | Select **Developer**. |
    | **Configure virtual networks** |  |
    | Virtual network | Select **vnet-1**. |
4. Select **Review + create**.
5. Select **Create**.

## Create a private endpoint

Next, you create a private endpoint for the web app that you created in the **Prerequisites** section.

Important

You must have a previously deployed Azure App Services web app to proceed with the steps in this article. For more information, see Prerequisites .

1. In the search box at the top of the portal, enter **Private endpoint**. Select **Private endpoints**.
2. Select **+ Create** in **Private endpoints**.
3. In the **Basics** tab of **Create a private endpoint**, enter or select the following information.

    | Setting | Value |
    | --- | --- |
    | **Project details** |  |
    | Subscription | Select your subscription. |
    | Resource group | Select **test-rg** |
    | **Instance details** |  |
    | Name | Enter **private-endpoint**. |
    | Network Interface Name | Leave the default of **private-endpoint-nic**. |
    | Region | Select **East US 2**. |
4. Select **Next: Resource**.
5. In the **Resource** pane, enter or select the following information.

    | Setting | Value |
    | --- | --- |
    | Connection method | Leave the default of **Connect to an Azure resource in my directory.** |
    | Subscription | Select your subscription. |
    | Resource type | Select **Microsoft.Web/sites**. |
    | Resource | Select **webapp-1**. |
    | Target subresource | Select **sites**. |
6. Select **Next: Virtual Network**.
7. In **Virtual Network**, enter or select the following information.

    | Setting | Value |
    | --- | --- |
    | **Networking** |  |
    | Virtual network | Select **vnet-1 (test-rg)**. |
    | Subnet | Select **subnet-1**. |
    | Network policy for private endpoints | Select **edit** to apply Network policy for private endpoints.  In **Edit subnet network policy**, select the checkbox next to **Network security groups** and **Route Tables** in the **Network policies setting for all private endpoints in this subnet** pull-down.  Select **Save**. For more information, see [Manage network policies for private endpoints](disable-private-endpoint-network-policy) |

# [Dynamic IP](#tab/dynamic-ip)
| Setting | Value |
    | --- | --- |
    | **Private IP configuration** | Select **Dynamically allocate IP address**. |

# [Static IP](#tab/static-ip)
| Setting | Value |
    | --- | --- |
    | **Private IP configuration** | Select **Statically allocate IP address**. |
    | Name | Enter **ipconfig-1**. |
    | Private IP | Enter **10.0.0.10**. |

---
8. Select **Next: DNS**.
9. Leave the defaults in **DNS**. Select **Next: Tags**, then **Next: Review + create**.
10. Select **Create**.

## Create test virtual machine

The following procedure creates a test virtual machine (VM) named **vm-1** in the virtual network.

1. In the portal, search for and select **Virtual machines**.
2. In **Virtual machines**, select **+ Create**, then **Azure virtual machine**.
3. On the **Basics** tab of **Create a virtual machine**, enter or select the following information:

    | Setting | Value |
    | --- | --- |
    | **Project details** |  |
    | Subscription | Select your subscription. |
    | Resource group | Select **test-rg**. |
    | **Instance details** |  |
    | Virtual machine name | Enter **vm-1**. |
    | Region | Select **East US 2**. |
    | Availability options | Select **No infrastructure redundancy required**. |
    | Security type | Leave the default of **Standard**. |
    | Image | Select **Windows Server 2022 Datacenter - x64 Gen2**. |
    | VM architecture | Leave the default of **x64**. |
    | Size | Select a size. |
    | **Administrator account** |  |
    | Authentication type | Select **Password**. |
    | Username | Enter **azureuser**. |
    | Password | Enter a password. |
    | Confirm password | Reenter the password. |
    | **Inbound port rules** |  |
    | Public inbound ports | Select **None**. |
4. Select the **Networking** tab at the top of the page.
5. Enter or select the following information in the **Networking** tab:

    | Setting | Value |
    | --- | --- |
    | **Network interface** |  |
    | Virtual network | Select **vnet-1**. |
    | Subnet | Select **subnet-1 (10.0.0.0/24)**. |
    | Public IP | Select **None**. |
    | NIC network security group | Select **Advanced**. |
    | Configure network security group | Select **Create new**.  Enter **nsg-1** for the name.  Leave the rest at the defaults and select **OK**. |
6. Leave the rest of the settings at the defaults and select **Review + create**.
7. Review the settings and select **Create**.

Note

Virtual machines in a virtual network with a bastion host don't need public IP addresses. Bastion provides the public IP, and the VMs use private IPs to communicate within the network. You can remove the public IPs from any VMs in bastion hosted virtual networks. For more information, see [Dissociate a public IP address from an Azure VM](/en-us/azure/virtual-network/ip-services/remove-public-ip-address-vm).

Note

Azure provides a default outbound access IP for VMs that either aren't assigned a public IP address or are in the backend pool of an internal basic Azure load balancer. The default outbound access IP mechanism provides an outbound IP address that isn't configurable.

The default outbound access IP is disabled when one of the following events happens:

- A public IP address is assigned to the VM.
- The VM is placed in the backend pool of a standard load balancer, with or without outbound rules.
- An [Azure NAT Gateway](/en-us/azure/virtual-network/nat-gateway/nat-overview) resource is assigned to the subnet of the VM.

VMs that you create by using virtual machine scale sets in flexible orchestration mode don't have default outbound access.

For more information about outbound connections in Azure, see [Default outbound access in Azure](/en-us/azure/virtual-network/ip-services/default-outbound-access) and [Use Source Network Address Translation (SNAT) for outbound connections](/en-us/azure/load-balancer/load-balancer-outbound-connections).

## Test connectivity to the private endpoint

Use the virtual machine that you created earlier to connect to the web app across the private endpoint.

1. In the search box at the top of the portal, enter **Virtual machine**. Select **Virtual machines**.
2. Select **vm-1**.
3. On the overview page for **vm-1**, select **Connect**, and then select the **Bastion** tab.
4. Select **Use Bastion**.
5. Enter the username and password that you used when you created the VM.
6. Select **Connect**.
7. After you've connected, open PowerShell on the server.
8. Enter `nslookup webapp-1.azurewebsites.net`. You receive a message that's similar to the following example:

    ```output
    Server:  UnKnown
    Address:  168.63.129.16

    Non-authoritative answer:
    Name:    webapp-1.privatelink.azurewebsites.net
    Address:  10.0.0.10
    Aliases:  webapp-1.azurewebsites.net
    ```

    A private IP address of **10.0.0.10** is returned for the web app name if you chose static IP address in the previous steps. This address is in the subnet of the virtual network you created earlier.
9. In the bastion connection to **vm-1**, open the web browser.
10. Enter the URL of your web app, `https://webapp-1.azurewebsites.net`.

    If your web app hasn't been deployed, you get the following default web app page:

    [![Screenshot of the default web app page on a browser.](media/create-private-endpoint-portal/web-app-default-page.png)](media/create-private-endpoint-portal/web-app-default-page.png#lightbox)
11. Close the connection to **vm-1**.

When you finish using the resources that you created, you can delete the resource group and all its resources.

1. In the Azure portal, search for and select **Resource groups**.
2. On the **Resource groups** page, select the **test-rg** resource group.
3. On the **test-rg** page, select **Delete resource group**.
4. Enter **test-rg** in **Enter resource group name to confirm deletion**, and then select **Delete**.

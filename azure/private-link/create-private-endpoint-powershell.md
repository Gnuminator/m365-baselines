---
source: https://learn.microsoft.com/azure/private-link/create-private-endpoint-powershell
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "sX7M7RkwgtUQjIbhAGG4e8TCB2s="
last_modified: Fri, 04 Dec 2026 19:25:18 GMT
learn_updated_at: 2026-04-02T06:24:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/private-link/create-private-endpoint-powershell
sha256: 986f85ea1fa0ef8ac23ffca5a13ab43b104b0431494d78e32ab65460b99c6eaa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Quickstart: Create a private endpoint - Azure PowerShell

Get started with Azure Private Link by creating and using a private endpoint to connect securely to an Azure App Services web app.

In this quickstart, create a private endpoint for an Azure App Services web app and then create and deploy a virtual machine (VM) to test the private connection.

You can create private endpoints for various Azure services, such as Azure SQL and Azure Storage.

[![Diagram of resources created in private endpoint quickstart.](media/create-private-endpoint-portal/private-endpoint-qs-resources.png)](media/create-private-endpoint-portal/private-endpoint-qs-resources.png#lightbox)

## Prerequisites

- An Azure account with an active subscription. If you don't already have an Azure account, [create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- An Azure web app with a **PremiumV2-tier** or higher app service plan, deployed in your Azure subscription.

    - For more information and an example, see [Quickstart: Create an ASP.NET Core web app in Azure](../app-service/quickstart-dotnetcore).
    - The example webapp in this article is named **webapp-1**. Replace the example with your webapp name.
- Azure Cloud Shell or Azure PowerShell.

    The steps in this quickstart run the Azure PowerShell cmdlets interactively in [Azure Cloud Shell](/en-us/azure/cloud-shell/overview). To run the commands in the Cloud Shell, select **Open Cloudshell** at the upper-right corner of a code block. Select **Copy** to copy the code and then paste it into Cloud Shell to run it. You can also run the Cloud Shell from within the Azure portal.

    You can also [install Azure PowerShell locally](/en-us/powershell/azure/install-azure-powershell) to run the cmdlets. The steps in this article require Azure PowerShell module version 5.4.1 or later. Run `Get-Module -ListAvailable Az` to find your installed version. If you need to upgrade, see [Update the Azure PowerShell module](/en-us/powershell/azure/install-Az-ps#update-the-azure-powershell-module).

    If you run PowerShell locally, run `Connect-AzAccount` to connect to Azure.

## Create a resource group

An Azure resource group is a logical container where Azure resources are deployed and managed.

Create a resource group with [New-AzResourceGroup](/en-us/powershell/module/az.resources/new-azresourcegroup):

```azurepowershell
$rg = @{
    Name = 'test-rg'
    Location = 'eastus2'
}
New-AzResourceGroup @rg
```

## Create a virtual network

1. Use [New-AzVirtualNetwork](/en-us/powershell/module/az.network/new-azvirtualnetwork) to create a virtual network named **vnet-1** with IP address prefix **10.0.0.0/16** in the **test-rg** resource group and **eastus2** location.

    ```azurepowershell
    $vnet = @{
        Name = 'vnet-1'
        ResourceGroupName = 'test-rg'
        Location = 'eastus2'
        AddressPrefix = '10.0.0.0/16'
    }
    $virtualNetwork = New-AzVirtualNetwork @vnet
    ```
2. Azure deploys resources to a subnet within a virtual network. Use [Add-AzVirtualNetworkSubnetConfig](/en-us/powershell/module/az.network/add-azvirtualnetworksubnetconfig) to create a subnet configuration named **subnet-1** with address prefix **10.0.0.0/24**.

    ```azurepowershell
    $subnet = @{
        Name = 'subnet-1'
        VirtualNetwork = $virtualNetwork
        AddressPrefix = '10.0.0.0/24'
    }
    $subnetConfig = Add-AzVirtualNetworkSubnetConfig @subnet
    ```
3. Then associate the subnet configuration to the virtual network with [Set-AzVirtualNetwork](/en-us/powershell/module/az.network/Set-azVirtualNetwork).

    ```azurepowershell
    $virtualNetwork | Set-AzVirtualNetwork
    ```

## Deploy Azure Bastion

Azure Bastion uses your browser to connect to VMs in your virtual network over secure shell (SSH) or remote desktop protocol (RDP) by using their private IP addresses. The VMs don't need public IP addresses, client software, or special configuration. For more information about Azure Bastion, see [Azure Bastion](/en-us/azure/bastion/bastion-overview).

Note

Hourly pricing starts from the moment that Bastion is deployed, regardless of outbound data usage. For more information, see [Pricing](https://azure.microsoft.com/pricing/details/azure-bastion/) and [SKUs](/en-us/azure/bastion/configuration-settings#skus). If you're deploying Bastion as part of a tutorial or test, we recommend that you delete this resource after you finish using it.

1. Configure an Azure Bastion subnet for your virtual network. This subnet is reserved exclusively for Azure Bastion resources and must be named **AzureBastionSubnet**.

    ```azurepowershell
    $subnet = @{
        Name = 'AzureBastionSubnet'
        VirtualNetwork = $virtualNetwork
        AddressPrefix = '10.0.1.0/26'
    }
    $subnetConfig = Add-AzVirtualNetworkSubnetConfig @subnet
    ```
2. Set the configuration.

    ```azurepowershell
    $virtualNetwork | Set-AzVirtualNetwork
    ```
3. Create a public IP address for Azure Bastion. The bastion host uses the public IP to access secure shell (SSH) and remote desktop protocol (RDP) over port 443.

    ```azurepowershell
    $ip = @{
            ResourceGroupName = 'test-rg'
            Name = 'public-ip'
            Location = 'eastus2'
            AllocationMethod = 'Static'
            Sku = 'Standard'
            Zone = 1,2,3
    }
    New-AzPublicIpAddress @ip
    ```
4. Use the [New-AzBastion](/en-us/powershell/module/az.network/new-azbastion) command to create a new Standard SKU Azure Bastion host in the AzureBastionSubnet.

    ```azurepowershell
    $bastion = @{
        Name = 'bastion'
        ResourceGroupName = 'test-rg'
        PublicIpAddressRgName = 'test-rg'
        PublicIpAddressName = 'public-ip'
        VirtualNetworkRgName = 'test-rg'
        VirtualNetworkName = 'vnet-1'
        Sku = 'Basic'
    }
    New-AzBastion @bastion
    ```

It takes several minutes for the Bastion resources to deploy.

## Create a private endpoint

An Azure service that supports private endpoints is required to set up the private endpoint and connection to the virtual network. For the examples in this article, we're using an Azure App Services WebApp from the prerequisites. For more information on the Azure services that support a private endpoint, see [Azure Private Link availability](availability).

A private endpoint can have a static or dynamically assigned IP address.

Important

You must have a previously deployed Azure App Services WebApp to proceed with the steps in this article. For more information, see Prerequisites.

In this section, you'll:

- Create a private link service connection with [New-AzPrivateLinkServiceConnection](/en-us/powershell/module/az.network/new-azprivatelinkserviceconnection).
- Create the private endpoint with [New-AzPrivateEndpoint](/en-us/powershell/module/az.network/new-azprivateendpoint).
- Optionally create the private endpoint static IP configuration with [New-AzPrivateEndpointIpConfiguration](/en-us/powershell/module/az.network/new-azprivateendpointipconfiguration).

# [Dynamic IP](#tab/dynamic-ip)
```azurepowershell
## Place the previously created webapp into a variable. ##
$webapp = Get-AzWebApp -ResourceGroupName test-rg -Name webapp-1

## Create the private endpoint connection. ##
$pec = @{
    Name = 'connection-1'
    PrivateLinkServiceId = $webapp.ID
    GroupID = 'sites'
}
$privateEndpointConnection = New-AzPrivateLinkServiceConnection @pec

## Place the virtual network you created previously into a variable. ##
$vnet = Get-AzVirtualNetwork -ResourceGroupName 'test-rg' -Name 'vnet-1'

## Create the private endpoint. ##
$pe = @{
    ResourceGroupName = 'test-rg'
    Name = 'private-endpoint'
    Location = 'eastus2'
    Subnet = $vnet.Subnets[0]
    PrivateLinkServiceConnection = $privateEndpointConnection
}
New-AzPrivateEndpoint @pe

```

# [Static IP](#tab/static-ip)
```azurepowershell
## Place the previously created webapp into a variable. ##
$webapp = Get-AzWebApp -ResourceGroupName test-rg -Name webapp-1

## Create the private endpoint connection. ##
$pec = @{
    Name = 'connection-1'
    PrivateLinkServiceId = $webapp.ID
    GroupID = 'sites'
}
$privateEndpointConnection = New-AzPrivateLinkServiceConnection @pec

## Place the virtual network you created previously into a variable. ##
$vnet = Get-AzVirtualNetwork -ResourceGroupName 'test-rg' -Name 'vnet-1'

## Create the static IP configuration. ##
$ip = @{
    Name = 'ipconfig-1'
    GroupId = 'sites'
    MemberName = 'sites'
    PrivateIPAddress = '10.0.0.10'
}
$ipconfig = New-AzPrivateEndpointIpConfiguration @ip

## Create the private endpoint. ##
$pe = @{
    ResourceGroupName = 'test-rg'
    Name = 'private-endpoint'
    Location = 'eastus2'
    Subnet = $vnet.Subnets[0]
    PrivateLinkServiceConnection = $privateEndpointConnection
    IpConfiguration = $ipconfig
}
New-AzPrivateEndpoint @pe

```

- When creating a private endpoint for storage, the connection name shown in a private endpoint tab is auto generated and is not editable.

---

## Configure the private DNS zone

A private DNS zone is used to resolve the DNS name of the private endpoint in the virtual network. For this example, we're using the DNS information for an Azure App Services web app, for more information on the DNS configuration of private endpoints, see [Azure Private Endpoint DNS configuration](private-endpoint-dns).

In this section, you'll:

- Create a new private Azure DNS zone with [New-AzPrivateDnsZone](/en-us/powershell/module/az.privatedns/new-azprivatednszone)
- Link the DNS zone to the virtual network you created previously with [New-AzPrivateDnsVirtualNetworkLink](/en-us/powershell/module/az.privatedns/new-azprivatednsvirtualnetworklink)
- Create a DNS zone configuration with [New-AzPrivateDnsZoneConfig](/en-us/powershell/module/az.network/new-azprivatednszoneconfig)
- Create a DNS zone group with [New-AzPrivateDnsZoneGroup](/en-us/powershell/module/az.network/new-azprivatednszonegroup)

```azurepowershell
## Place the virtual network into a variable. ##
$vnet = Get-AzVirtualNetwork -ResourceGroupName 'test-rg' -Name 'vnet-1'

## Create the private DNS zone. ##
$zn = @{
    ResourceGroupName = 'test-rg'
    Name = 'privatelink.azurewebsites.net'
}
$zone = New-AzPrivateDnsZone @zn

## Create a DNS network link. ##
$lk = @{
    ResourceGroupName = 'test-rg'
    ZoneName = 'privatelink.azurewebsites.net'
    Name = 'dns-link'
    VirtualNetworkId = $vnet.Id
}
$link = New-AzPrivateDnsVirtualNetworkLink @lk

## Configure the DNS zone. ##
$cg = @{
    Name = 'privatelink.azurewebsites.net'
    PrivateDnsZoneId = $zone.ResourceId
}
$config = New-AzPrivateDnsZoneConfig @cg

## Create the DNS zone group. ##
$zg = @{
    ResourceGroupName = 'test-rg'
    PrivateEndpointName = 'private-endpoint'
    Name = 'zone-group'
    PrivateDnsZoneConfig = $config
}
New-AzPrivateDnsZoneGroup @zg

```

## Create a test virtual machine

To verify the static IP address and the functionality of the private endpoint, a test virtual machine connected to your virtual network is required.

In this section, you'll:

- Create a sign-in credential for the virtual machine with [Get-Credential](/en-us/powershell/module/microsoft.powershell.security/get-credential)
- Create a network interface for the virtual machine with [New-AzNetworkInterface](/en-us/powershell/module/az.network/new-aznetworkinterface)
- Create a virtual machine configuration with [New-AzVMConfig](/en-us/powershell/module/az.compute/new-azvmconfig), [Set-AzVMOperatingSystem](/en-us/powershell/module/az.compute/set-azvmoperatingsystem), [Set-AzVMSourceImage](/en-us/powershell/module/az.compute/set-azvmsourceimage), and [Add-AzVMNetworkInterface](/en-us/powershell/module/az.compute/add-azvmnetworkinterface)
- Create the virtual machine with [New-AzVM](/en-us/powershell/module/az.compute/new-azvm)

```azurepowershell
## Create the credential for the virtual machine. Enter a username and password at the prompt. ##
$cred = Get-Credential

## Place the virtual network into a variable. ##
$vnet = Get-AzVirtualNetwork -Name vnet-1 -ResourceGroupName test-rg

## Create a network interface for the virtual machine. ##
$nic = @{
    Name = 'nic-1'
    ResourceGroupName = 'test-rg'
    Location = 'eastus2'
    Subnet = $vnet.Subnets[0]
}
$nicVM = New-AzNetworkInterface @nic

## Create the configuration for the virtual machine. ##
$vm1 = @{
    VMName = 'vm-1'
    VMSize = 'Standard_DS1_v2'
}
$vm2 = @{
    ComputerName = 'vm-1'
    Credential = $cred
}
$vm3 = @{
    PublisherName = 'MicrosoftWindowsServer'
    Offer = 'WindowsServer'
    Skus = '2022-Datacenter'
    Version = 'latest'
}
$vmConfig =
New-AzVMConfig @vm1 | Set-AzVMOperatingSystem -Windows @vm2 | Set-AzVMSourceImage @vm3 | Add-AzVMNetworkInterface -Id $nicVM.Id

## Create the virtual machine. ##
New-AzVM -ResourceGroupName 'test-rg' -Location 'eastus2' -VM $vmConfig

```

Note

Virtual machines in a virtual network with a bastion host don't need public IP addresses. Bastion provides the public IP, and the VMs use private IPs to communicate within the network. You can remove the public IPs from any VMs in bastion hosted virtual networks. For more information, see [Dissociate a public IP address from an Azure VM](../virtual-network/ip-services/remove-public-ip-address-vm).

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

    ![Screenshot of the default web app page on a browser.](media/create-private-endpoint-portal/web-app-default-page.png)

## Clean up resources

When no longer needed, you can use the [Remove-AzResourceGroup](/en-us/powershell/module/az.resources/remove-azresourcegroup) command to remove the resource group, virtual network, and the remaining resources.

```azurepowershell
Remove-AzResourceGroup -Name 'test-rg'
```

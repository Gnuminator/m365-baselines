---
source: https://learn.microsoft.com/azure/private-link/disable-private-endpoint-network-policy
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "8A8plUXaUsMfPy+zXHkHIul/AnI="
last_modified: Thu, 17 Dec 2026 06:43:58 GMT
learn_updated_at: 2026-04-02T06:24:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/private-link/disable-private-endpoint-network-policy
sha256: 2ba3626eeb4d4aafe2ee17beb97332422e6ee776fb73f907d0e22117a4daeb6c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage network policies for private endpoints - Azure Private Link

By default, network policies are disabled for a subnet in a virtual network. To use network policies like user-defined routes and network security group support, network policy support must be enabled for the subnet. This setting only applies to private endpoints in the subnet and affects all private endpoints in the subnet. For other resources in the subnet, access is controlled based on security rules in the network security group.

You can enable network policies either for network security groups only, for user-defined routes only, or for both.

If you enable network security policies for user-defined routes, you can use a custom address prefix length (subnet mask) equal to or larger than the virtual network address space prefix length to override the /32 default route propagated by the private endpoint. This capability can be useful if you want to ensure that private endpoint connection requests go through a firewall or virtual appliance. Otherwise, the /32 default route sends traffic directly to the private endpoint in accordance with the [longest prefix match algorithm](../virtual-network/virtual-networks-udr-overview#how-azure-selects-a-route).

Important

To override a private endpoint route, user-defined routes must have a prefix size that is equal to or smaller than the virtual network address space where the private endpoint is provisioned. For example, a user-defined routes default route (0.0.0.0/0) won't override private endpoint routes because it covers a broader range than the private endpoint's address space. The longest prefix match rule gives higher priority to more specific address prefixes. Additionally, ensure that network policies are enabled in the subnet hosting the private endpoint.

Use the following steps to enable or disable network policy for private endpoints:

- Azure portal
- Azure PowerShell
- Azure CLI
- Azure Resource Manager templates (ARM templates)

The following examples describe how to enable and disable `PrivateEndpointNetworkPolicies` for a virtual network named `myVNet` with a `default` subnet of `10.1.0.0/24` hosted in a resource group named `myResourceGroup`.

## Enable network policy

Follow these steps to configure Network Security Groups and Route tables for your private endpoints.

# [Portal](#tab/network-policy-portal)
1. Sign in to the [Azure portal](https://portal.azure.com).
2. In the search box at the top of the portal, enter **Virtual network**. Select **Virtual networks**.
3. Select **myVNet**.
4. In settings of **myVNet**, select **Subnets**.
5. Select the **default** subnet.
6. In the **Edit subnet** pane, under **Network Policy for Private Endpoints**, select the boxes for **Network security groups** or **Route tables** as needed.
7. Select **Save**.

# [PowerShell](#tab/network-policy-powershell)
Use [Get-AzVirtualNetwork](/en-us/powershell/module/az.network/get-azvirtualnetwork), [Set-AzVirtualNetworkSubnetConfig](/en-us/powershell/module/az.network/set-azvirtualnetworksubnetconfig), and [Set-AzVirtualNetwork](/en-us/powershell/module/az.network/set-azvirtualnetwork) to enable the policy.

```azurepowershell
$net = @{
    Name = 'myVNet'
    ResourceGroupName = 'myResourceGroup'
}
$vnet = Get-AzVirtualNetwork @net

$sub = @{
    Name = 'default'
    VirtualNetwork = $vnet
    AddressPrefix = '10.1.0.0/24'
    PrivateEndpointNetworkPoliciesFlag = 'Enabled'  # Can be either 'Disabled', 'NetworkSecurityGroupEnabled', 'RouteTableEnabled', or 'Enabled'
}
Set-AzVirtualNetworkSubnetConfig @sub

$vnet | Set-AzVirtualNetwork
```

# [CLI](#tab/network-policy-cli)
Use [az network vnet subnet update](/en-us/cli/azure/network/vnet/subnet#az-network-vnet-subnet-update) to enable the policy. The Azure CLI only supports the values `true` or `false`. It doesn't allow you to enable the policies selectively only for user-defined routes or network security groups:

```azurecli
az network vnet subnet update \
  --disable-private-endpoint-network-policies false \
  --name default \
  --resource-group myResourceGroup \
  --vnet-name myVNet
```

# [JSON](#tab/network-policy-json)
This section describes how to enable subnet private endpoint policies by using an ARM template. The possible values for `privateEndpointNetworkPolicies` are `Disabled`, `NetworkSecurityGroupEnabled`, `RouteTableEnabled`, and `Enabled`.

```json
{
          "name": "myVNet",
          "type": "Microsoft.Network/virtualNetworks",
          "apiVersion": "2019-04-01",
          "location": "WestUS",
          "properties": {
                "addressSpace": {
                     "addressPrefixes": [
                          "10.1.0.0/16"
                        ]
                  },
                  "subnets": [
                         {
                                "name": "default",
                                "properties": {
                                    "addressPrefix": "10.1.0.0/24",
                                    "privateEndpointNetworkPolicies": "Enabled"
                                 }
                         }
                  ]
          }
}
```

---

## Disable network policy

# [Portal](#tab/network-policy-portal)
1. Sign in to the [Azure portal](https://portal.azure.com).
2. In the search box at the top of the portal, enter **Virtual network**. Select **Virtual networks**.
3. Select **myVNet**.
4. In settings of **myVNet**, select **Subnets**.
5. Select the **default** subnet.
6. In the **Edit subnet** pane, under **Network Policy for Private Endpoints**, select the box **Disabled**.
7. Select **Save**.

# [PowerShell](#tab/network-policy-powershell)
Use [Get-AzVirtualNetwork](/en-us/powershell/module/az.network/get-azvirtualnetwork), [Set-AzVirtualNetwork](/en-us/powershell/module/az.network/set-azvirtualnetwork), and [Set-AzVirtualNetworkSubnetConfig](/en-us/powershell/module/az.network/set-azvirtualnetworksubnetconfig) to disable the policy.

```azurepowershell
$net = @{
    Name = 'myVNet'
    ResourceGroupName = 'myResourceGroup'
}
$vnet = Get-AzVirtualNetwork @net

$sub = @{
    Name = 'default'
    VirtualNetwork = $vnet
    AddressPrefix = '10.1.0.0/24'
    PrivateEndpointNetworkPoliciesFlag = 'Disabled'
}
Set-AzVirtualNetworkSubnetConfig @sub

$vnet | Set-AzVirtualNetwork
```

# [CLI](#tab/network-policy-cli)
Use [az network vnet subnet update](/en-us/cli/azure/network/vnet/subnet#az-network-vnet-subnet-update) to disable the policy.

```azurecli
az network vnet subnet update \
  --disable-private-endpoint-network-policies true \
  --name default \
  --resource-group myResourceGroup \
  --vnet-name myVNet

```

# [JSON](#tab/network-policy-json)
This section describes how to disable subnet private endpoint policies by using an ARM template.

```json
{
          "name": "myVNet",
          "type": "Microsoft.Network/virtualNetworks",
          "apiVersion": "2019-04-01",
          "location": "WestUS",
          "properties": {
                "addressSpace": {
                     "addressPrefixes": [
                          "10.1.0.0/16"
                        ]
                  },
                  "subnets": [
                         {
                                "name": "default",
                                "properties": {
                                    "addressPrefix": "10.1.0.0/24",
                                    "privateEndpointNetworkPolicies": "Disabled"
                                 }
                         }
                  ]
          }
}
```

---

Important

There are limitations to private endpoints in relation to the network policy feature and network security groups and user-defined routes. For more information, see [Limitations](private-endpoint-overview#limitations).

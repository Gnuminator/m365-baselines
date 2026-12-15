---
source: https://learn.microsoft.com/windows/deployment/do/mcc-ent-manage-using-cli
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xYiOFx48TwNn6CTAjUyBNhmWi4A="
last_modified: Fri, 04 Dec 2026 13:27:10 GMT
learn_updated_at: 2025-10-01T02:59:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/mcc-ent-manage-using-cli
sha256: 2616964643651cc1f67102a2227ad265842b7ad9bc4290f0ac0bcfb83414f613
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Microsoft Connected Cache nodes using CLI

This article outlines how to create, configure, and deploy Microsoft Connected Cache for Enterprise cache nodes using Azure CLI.

## Prerequisites

1. **Install Azure CLI**: [How to install the Azure CLI](/en-us/cli/azure/install-azure-cli)
2. **Install Connected Cache extension**: Install Connected Cache extension via the command below

```azurecli
az extension add --name mcc
```

To learn more about installing extensions, see [Install the Connected Cache extension.](/en-us/cli/azure/azure-cli-extensions-overview#how-to-install-extensions)

### 1. Create a Resource group

The first step is to create a resource group if you don't already have one. An Azure resource group is a logical container into which Azure resources are deployed and managed.

To create a resource group, use `az group create`. You can find more details on this CLI command [here](/en-us/cli/azure/group#az-group-create).

```azurecli
az group create --name myrg --location westus
```

Once the resource group is created, you need to create a Microsoft Connected Cache for Enterprise Azure resource.

### 2. Create a Connected Cache Azure resource

A Connected Cache Azure resource is a top-level Azure resource under which cache nodes can be created.

To create a Connected Cache Azure resource, use `az mcc ent resource create`

```azurecli
az mcc ent resource create --mcc-resource-name mymccresource --resource-group myrg
```

Important

In the output, look for operationStatus. **operationStatus = Succeeded** indicates that our services have successfully started creating your Connected Cache resource.

The next step is to create a cache node under this resource.

### 3. Create a cache node

To create a cache node, use `az mcc ent node create`

```azurecli
az mcc ent node create --cache-node-name mycachenode --mcc-resource-name mymccresource --resource-group myrg --host-os <linux or windows>
```

Important

In the output, look for operationStatus. **operationStatus = Succeeded** indicates that our services have successfully started creating cache node.

### 4. Confirm cache node creation

Before you can start configuring your cache node, you need to confirm that the cache node was successfully created.

To confirm cache node creation, use `az mcc ent node show`

```azurecli
az mcc ent node show --cache-node-name mycachenode --mcc-resource-name mymccresource --resource-group myrg
```

Important

In the output look for cacheNodeState. If **cacheNodeState = Not Configured**, you can continue with cache node configuration. If **cacheNodeState = Registration in Progress**, then the cache node is still in process of being created. Wait for a minute or two more and run the command again.

Once successful cache node creation is confirmed, you can proceed to configure the cache node.

### 5. Configure cache node

To configure your cache node, use `az mcc ent node update`

The below example configures a Linux cache node with proxy enabled:

```azurecli
az mcc ent node update --cache-node-name <mycachenode> --mcc-resource-name <mymccresource> --resource-group <myrg>
--cache-drive "[{physical-path:</physical/path>,size-in-gb:<size of cache drive>},{</physical/path>,size-in-gb:<size of cache drive>}...]"> --proxy <enabled> --proxy-host <"proxy host name"> --proxy-port <proxy port>  --auto-update-day <day of week> --auto-update-time <time of day> --auto-update-week <week of month> --auto-update-ring <update ring>
```

Remember that the minimum size of a cache drive is 50 GB. You can specify multiple cache drives for Linux-hosted cache nodes by adding additional entries to the `--cache-drive` parameter.

Note

- For Windows-hosted cache nodes, the physical path of the cache drive must be **/var/mcc**.
- In the output, look for operationStatus. **operationStatus = Succeeded** indicates that our services have successfully updated the cache node. You will also see that cacheNodeState will show *Not Provisioned*.
- Save values for physicalPath, sizeInGb, proxyPort, and proxyHostName as these values will be needed to construct the deployment command.

### 6. Get deployment details for the cache node

After successfully configuring the cache node, the next step is to deploy the cache node to a host machine. To deploy the cache node, you need to create a deployment command using the cache nodes unique identifiers.

To get the relevant information for the deployment command, use `az mcc ent node get-deployment-details`.

```azurecli
az mcc ent node get-deployment-details --cache-node-name mycachenode --mcc-resource-name mymccresource --resource-group myrg
```

Important

- Save the resulting values for cacheNodeId, customerKey, mccResourceId, registrationKey. These GUIDs are needed for the deployment command.
- In the output look for cacheNodeState. If **cacheNodeState = Not Provisioned**, you can continue with cache node deployment.
- If **cacheNodeState = Not Configured**, then the cache node hasn't been configured. Configure the cache node before deployment.

---
source: https://learn.microsoft.com/windows/deployment/do/mcc-ent-deploy-to-linux
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zBhAUUBtpZugCTj3aQC3KxMpfig="
last_modified: Sat, 05 Dec 2026 08:59:57 GMT
learn_updated_at: 2026-05-21T03:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/mcc-ent-deploy-to-linux
sha256: d31987349b9dbd17a5ec18176ba5f9c3875968552a4f7e7154b06a36b98dadd8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy Microsoft Connected Cache software to a Linux host machine

This article describes how to deploy Microsoft Connected Cache for Enterprise and Education caching software to a Linux host machine.

Before deploying Connected Cache to a Linux host machine, ensure that the host machine meets all [requirements](mcc-ent-prerequisites), and that you have [created and configured your Connected Cache Azure resource and cache node](mcc-ent-create-resource-and-cache).

For Connected Cache deployment to succeed, you must allow direct calls to the Delivery Optimization service from your Connected Cache host machines. When using a TLS-inspecting proxy, you must configure your proxy/host machine to allow calls to and from the Delivery Optimization service (\*.do.dsp.mp.microsoft.com) to bypass the proxy's interception, otherwise the certificate chain will be broken and cache node deployment and operation will fail.

## Steps to deploy Connected Cache cache node to Linux

# [Azure portal](#tab/portal)
1. Within the Azure portal, navigate to the **Deployment** tab of your cache node and copy the deployment command.
2. Download the Linux deployment package using the option at the top of the Cache Node Configuration page and extract the package onto the host machine.
3. Open a command line window *as administrator* on the host machine, then change directory to the extracted deployment package.

    Note

    - If you're deploying your cache node to a host machine that uses a TLS-inspecting proxy (e.g. ZScaler), ensure that you've [configured the proxy settings](mcc-ent-create-resource-and-cache#proxy-settings) for your cache node, then place the proxy certificate file (.pem) in the extracted deployment package directory and add `proxytlscertificatepath="/path/to/pem/file"` to the deployment command.
4. Set access permissions to allow the `deploymcc.sh` script within the deployment package directory to execute.
5. Run the deployment command on the host machine.

Note

After redeploying a Linux cache node so that it's migrated to the GA release container, the user must run `chmod 777 -R /cachedrivepath` and then restart the Connected Cache container `sudo iotedge restart MCC`. Otherwise the redeployed node will be up and running, but requests for content will fail.

# [Azure CLI](#tab/cli)
To deploy a cache node programmatically, you need to use Azure CLI to get the cache node's deployment details and then run the deployment command on the host machine.

1. To get the cache node's deployment details, use `az mcc ent node get-deployment-details`

    ```azurecli
    az mcc ent node get-provisioning-details --cache-node-name mycachenode --mcc-resource-name mymccresource --resource-group myrg
    ```
2. Save the resulting output. These values are passed as parameters within the deployment command.
3. Download and extract the [Connected Cache deployment package for Linux](https://aka.ms/MCC-Ent-InstallScript-Linux) to your host machine.
4. Open a command line window *as administrator* on the host machine, then change directory to the extracted deployment package.

    Note

    - If you're deploying your cache node to a host machine that uses a TLS-inspecting proxy (e.g. ZScaler), ensure that you've [configured the proxy settings](mcc-ent-create-resource-and-cache#proxy-settings) for your cache node, then place the proxy certificate file (.pem) in the extracted deployment package directory and then add `proxytlscertificatepath="/path/to/pem/file"` to the deployment command.
5. Set access permissions to allow the `deploymcc.sh` script within the deployment package directory to execute.
6. Replace the values in the following deployment command before running it on the host machine.

    ```azurepowershell
    sudo ./deploymcc.sh customerid="enter mccResourceId here" cachenodeid="enter cacheNodeId here" customerkey=" enter customerKey here " registrationkey="enter registrationKey here" drivepathandsizeingb="enter physicalPath value,enter sizeInGb value here" shoulduseproxy="enter true if present, enter false if not" proxyurl=http://enter proxy hostname:enter port
    ```

---

## Linux deployment command parameters

| Parameter | Description |
| --- | --- |
| `-customerid` | The unique ID for your Connected Cache Azure resource. This is available in the Azure portal on the **Overview** page. |
| `-cachenodeid` | The unique ID for your Connected Cache node. This is available in the Azure portal on the **Cache Node Management** page. |
| `-customerkey` | The unique customer key for your Connected Cache Azure resource. This is available in the Azure portal on the **Cache Node Configuration** page. |
| `-registrationkey` | The unique registration key for your Connected Cache node. This is available in the Azure portal on the **Cache Node Configuration** page. This registration key will be refreshed after each successful deployment attempt of this cache node. |
| `-drivepathandsizeingb` | The drive path and amount of storage that the cache node will use. This should be formatted as `"<PATH>,<SIZE>"`, where `<PATH>` is the desired drive path and `<SIZE>` is the desired size of the cache node in GB. You can specify multiple drives using `"<PATH1>,<SIZE1>,<PATH2><SIZE2>..."` |
| `-rebootBypass` | If set to `$true`, the Connected Cache installation process won't check for pending reboot on the host machine. This is optional and defaults to `$false`. |
| `-shouldUseProxy` | If set to `$true`, the deployed cache node communicates through your proxy server. This is optional and defaults to `$false`. |
| `-proxyurl` | The URL of the proxy server for the cache node use. This is optional and only needed if you're using a proxy server. For example, `-proxyurl "http://proxy.example.com:8080"`. |
| `-proxytlscertificatepath` | The path of the proxy certificate file in PEM format. This is optional and only needed if you're using a TLS-inspecting proxy. For example, `-proxytlscertificatepath="/path/to/pem/file"`. |

## Steps to point Windows client devices at Connected Cache node

Once you have successfully deployed Connected Cache to your Linux host machine, you need to configure your Windows client devices to request Microsoft content from the Connected Cache node.

You can do this by setting the [DOCacheHost or DOCacheHostSource policies via Intune](waas-delivery-optimization-reference#cache-server-hostname).

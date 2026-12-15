---
source: https://learn.microsoft.com/windows/deployment/do/mcc-ent-uninstall-cache-node
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "0rBvvEW382lT+oneWFBYAzfggwM="
last_modified: Sat, 05 Dec 2026 09:00:00 GMT
learn_updated_at: 2026-04-09T20:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/mcc-ent-uninstall-cache-node
sha256: a0f2b7af3d1484435cea7c54e4731c1b7578a2bf99fb80d50350bbda093611f9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Uninstall Microsoft Connected Cache for Enterprise and Education cache nodes

This article describes how to uninstall Microsoft Connected Cache for Enterprise and Education caching software from a host machine. These steps should be taken after deleting the cache node in the Azure portal.

## Steps to uninstall Connected Cache from a Windows host machine

1. Launch a PowerShell window *as administrator* and navigate to the directory returned by `$(deliveryoptimization-cli mcc-get-scripts-path)`.
2. Run the `uninstallmcconwsl.ps1` script, passing in the runtime account credentials you designated during cache node deployment.

    **For Local User Accounts:**

    ```powershell
    .\uninstallmcconwsl.ps1 -mccLocalAccountCredential $myLocalAccountCredential
    ```

    **For Group Managed Service Accounts:**

    ```powershell
    .\uninstallmcconwsl.ps1 -RunTimeAccountName "DOMAIN\ServiceAccountName$"
    ```

This script will remove the Connected Cache container, IoT Edge, and all related components from the host machine. To avoid impact to non Connected Cache workloads, don't deploy Connected Cache to host machines with any Azure IoT Edge modules already installed.

This will also unregister the Connected Cache application from the host machine, stopping it from receiving further updates.

### Uninstall the Connected Cache application

To completely uninstall the Connected Cache application, run the following command in an elevated PowerShell window.

```powershell
Get-AppxPackage -AllUsers Microsoft.DeliveryOptimization | Remove-AppxPackage -AllUsers
```

This command removes the Connected Cache application and Connected Cache install scripts for all users on the host machine.

## Steps to uninstall Connected Cache from a Linux host machine

The `uninstallmcc.sh` script within the deployment package uninstalls the Connected Cache caching software and all related components, including:

- IoT Edge
- IoT Edge Agent
- IoT Edge Hub
- Connected Cache container
- Moby CLI
- Moby engine

To avoid impact to non Connected Cache workloads, don't deploy Connected Cache to host machines with any Azure IoT Edge modules already installed.

## Uninstall Public Preview cache nodes (migration to GA)

If your cache node was deployed during the Connected Cache Public Preview (before the GA release on July 23, 2025), the uninstall process differs slightly because Public Preview nodes used a different installation mechanism.

Tip

You can confirm whether a cache node was deployed during Public Preview by checking the **Migrated** column in the **Cache Nodes** section of the Azure portal. A value of **No** indicates the cache node was deployed during Public Preview and has not yet been migrated to the GA release. For more information, see [GA migration status](mcc-ent-monitoring#ga-migration-status).

### Uninstall a Public Preview cache node from a Windows host machine

Public Preview deployments on Windows placed installation scripts in the `MccScripts` subfolder of the installation directory specified in the original deployment command (`C:\mccwsl01\MccScripts` by default).

1. Launch a PowerShell window *as administrator* and navigate to the `MccScripts` subfolder of the installation directory used during the original Public Preview deployment. If you used the default installation path, run:

    ```powershell
    cd C:\mccwsl01\MccScripts
    ```
2. Run the `uninstallmcconwsl.ps1` script, passing in the runtime account credentials you designated during cache node deployment.

    **For Local User Accounts:**

    ```powershell
    .\uninstallmcconwsl.ps1 -mccLocalAccountCredential $myLocalAccountCredential
    ```

    **For Group Managed Service Accounts:**

    ```powershell
    .\uninstallmcconwsl.ps1 -RunTimeAccountName "DOMAIN\ServiceAccountName$"
    ```

This script removes the Connected Cache container, IoT Edge, and all related components from the host machine.

Note

Because Public Preview deployments on Windows don't use the Connected Cache Windows application, you don't need to remove an AppxPackage after running the uninstall script.

### Uninstall a Public Preview cache node from a Linux host machine

Public Preview deployments on Linux used the same `uninstallmcc.sh` script included in the deployment package. Run the uninstall script from the directory where the original deployment package was extracted.

After uninstalling your Public Preview cache nodes, redeploy them using the latest installer to complete the migration to the GA release:

- [Deploy to a Windows host machine](mcc-ent-deploy-to-windows)
- [Deploy to a Linux host machine](mcc-ent-deploy-to-linux)

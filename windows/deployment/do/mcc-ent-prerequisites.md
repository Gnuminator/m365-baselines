---
source: https://learn.microsoft.com/windows/deployment/do/mcc-ent-prerequisites
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "/4KSNUF9Aj26tXiXHVILNb4S8fc="
last_modified: Fri, 04 Dec 2026 17:52:01 GMT
learn_updated_at: 2026-04-09T20:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/mcc-ent-prerequisites
sha256: 0b2a65213ad84b7633ae2e874a0ea4b46ee74e60bd78d97458651aad24935ba4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Connected Cache for Enterprise and Education prerequisites

This article details the requirements and recommended specifications for using Microsoft Connected Cache for Enterprise and Education.

## Licensing requirements

- **Valid Azure subscription**: To use the Microsoft Connected Cache for Enterprise and Education service, you'll need a valid Azure subscription that can be used to provision the necessary [Azure resources](/en-us/azure/cloud-adoption-framework/govern/resource-consistency/resource-access-management).

    If you don't have an Azure subscription already, you can create an Azure [pay-as-you-go](https://azure.microsoft.com/offers/ms-azr-0003p/) account, which requires a credit card for verification purposes. For more information, see the [Azure Free Account FAQ](https://azure.microsoft.com/pricing/purchase-options/azure-account#FAQ?cid=msft_learn).

    While access to Azure is required for usage and management, the Connected Cache Azure resource does not incur any Azure cost
- **Windows Desktop**: Your organization must have one of the following license subscriptions for each Windows Desktop device that downloads content from a Connected Cache node:

    - [Windows Enterprise E3 or E5](/en-us/windows/whats-new/windows-licensing#windows-11-enterprise), included in [Microsoft 365 F3, E3, or E5](https://www.microsoft.com/microsoft-365/enterprise/microsoft365-plans-and-pricing?msockid=32c407b43d5968050f2b13443c746916)
    - Windows Education A3 or A5, included in [Microsoft 365 A3 or A5](https://www.microsoft.com/education/products/microsoft-365?msockid=32c407b43d5968050f2b13443c746916#Education-plans)
    - Windows Enterprise per device

    There's no limit to the number of licensed Windows Desktop machines that can concurrently download from a Connected Cache node.
- **Windows Server**: Your organization must have one of the following license subscriptions for each Windows Server device that downloads content from a Connected Cache node:

    - Windows Server Standard
    - Windows Server Datacenter
    - Windows Server Datacenter: Azure Edition

    There's no limit to the number of licensed Windows Server machines that can concurrently download from a Connected Cache node.

## Cache node host machine requirements

### General requirements

- Any previous installations of Connected Cache must be [uninstalled](mcc-ent-uninstall-cache-node) from the host machine before installing the latest version of Connected Cache.
- [These listed endpoints](delivery-optimization-endpoints) must be reachable by the host machine.
- The host machine must have no other services / applications utilizing port 80 (for example, Configuration Manager or a distribution point).
- To avoid impact to non-Connected Cache workloads, the host machine shouldn't have any Azure IoT Edge modules already installed.
- The host machine must have at least 4 GB of free memory.
- The host machine must have at least 100 GB of free disk space.
- The host machine must allow inbound/outbound traffic on port 80 and 443. Inbound is used for receiving content requests, and outbound is used for downloading and caching requested content.

    Note

    If the host machine is behind a firewall, ensure that the firewall rules allow inbound and outbound traffic on port 443. A port 80 firewall rule is autocreated during the cache node deployment process and cleaned up during cache node uninstall. For more information, see [Missing WSL port forwarding rules (443, 5000)](mcc-ent-troubleshooting#missing-wsl-port-forwarding-rules-443-5000).

### Additional requirements for Windows host machines

- The Windows host machine must be using Windows 11 or Windows Server 2022 (or later) with the latest cumulative update applied.

    - Windows 11 must have [OS Build 22631.3296](https://support.microsoft.com/topic/march-12-2024-kb5035853-os-builds-22621-3296-and-22631-3296-a69ac07f-e893-4d16-bbe1-554b7d9dd39b) or later
    - Windows Server 2022 must have [OS Build 20348.2227](https://support.microsoft.com/topic/january-9-2024-kb5034129-os-build-20348-2227-6958a36f-efaf-4ef5-a576-c5931072a89a) or later
- The Windows host machine must support nested virtualization. Ensure that any security settings that may restrict nested virtualization aren't enabled, such as ["Trusted launch" in Azure VMs](/en-us/azure/virtual-machines/trusted-launch-portal).
- The deployment PowerShell scripts are not compatible with PowerShell 7.x. PowerShell 5.1 must be used for deployment, but either version can be used for management after deployment.
- The Windows host machine must have Hyper-V PowerShell Management Tools installed during the deployment process. These components aren't necessary for a deployed cache node to operate, and can be removed after successful deployment.

    **Enable Hyper-V Management Tools on Windows 11:**

    ```powershell
    Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-Management-PowerShell -All
    ```

    **Install Hyper-V Management Tools on Windows Server:**

    ```powershell
    Install-WindowsFeature -Name Hyper-V -IncludeManagementTools
    ```

    **Disable Hyper-V Management Tools on Windows 11:**

    ```powershell
    Disable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All
    ```

    **Uninstall Hyper-V Management Tools on Windows Server:**

    ```powershell
    Uninstall-WindowsFeature -Name Hyper-V
    ```
- The Windows host machine must have [WSL 2 installed](/en-us/windows/wsl/install#install-wsl-command). You can install this on Windows 11 and Windows Server 2025 by logging on as a local administrator and running the following command in an elevated PowerShell window:

    ```powershell
    wsl.exe --install --no-distribution
    ```
- The Windows **IP Helper** service (`iphlpsvc`) must be enabled on the Windows host machine. Connected Cache uses `netsh portproxy` to forward traffic from the host machine's IP address to the WSL distribution running the MCC container. This requires the IP Helper service to be running. If the service is disabled, the MCC container won't receive any client requests from outside localhost.

    You can verify and enable the IP Helper service by running the following commands in an elevated PowerShell window:

    ```powershell
    Get-Service -Name iphlpsvc | Select-Object Name, Status, StartType
    Set-Service -Name iphlpsvc -StartupType Automatic
    Start-Service -Name iphlpsvc
    ```

### Additional requirements for Linux host machines

- The Linux host machine must be using one of the following operating systems:
    - Ubuntu Server 24.04
    - Red Hat Enterprise Linux (RHEL) 8.\* or 9.\*
        - If using RHEL, the default container engine (Podman) must be replaced with [Moby](https://github.com/moby/moby#readme)

### Proxy support

Connected Cache is designed as a reverse proxy and won't work when placed behind a forward proxy that has caching on by default or expects absolute-form URLs (e.g. most Squid-based proxies). Only proxies capable of handling origin-form URLs are supported, so such forward proxies must be configured to allow internal proxies to directly connect to origin, or otherwise allow the Connected Cache node to directly access the Internet.

### Recommended host machine networking specifications

- Multiple network interface cards (NICs) on a single Connected Cache host machine isn't supported.
- 1 Gbps NIC is the minimum speed recommended but any NIC is supported.
- The NIC and BIOS should support SR-IOV for best performance.

### Recommended host machine hardware specifications

Based on your [enterprise configuration](mcc-ent-edu-overview), it's recommended to deploy your Connected Cache nodes to host machines that meet the following recommended hardware specifications:

| Component | Branch office | Small / medium enterprise | Large enterprise |
| --- | --- | --- | --- |
| CPU cores | 4 | 8 | 16 |
| Memory | 8 GB, 4 GB free | 16 GB, 4 GB free | 32 GB, 4 GB free |
| Disk storage | 100 GB free | 500 GB free | 2x 200-500 GB free |
| NIC | 1 Gbps | 5 Gbps | 10 Gbps |

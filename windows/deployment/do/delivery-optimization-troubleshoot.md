---
source: https://learn.microsoft.com/windows/deployment/do/delivery-optimization-troubleshoot
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8/kdsTMNz4D+AOXsBtuvNw1odpI="
last_modified: Fri, 04 Dec 2026 09:51:59 GMT
learn_updated_at: 2026-11-07T00:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/delivery-optimization-troubleshoot
sha256: 133405e71bd9baf8c3e98fceddfbcdd1c5f555afd6fb2a5deff28683358dccae
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot Delivery Optimization

This article discusses how to troubleshoot Delivery Optimization.

## DO Troubleshooter

The [Delivery Optimization Troubleshooter](https://aka.ms/do-fix) is a diagnostic tool that verifies device configuration, checks peer-to-peer (P2P) efficiency and settings, and validates Microsoft Connected Cache connectivity and configuration. Use the following switches to scope the output:

- `-HealthCheck`: Provides an overall check of the device setup to ensure Delivery Optimization communication is possible on the device.
- `-P2P`: Provides output specific to P2P settings, efficiency, and errors.
- `-MCC`: Provides output specific to Microsoft Connected Cache settings and verifies the client can access the cache server.
- `-GenerateSupportBundle [-ReproduceIssue]`: Collects Delivery Optimization logs, optionally capturing additional data when reproducing the issue.
- `-AsObjects`: Output results as PowerShell objects for automation and scripting scenarios.

### Update the Troubleshooter and remove the BurntToast module

To avoid issues with the Delivery Optimization Troubleshooter, ensure you're using the latest supported version of the script and that the BurntToast module is removed from the device.

1. **Update the Delivery Optimization Troubleshooter.** Register the default PowerShell Gallery repository if it's missing, and update the script to the latest version:

    ```powershell
    if (-not (Get-PSRepository -Name PSGallery -ErrorAction SilentlyContinue)) {
        Register-PSRepository -Default
    }
    Update-Script -Name DeliveryOptimizationTroubleshooter -ErrorAction Stop
    ```
2. **Check for and remove the BurntToast module.** The BurntToast module should no longer be installed on the device. Check whether it's available in PowerShell and uninstall it if found:

    ```powershell
    $BurntToast = Get-Module -Name BurntToast -ListAvailable
    if ($BurntToast) {
        $BurntToast | Uninstall-Module
    }
    ```
3. **Reset the PowerShell Gallery trust setting.** Previous versions of the Troubleshooter might have configured PSGallery as a trusted repository when installing the BurntToast module. To restore PSGallery to its default untrusted state, run:

    ```powershell
    Set-PSRepository -Name PSGallery -InstallationPolicy Untrusted
    ```

Note

Run all three steps in a PowerShell 7 session and a Windows PowerShell 5.1 session to ensure both environments are updated.

These steps help ensure the Troubleshooter is running the required version without the BurntToast dependency.

## Common problems and solutions

This section summarizes common problems and some solutions to try.

### If you don't see any bytes from peers

If you don't see any bytes coming from peers, the cause might be one of the following issues:

- Clients aren't able to reach the Delivery Optimization cloud services.
- The cloud service doesn't see other peers on the network.
- Clients aren't able to connect to peers that are offered back from the cloud service.
- None of the computers on the network are getting updates from peers.

### Clients aren't able to reach the Delivery Optimization cloud services

Try these steps:

1. Start a download of an app that is larger than 50 MB from the Store (for example "Candy Crush Saga").
2. Run `Get-DeliveryOptimizationStatus` from an elevated PowerShell window and observe the [DODownloadMode](waas-delivery-optimization-reference#download-mode) setting. For peering to work, download mode should be 1, 2, or 3.
3. If the download mode is 99, it could indicate your device is unable to reach the Delivery Optimization cloud services. Ensure that the Delivery Optimization host names are allowed access: most importantly **\*.do.dsp.mp.microsoft.com**.

#### The cloud service doesn't see other peers on the network

Try these steps:

1. Download the same app on two different devices on the same network, waiting 10 - 15 minutes between downloads.
2. Run `Get-DeliveryOptimizationStatus` from an elevated PowerShell window and ensure that **[DODownloadMode](waas-delivery-optimization-reference#download-mode)** is 1 or 2 on both devices.
3. Run `Get-DeliveryOptimizationPerfSnap` from an elevated PowerShell window on the second device. The **NumberOfPeers** field should be nonzero.
4. If the number of peers is zero and **[DODownloadMode](waas-delivery-optimization-reference#download-mode)** is 1, ensure that both devices are using the same public IP address to reach the internet (you can easily do this by opening a browser window and do a search for "what is my IP"). In the case where devices aren't reporting the same public IP address, configure **[DODownloadMode](waas-delivery-optimization-reference#download-mode)** to 2 (Group) and use a custom **[DOGroupID (Guid)](waas-delivery-optimization-reference#group-id)**.

Note

Starting in Windows 10, version 2004, `Get-DeliveryOptimizationStatus` has a new option `-PeerInfo` which returns a real-time list of potential peers per file, including which peers are successfully connected and the total bytes sent or received from each peer.

### Clients aren't able to connect to peers offered by the cloud service

Try a Telnet test between two devices on the network to ensure they can connect using port 7680. Follow these steps:

1. Install Telnet by running `dism /online /Enable-Feature /FeatureName:TelnetClient` from an elevated command prompt.
2. Run the test. For example, if you're on device with IP 192.168.8.12 and you're trying to test the connection to 192.168.9.17 run `telnet 192.168.9.17 7680` (the syntax is *telnet [destination IP] [port]*. When you see a connection error or a blinking cursor like this /\_. The blinking cursor means success.

Note

You can also use [Test-NetConnection](/en-us/powershell/module/nettcpip/test-netconnection) instead of Telnet to run the test. **Test-NetConnection -ComputerName 192.168.9.17 -Port 7680**

### None of the computers on the network are getting updates from peers

Check Delivery Optimization settings that could limit participation in peer caching. Check whether the following settings in assigned group policies, local group policies, or MDM policies are too restrictive:

- Minimum RAM (inclusive) allowed to use peer caching
- Minimum disk size allowed to use peer caching
- Enable peer caching while the device connects using VPN.
- Allow uploads when the device is on battery while under the set battery level

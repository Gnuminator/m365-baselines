---
source: https://learn.microsoft.com/windows/deployment/do/waas-delivery-optimization-monitor
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "iSz/KJb0pGkbXmOArypDhB5kGmY="
last_modified: Wed, 09 Dec 2026 00:52:33 GMT
learn_updated_at: 2026-12-09T00:49:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/waas-delivery-optimization-monitor
sha256: 4ea63028191d3cb94ce9160cf35e8af9c34603cb3d59e5c249d8777d59196c38
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Monitor Delivery Optimization

To monitor Delivery Optimization, you can use either the Windows Update for Business Delivery Optimization Report or Windows PowerShell cmdlets.

## Monitor with Windows Update for Business Delivery Optimization report

Windows Update for Business Delivery Optimization Report provides you with information about your Delivery Optimization configuration, including the observed bandwidth savings across all devices that used peer-to-peer, Microsoft Connected Cache, HTTP source/CDN distribution over the past 28 days.

[![This screenshot shows the Windows Update for Business report, Delivery Optimization status in Update Compliance.](../update/media/wufb-do-overview.png)](../update/media/wufb-do-overview.png#lightbox)

For details, see [Windows Update for Business Delivery Optimization Report](/en-us/windows/deployment/update/wufb-reports-overview).

## Windows PowerShell cmdlets

**Starting in Windows 10, version 1703**, you can use new PowerShell cmdlets to check the performance of Delivery Optimization.

### Analyze usage

`Get-DeliveryOptimizationStatus` returns a real-time snapshot of all current Delivery Optimization jobs.

| Key | Value |
| --- | --- |
| File ID | A GUID that identifies the file being processed |
| FileSize | Size of the file |
| FileSizeInCache | Size of the file in the cache |
| TotalBytesDownloaded | The number of bytes from any source downloaded so far |
| PercentPeerCaching | The percentage of bytes downloaded from peers versus over HTTP |
| BytesFromPeers | Total bytes downloaded from peer devices (sum of bytes downloaded from LAN, Group, and Internet Peers) |
| BytesFromHTTP | Total number of bytes received over HTTP. This metric represents all HTTP sources, **which includes BytesFromCacheServer** |
| Status | Current state of the operation. Possible values are: **Downloading** (download in progress); **Complete** (download completed, but isn't uploading yet); **Caching** (download completed successfully and is ready to upload or uploading); **Paused** (download/upload paused by caller) |
| Priority | Priority of the download; values are **foreground** or **background** |
| BytesFromCacheServer | Total number of bytes received from cache server (Connected Cache) |
| BytesFromLanPeers | Total number of bytes received from peers found on the LAN |
| BytesFromGroupPeers | Total number of bytes received from peers found in the group. In Group download mode (2), Delivery Optimization first looks for peers on the LAN and then in the group. Bytes received from LAN peers are counted in `BytesFromLanPeers`, not `BytesFromGroupPeers`. |
| BytesFromInternetPeers | Total number of bytes received from internet peers |
| BytesToLanPeers | Total number of bytes delivered from peers found on the LAN |
| BytesToGroupPeers | Total number of bytes delivered from peers found in the group |
| BytesToInternetPeers | Total number of bytes delivered from peers found on the LAN |
| DownloadDuration | Total download time in seconds |
| HttpConnectionCount | Number of connections to HTTP source |
| LanConnectionCount | Number of connections to LAN peers |
| GroupConnectionCount | Number of connections to Group peers |
| InternetConnectionCount | Number of connections to Internet peers |
| DownloadMode | Delivery Optimization DownloadMode value |
| SourceURL | Http source for the file |
| CacheHost | IP address for the cache server |
| NumPeers | Indicates the total number of peers returned from the service. |
| PredefinedCallerApplication | Indicates the last caller that initiated a request for the file. |
| ExpireOn | The target expiration date and time for the file. |
| IsPinned | A yes/no value indicating whether an item has been "pinned" in the cache (see `Set-DeliveryOptimizationStatus`). |

`Get-DeliveryOptimizationPerfSnap` returns a list of key performance data:

| Key | Value |
| --- | --- |
| FilesDownloaded | Number of files downloaded |
| FilesUploaded | Number of files uploaded |
| Files | Number of files available in the Delivery Optimization cache |
| TotalBytesDownloaded | Total bytes downloaded |
| TotalBytesUploaded | Total bytes uploaded |
| AverageDownloadSize | Average transfer size (download); that is, the number bytes downloaded divided by the number of files |
| AverageUploadSize | Average transfer size (upload); the number of bytes uploaded divided by the number of files |
| DownloadMode | Delivery Optimization Download mode configured for this device |
| CacheSizeBytes | Total disk space occupied by downloaded files in Delivery Optimization cache |
| TotalDiskBytes | Total space of the disk volume on which Delivery Optimization cache is currently located |
| AvailableDiskBytes | Free space of the disk volume on which Delivery Optimization cache is currently located |
| CpuUsagePct | Average CPU usage by the Delivery Optimization process |
| MemUsageKB | Amount of committed memory currently used by the Delivery Optimization process |
| NumberOfPeers | Total number of peers found across all files currently in the cache |
| CacheHostConnections | Number of connections to Microsoft Connected Cache servers |
| CdnConnections | Number of connections to CDN servers |
| LanConnections | Number of connections to LAN peers |
| LinkLocalConnections | Number of connections to Link Local peers |
| GroupConnections | Number of connections to Group peers |
| InternetConnections | Number of connections to Internet peers |
| DownlinkBps | Average download bandwidth usage currently seen across all network adapters |
| DownlinkUsageBps | Average bandwidth currently used by Delivery Optimization for downloads |
| UplinkBps | Average upload bandwidth usage currently seen across all network adapters |
| UplinkUsageBps | Average bandwidth currently used by Delivery Optimization for uploads |
| ForegroundDownloadRatePct | Percentage of bandwidth to be used for foreground downloads |
| BackgroundDownloadRatePct | Percentage of bandwidth to be used for background downloads |
| UploadRatePct | Percentage of upload bandwidth to be used for uploads |
| UploadCount | Number of files in Delivery Optimization cache currently eligible for uploading |
| ForegroundDownloadCount | Number of foreground downloads that are running |
| ForegroundDownloadsPending | Number of foreground downloads that are waiting in queue |
| BackgroundDownloadCount | Number of background downloads that are running |
| BackgroundDownloadsPending | Number of background downloads that are waiting in queue |

Using the `-Verbose` option returns additional information:

- Bytes from peers (per type)
- Bytes from CDN (the number of bytes received over HTTP)
- Average number of peer connections per download

**Starting in Windows 10, version 2004**, `Get-DeliveryOptimizationStatus` has a new option `-PeerInfo`, which returns a real-time list of potential peers per file, including which peers are successfully connected and the total bytes sent or received from each peer.

| Key | Value |
| --- | --- |
| IP | Peer device IP address |
| PeerType | The type of peer used (LAN/Group/Internet/LinkLocal), determined by the Delivery Optimization Service, except for the LinkLocal option, which uses the DNS-SD protocol. |
| ConnectionEstablished | True/False to indicate if peer is connected |
| BytesSent | Bytes sent to/from the peer on the current connection |
| BytesReceived | Bytes received to/from the peer on the current connection |
| UploadRateBytes | Average value of upload rates on the current connection, over the past 20 seconds |
| DownloadRateBytes | Average value of download rates on the current connection, over the past 20 seconds |

Starting in Windows 10, version 1803, `Get-DeliveryOptimizationPerfSnapThisMonth` returns data similar to data from `Get-DeliveryOptimizationPerfSnap` but limited to the current calendar month.

### Check and set download mode and bandwidth

The following cmdlets let you check or change the active download mode and bandwidth limits directly from PowerShell. These are useful for quick diagnostics and temporary adjustments without modifying Group Policy or MDM settings.

#### Get current settings

`Get-DODownloadMode` returns the currently active download mode as a string (for example, `Lan`, `CdnOnly`, `Group`, `Internet`, `Simple`).

```powershell
Get-DODownloadMode
```

`Get-DOPercentageMaxForegroundBandwidth` returns the current maximum foreground bandwidth percentage. Default is 90.

```powershell
Get-DOPercentageMaxForegroundBandwidth
```

`Get-DOPercentageMaxBackgroundBandwidth` returns the current maximum background bandwidth percentage. Default is 45.

```powershell
Get-DOPercentageMaxBackgroundBandwidth
```

#### Set download mode and bandwidth

Note

The following `Set-DO*` cmdlets require elevation (run as administrator). Changes made with these cmdlets may be overridden by Group Policy or MDM policy on the next policy refresh.

`Set-DODownloadMode` sets the download mode for Delivery Optimization. Accepted values are `CdnOnly`, `Lan`, and `Internet`.

```powershell
Set-DODownloadMode -downloadMode Lan
```

`Set-DOMaxBackgroundBandwidth` and `Set-DOMaxForegroundBandwidth` set the maximum background or foreground download bandwidth in KB/s. Use `-Reset` to restore default behavior (dynamic adjustment).

```powershell
Set-DOMaxBackgroundBandwidth -MaxBackgroundBandwidth 5000
Set-DOMaxForegroundBandwidth -MaxForegroundBandwidth 10000
Set-DOMaxBackgroundBandwidth -Reset
```

`Set-DOPercentageMaxBackgroundBandwidth` and `Set-DOPercentageMaxForegroundBandwidth` set the maximum bandwidth as a percentage (0–100). Use `-Reset` to restore defaults (45% background, 90% foreground).

```powershell
Set-DOPercentageMaxBackgroundBandwidth -MaxBackgroundBandwidthPercentage 30
Set-DOPercentageMaxForegroundBandwidth -MaxForegroundBandwidthPercentage 80
Set-DOPercentageMaxBackgroundBandwidth -Reset
```

### Manage the Delivery Optimization cache

**Starting in Windows 10, version 1903:**

`Set-DeliveryOptimizationStatus -ExpireOn [date time]` extends the expiration of all files in the cache. You can set the expiration immediately for all files that are in the "caching" state. For files in progress ("downloading"), the expiration is applied once the download is complete. You can set the expiration up to one year from the current date and time.

`Set-DeliveryOptimizationStatus -ExpireOn [date time] -FileID [FileID]` extends expiration for a single specific file in the cache.

You can now "pin" files to keep them persistent in the cache, only with files that are downloaded in modes 1, 2, or 3.

`Set-DeliveryOptimizationStatus -Pin [True] -File ID [FileID]` keeps a specific file in the cache such that it won't be deleted until the expiration date and time (which you set with `Set-DeliveryOptimizationStatus -ExpireOn [date time] -FileID [FileID]`). The file is also excluded from the cache quota calculation.

`Set-DeliveryOptimizationStatus -Pin [False] -File ID [FileID]` "unpins" a file, so that it will be deleted when the expiration date and time are reached. The file is included in the cache quota calculation.

`Delete-DeliveryOptimizationCache` lets you clear files from the cache and remove all persisted data related to them. You can use these options with this cmdlet:

- `-FileID` specifies a particular file to delete.
- `-IncludePinnedFiles` deletes all files that are pinned.
- `-Force` deletes the cache with no prompts.

### Work with Delivery Optimization logs

**Starting in Windows 10, version 2004:**

- `Enable-DeliveryOptimizationVerboseLogs`
- `Disable-DeliveryOptimizationVerboseLogs`
- `Get-DeliveryOptimizationLogAnalysis [ETL Logfile path] [-ListConnections]`

    Note

    The cmdlet may require several minutes to finish processing. For best results, it’s recommended to run `Get-DeliveryOptimizationLog -Flush` before executing `GetDeliveryOptimizationLogAnalysis`.

With no options, this cmdlet returns these data:

- total number of files
- number of foreground files
- minimum file size for it to be cached
- number of eligible (larger than the minimum size for peering) files
- number of files that found peers
- number of peering files (the number of files that got at least 1 byte from peers)
- overall efficiency
- efficiency in the peered files

Using the `-ListConnections` option returns these details about peers:

- destination IP address
- peer type
- status code
- bytes sent
- bytes received
- file ID

**Starting in Windows 10, version 1803:**

`Get-DeliveryOptimizationLog [-Path <etl file path, supports wildcards>] [-Flush]`

If `Path` isn't specified, this cmdlet reads all logs from the DoSvc log directory, which requires administrator permissions. If `Flush` is specified, the cmdlet stops DoSvc before reading logs.

Log entries are written to the PowerShell pipeline as objects. To dump logs to a text file, run `Get-DeliveryOptimizationLog | Set-Content <output file>` or something similar.

**Starting in Windows 10, version 1803:**

`Get-DOConfig -Verbose`

This cmdlet lists local configuration and policies that are applied to Delivery Optimization. This includes policies that are set via Group Policies or MDM Policies. Each policy is listed with the current set value and the provider of that policy. For example:

DownloadMode:Simple DownloadModeProvider:Mdm Provider

The provider is listed as "Default Provider" if it's using the Delivery Optimization platform configured default.

The cmdlet returns the following data:

- BatteryPctToSeed: Corresponds to the [DOMinBatteryPercentageAllowedToUpload](waas-delivery-optimization-reference#allow-uploads-while-the-device-is-on-battery-while-under-set-battery-level) policy.
- WorkingDirectory: The local folder containing the Delivery Optimization cache.
- MinTotalDiskSize: Corresponds to the [DOMinDiskSizeAllowedToPeer](waas-delivery-optimization-reference#minimum-disk-size-allowed-to-use-peer-caching) policy.
- MinTotalRAM: Corresponds to the [DOMinRAMAllowedToPeer](waas-delivery-optimization-reference#minimum-ram-inclusive-allowed-to-use-peer-caching) policy.
- VpnPeerCachingAllowed: Corresponds to the [DOAllowVPNPeerCaching](waas-delivery-optimization-reference#enable-peer-caching-while-the-device-connects-via-vpn) policy.
- VpnKeywords: List of keywords used to identify a VPN adapter.
- SetHoursToLimitDownloadBackground: Corresponds to the [DOSetHoursToLimitBackgroundDownloadBandwidth](waas-delivery-optimization-reference#set-business-hours-to-limit-background-download-bandwidth) policy.
- SetHoursToLimitDownloadForeground: Corresponds to the [DOSetHoursToLimitForegroundDownloadBandwidth](waas-delivery-optimization-reference#set-business-hours-to-limit-foreground-download-bandwidth) policy.
- DownloadMode: Corresponds to the [DODownloadMode](waas-delivery-optimization-reference#download-mode) policy.
- DownBackLimitBps: Corresponds to the [DOMaxBackgroundDownloadBandwidth](waas-delivery-optimization-reference#maximum-background-download-bandwidth-in-kbs) policy.
- DownloadForegroundLimitBps: Corresponds to the [DOMaxForegroundDownloadBandwidth](waas-delivery-optimization-reference#maximum-foreground-download-bandwidth-in-kbs) policy.
- DownBackLimitPct: Corresponds to the [DOPercentageMaxBackgroundBandwidth](waas-delivery-optimization-reference#maximum-background-download-bandwidth) policy.
- DownloadForegroundLimitPct: Corresponds to the [DOPercentageMaxForegroundBandwidth](waas-delivery-optimization-reference#maximum-foreground-download-bandwidth) policy.
- MaxUploadRatePct: Corresponds to the [DOMaxUploadBandwidth](waas-delivery-optimization-reference#max-upload-bandwidth) policy (deprecated in Windows 10, version 2004).
- UploadLimitMonthlyGB: Corresponds to the [DOMonthlyUploadDataCap](waas-delivery-optimization-reference#monthly-upload-data-cap) policy.

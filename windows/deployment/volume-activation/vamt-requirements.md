---
source: https://learn.microsoft.com/windows/deployment/volume-activation/vamt-requirements
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UUaJ6BjoLUQ38bheOUVVMTIvdWU="
last_modified: Sat, 05 Dec 2026 09:00:33 GMT
learn_updated_at: 2026-11-18T15:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/volume-activation/vamt-requirements
sha256: 6ace87e9af44f4885ecb952edd13f0b203d6be6b3a8d1f389274843d13b464b3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# VAMT requirements

This article includes info about the product key and system requirements for Volume Activation Management Tool (VAMT).

## Product key requirements

The VAMT can be used to perform activations using any of the following types of product keys.

| Product key type | Where to obtain |
| --- | --- |
| - Multiple Activation Key (MAK)<br>- Key Management Service (KMS) host key (CSVLK)<br>- KMS client setup keys (GVLK) | Volume licensing keys can only be obtained with a signed contract from Microsoft. For more information, see the [Microsoft Volume Licensing portal](https://admin.microsoft.com/adminportal/home#/subscriptions/vlnew). |
| Retail product keys | Obtained at time of product purchase. |

## System requirements

The following table lists the system requirements for the VAMT host computer:

| Item | Minimum system requirement |
| --- | --- |
| Computer and Processor | 1 GHz x86 or x64 processor |
| Memory | 1 GB RAM for x86 or 2 GB RAM for x64 |
| Hard Disk | 16 GB available hard disk space for x86 or 20 GB for x64 |
| External Drive | Removable media (Optional) |
| Display | 1024x768 or higher resolution monitor |
| Network | Connectivity to remote computers via Windows Management Instrumentation (TCP/IP) and Microsoft Activation Web Service on the internet via HTTPS |
| Operating System | Currently supported versions of [Windows client](/en-us/windows/release-health/supported-versions-windows-client) and [Windows Server](/en-us/windows/release-health/windows-server-release-info). |
| Additional Requirements | - Connection to an SQL Server database. For more info, see [Install VAMT](install-vamt).<br>- PowerShell, which is included with all currently supported versions of Windows. |

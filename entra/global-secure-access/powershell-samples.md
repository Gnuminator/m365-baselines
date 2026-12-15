---
source: https://learn.microsoft.com/entra/global-secure-access/powershell-samples
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "h0Fi8pCJKqhizET0Nckpr5gBHPY="
last_modified: Sat, 05 Dec 2026 09:50:50 GMT
learn_updated_at: 2026-06-25T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/powershell-samples
sha256: 73929db4246e8b8d7f329606493ce68e978cd436653e45cf567a7222ae7f74d3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# PowerShell samples for Global Secure Access - Global Secure Access

## Overview

These sample scripts provide guidance on common Global Secure Access tasks using PowerShell. Most samples require the [Microsoft Graph Beta PowerShell module](/en-us/powershell/microsoftgraph/installation) 2.10 or newer, unless otherwise noted.

The samples are grouped by scenario.

## Connector setup

| Sample | Description |
| --- | --- |
| [Get token for connector](scripts/powershell-get-token) | Get the auth token for registering your Microsoft Entra private network connector through Azure, AWS, or GCP Marketplaces. |

## Client deployment

| Sample | Description |
| --- | --- |
| [Install the Global Secure Access Windows client as a proof of concept](scripts/powershell-windows-client-install-proof-of-concept) | Automate installation of the Global Secure Access Windows client and apply essential registry configurations for proof-of-concept deployments. |

## Traffic forwarding and bypass

| Sample | Description |
| --- | --- |
| [Add a custom bypass rule to Internet Access](scripts/powershell-bypass-script) | Programmatically add a custom bypass rule to the Microsoft Entra Internet Access forwarding policy to bypass specified domains or IPs. |
| [Add Intune device compliance bypasses to Internet Access](scripts/powershell-add-internet-access-device-compliance-bypasses) | Add Intune-related network endpoints to the Internet Access custom bypass policy to mitigate device compliance issues. |

## Break glass

| Sample | Description |
| --- | --- |
| [Disable traffic forwarding and Compliant Network policies (break glass)](scripts/powershell-break-glass) | Quickly disable traffic forwarding profiles and switch Conditional Access policies that use the Compliant Network condition into Report-Only mode during an outage. |
| [Restore Compliant Network requirement after break glass](scripts/powershell-break-glass-recovery) | Re-enable the forwarding profiles and Conditional Access policies that were disabled by the break glass script after an outage is resolved. |

## TLS inspection certificates

| Sample | Description |
| --- | --- |
| [Create and sign TLS certificates using Active Directory Certificate Services](scripts/powershell-active-directory-certificate-service) | Generate a certificate signing request through the TLS inspection Graph API, sign it with ADCS, and upload the certificate and chain to TLS inspection settings. |
| [Create and sign TLS certificates using OpenSSL](scripts/powershell-open-secure-sockets-layer) | Generate a certificate signing request through the TLS inspection Graph API, sign it with a self-signed root CA created by OpenSSL, and upload the certificate and chain to TLS inspection settings. |

## Operations monitoring

| Sample | Description |
| --- | --- |
| [Shared helper functions for operations scripts](scripts/powershell-global-secure-access-operations-helpers) | Use shared authentication, Log Analytics token, and alert email helper functions for operations automation scripts. |
| [Verify configuration backup compliance](scripts/powershell-test-backup-compliance) | Check recent Azure Automation jobs for your Global Secure Access configuration backup runbook and alert when backups fail or miss a scheduled run. |
| [Check role assignment reviews](scripts/powershell-test-role-based-access-control-hygiene) | Query Global Secure Access-related role assignments and identify administrator accounts that need quarterly review. |
| [Calculate alert noise ratio](scripts/powershell-test-alert-noise-ratio) | Calculate the Microsoft Sentinel alert noise ratio for Global Secure Access detections and identify noisy analytics rules. |

## Recovery

| Sample | Description |
| --- | --- |
| [List Microsoft Entra snapshots](scripts/powershell-get-entra-snapshot) | List Microsoft Entra Backup and Recovery snapshots for the tenant and identify the latest available snapshot. |
| [Preview Microsoft Entra recovery](scripts/powershell-start-entra-recovery-preview) | Create a non-destructive recovery preview job scoped to directory objects that affect Global Secure Access. |
| [Run Microsoft Entra recovery](scripts/powershell-invoke-entra-recovery) | Run a Microsoft Entra recovery job after reviewing and approving the matching preview job. |

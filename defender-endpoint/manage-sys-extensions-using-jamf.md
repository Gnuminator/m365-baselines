---
source: https://learn.microsoft.com/defender-endpoint/manage-sys-extensions-using-jamf
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "wDGAC5BXrrU68lixJ/CiXRlXMzE="
last_modified: Mon, 14 Dec 2026 13:39:09 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/manage-sys-extensions-using-jamf
sha256: a3265cb92de03a039c1f7b7f5758a19d3c11c7954bf1caecf53915e23871e60e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Microsoft Defender for Endpoint system extensions using Jamf Pro - Microsoft Defender for Endpoint

Microsoft Defender for Endpoint on macOS requires configuration profiles for Full Disk Access, system extensions, and the network extension. Use the Microsoft-maintained profiles and current Jamf Pro upload procedure instead of manually recreating the payloads.

Jamf Pro is a separate product that isn't part of Defender for Endpoint and isn't included with Defender for Endpoint subscriptions. To use these procedures, your organization needs a separate Jamf Pro subscription. For product and subscription information, see [Jamf Pro](https://www.jamf.com/products/jamf-pro/). If your organization doesn't use Jamf Pro, you can [deploy Defender for Endpoint with Microsoft Intune](mac-install-with-intune) or [use another mobile device management (MDM) solution](mac-install-with-other-mdm).

Important

Microsoft provides information about Jamf Pro to support integration scenarios but doesn't provide troubleshooting support for this third-party product. For issues specific to Jamf Pro, contact Jamf support.

## Prerequisites

Before you configure the required profiles, review the [Defender for Endpoint on macOS prerequisites](microsoft-defender-endpoint-mac-prerequisites). Verify that your Jamf Pro account can upload and scope computer configuration profiles.

## Configure system extensions in Jamf Pro

The maintained Jamf Pro deployment article contains the current profile downloads, Defender-specific identifiers, and Jamf documentation links.

### Grant Full Disk Access

Follow [Step 6: Grant Full Disk Access to Microsoft Defender for Endpoint](mac-jamfpro-policies#step-6-grant-full-disk-access-to-microsoft-defender-for-endpoint). The current profile grants access to all required Defender components, including `com.microsoft.dlp.daemon`.

### Approve system extensions

Follow [Step 7: Approve system extensions for Microsoft Defender for Endpoint](mac-jamfpro-policies#step-7-approve-system-extensions-for-microsoft-defender-for-endpoint). The profile approves the endpoint security and network system extensions using Microsoft Team ID `UBF8T346G9`.

### Configure the network extension

Follow [Step 8: Configure the network extension](mac-jamfpro-policies#step-8-configure-network-extension). Use the current Microsoft-maintained `netfilter.mobileconfig` profile and the current Jamf Pro configuration-profile upload instructions linked from that section.

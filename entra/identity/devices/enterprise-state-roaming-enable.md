---
source: https://learn.microsoft.com/entra/identity/devices/enterprise-state-roaming-enable
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "M79k5I+Qaq62tUNbHdZUgcANp5w="
last_modified: Sat, 05 Dec 2026 09:53:22 GMT
learn_updated_at: 2026-09-14T22:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/devices/enterprise-state-roaming-enable
sha256: 0b4f26ff908d94b8336a50cda98077add5aa0fc85e02209771f4154033f174b4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Migrate Microsoft Entra Enterprise State Roaming - Microsoft Entra ID

Enterprise State Roaming (ESR) lets users sync supported Windows settings across devices associated with their Microsoft Entra ID account. ESR management moved from the Microsoft Entra admin center to Windows settings backup and restore in July 2026. IT administrators now configure backup policies by using Microsoft Intune, another mobile device management (MDM) provider, or Group Policy.

The set of ESR settings remains unchanged. Only the management experience has changed. For the current list of supported settings, see the [Enterprise State Roaming settings catalog](/en-us/windows/configuration/windows-backup/catalog-esr).

ESR is separate from [consumer settings sync](https://go.microsoft.com/fwlink/?linkid=2015135), which uses a personal Microsoft account. Before July 2026, a [Global Administrator](../role-based-access-control/permissions-reference#global-administrator) could configure ESR through [device settings](manage-device-identities) in the [Microsoft Entra admin center](https://entra.microsoft.com). That portal management option is no longer available.

Important

You can no longer manage ESR through the Microsoft Entra admin center. Configure Windows settings backup and restore policies to continue roaming supported settings. If you take no action, Windows honors existing ESR and Group Policy or MDM roaming controls for one year and prioritizes Group Policy or MDM. After that period, ESR no longer works until you configure Windows settings backup and restore policies.

## Migrate Enterprise State Roaming management

To migrate ESR management, follow these steps:

1. Review your current use of ESR and identify the users and devices that need settings backup and roaming.
2. Confirm that your devices meet the backup requirements and that users have an eligible license. For current requirements and licensing information, see [Windows settings backup and restore](/en-us/windows/configuration/windows-backup/), the [Enterprise State Roaming settings catalog](/en-us/windows/configuration/windows-backup/catalog-esr), and the [Microsoft Entra product page](https://azure.microsoft.com/services/active-directory).
3. Configure the **Enable Windows Backup** policy by using Microsoft Intune, the Policy configuration service provider (CSP), or Group Policy.
4. Assign the policy to the users or devices that need settings backup and roaming.
5. Verify that the policy applies successfully.

Note

Configure Windows settings backup and restore by using either Group Policy or CSP. Don't combine both policy sources because conflicting settings can cause unexpected results.

For information about the legacy controls that limit which settings sync, see [Group Policy and MDM settings for settings sync](enterprise-state-roaming-group-policy-settings).

Backup is supported for eligible Microsoft Entra joined and [Microsoft Entra hybrid joined](hybrid-join-plan) devices. For current operating system versions and build requirements, see [Windows settings backup and restore system requirements](/en-us/windows/configuration/windows-backup/#system-requirements).

Microsoft Edge sync is managed separately from ESR. For more information, see [Microsoft Edge Sync](/en-us/deployedge/microsoft-edge-enterprise-sync). For legacy ESR diagnostics, see [Troubleshoot Enterprise State Roaming](enterprise-state-roaming-troubleshooting).

## Data storage and retention

Windows settings backup and restore treats user-specific settings as personal data and stores the data in the tenant's region. In the public cloud, the country or region selected when the tenant is created maps to a geographic location in Exchange Online.

By default, data is retained while it's associated with an active account and device. For current information about storage, encryption, compliance, and retention, see the [Windows settings backup and restore FAQ](/en-us/windows/configuration/windows-backup/faq#data-storage-and-retention). For legacy ESR-specific questions, see the [Settings and data roaming FAQ](enterprise-state-roaming-faqs). For general information about cloud locations, see [Azure regions](https://azure.microsoft.com/regions/). If you need help determining a data location, review [Azure support options](https://azure.microsoft.com/support/options/) or contact [Azure support](https://azure.microsoft.com/support/).

---
source: https://learn.microsoft.com/windows-365/link/requirements
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "y1zsXPQ3EMHlsQc7PoYmsIzqY2I="
last_modified: Fri, 04 Dec 2026 14:19:44 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/requirements
sha256: 2f230dd57a8959998c9b2324cab9a1d3af76aaebb9d34113061ced92ccd542e3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Requirements for Windows 365 Link

The following lists the requirements to deploy and manage Windows 365 Link devices using Intune.

## Licensing

Windows 365 Link works with Windows 365 Enterprise/Windows 365 Flex and Windows 365 Business (Note: Windows 365 Link requires Intune). For more information, see [Windows 365 plans and pricing](https://www.microsoft.com/windows-365/enterprise/all-pricing?rtc=1).

If you are GCC customer, Windows 365 Link supports connectivity to Windows 365 Government Cloud PCs in GCC and GCCH environments, and Windows 365 Enterprise/Windows 365 Flex for FEDRamp GCC, to learn more go here [What is Windows 365 Government?](/en-us/windows-365/enterprise/introduction-windows-365-government).

## Microsoft Entra ID requirements

Windows 365 Link devices must be [Microsoft Entra joined](/en-us/entra/identity/devices/concept-directory-join).

The user who joins the device to Microsoft Entra ID must have permissions to join devices to Microsoft Entra ID.

Windows 365 Link devices can be used to connect to Cloud PCs that are either Entra joined or Entra hybrid joined.

Windows 365 Link devices use [automatic enrollment](/en-us/mem/intune/enrollment/windows-enroll) in Intune for management by the organization. To use this feature, the user who Entra joins the device must have a Microsoft Entra ID Premium license.

For more information, see [Join Windows 365 Link to Microsoft Entra](join-microsoft-entra).

## Microsoft Intune requirements

Windows 365 Link devices enroll for management with Intune during the Out of Box Experience (OOBE). The user performing enrollment must have permission to enroll the devices and comply with any defined Enrollment restrictions.

Optionally, Windows 365 Link devices can be used with the Intune corporate identifier enrollment feature to preupload the serial number, manufacturer, model to ensure only trusted devices go through enrollment.

For more information, see [Automatically enroll Windows 365 Link in Intune](intune-automatic-enrollment).

## Windows 365 SSO requirements

Windows 365 Link devices can only be used to connect to Windows 365 Cloud PCs that have Entra ID single sign-on (SSO) enabled. If SSO isn't enabled on the Cloud PC, the user:

- Gets an error that their Cloud PC doesn't support Entra ID single sign-on
- Can't connect to their Cloud PC.

To [configure SSO](../enterprise/configure-single-sign-on), use either of the following options:

- Edit an existing provisioning Policy to enable SSO, then apply the change to all Cloud PCs that are associated with the policy.
- Provision new Cloud PCs using a provisioning profile with SSO enabled.

After SSO is enabled, Windows 365 Link devices can be used to connect to those Cloud PCs. For more information, see [Configure single sign-on for Windows 365 using Microsoft Entra authentication](../enterprise/configure-single-sign-on).

## Suppress single sign-on consent prompts for Windows 365 Link

Note

With the release of Windows 365 Link December Quality Update version 26100.7462, users can now be presented with user consent prompts allowing SSO connection when needed. The steps below can still be taken to suppress the need for the consent prompt in general even if all Windows 365 Link devices in your environment are at version 26100.7462 or greater.

As part of [setting up your organization's environment to support Windows 365 Link devices](deployment-overview), you should consider suppressing single sign-on consent prompts for your Windows 365 Link devices. The Windows 365 Link connection experience doesn’t currently support interacting with the SSO consent prompt.

When connecting to a Cloud PC for the first time after single sign-on (SSO) is enabled, users are prompted for consent to allow the connection. They're also prompted every 30 days or after a Cloud PC is reprovisioned. If a connection to a Cloud PC requires SSO consent, the Windows 365 Link connection fails. This failure necessitates that the user first connects to the Cloud PC from another device or web browser and grant SSO consent before attempting to connect from a Windows 365 Link device again.

To avoid this experience, you must suppress the SSO consent prompt by configuring a property on the SSO service principals in Entra ID.

To suppress the SSO consent prompt, follow these steps:

1. [Create a dynamic device group for all Cloud PCs](../enterprise/create-dynamic-device-group-all-cloudpcs#create-a-dynamic-device-group-for-all-cloud-pcs).
2. [Enable Entra authentication for Direct Stream (DS) on the SSO service principal](/en-us/azure/virtual-desktop/configure-single-sign-on#enable-microsoft-entra-authentication-for-rdp).
3. [Add the group of Cloud PCs to the Service Principal target](/en-us/azure/virtual-desktop/configure-single-sign-on#hide-the-consent-prompt-dialog).

After the Cloud PCs are in the target group, the users aren't prompted to consent to use SSO.

### Conditional Access

If you're using Conditional Access to protect access to Cloud PC, make sure to include the SSO Cloud App resource in the target resources of those Conditional Access policies.

Also consider suppressing the SSO Consent Prompt by configuring the SSO on service principals.

## Microsoft Teams requirements

Windows 365 Link devices can only use the Virtualized Desktop Infrastructure (VDI) solution for Teams (VDI 2.0) for media optimizations. These optimizations are preinstalled as part of the Windows 365 Link's operating system. Check the Microsoft Teams PowerShell policy for optimization to ensure that the users signing in to Windows 365 Link devices are in scope for the new VDI policy. For more information, see [New VDI solution for Teams](/en-us/MicrosoftTeams/vdi-2).

## Network Requirements

Windows 365 Link devices have the same network requirements as [Azure Virtual Desktop end user devices](/en-us/azure/virtual-desktop/required-fqdn-endpoint?tabs=azure#end-user-devices).

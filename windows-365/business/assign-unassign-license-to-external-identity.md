---
source: https://learn.microsoft.com/windows-365/business/assign-unassign-license-to-external-identity
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "6tmnr2wEGTGRUy6+M6fnYh0CxXY="
last_modified: Sat, 05 Dec 2026 08:15:51 GMT
learn_updated_at: 2025-09-30T17:42:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/business/assign-unassign-license-to-external-identity
sha256: 97a5b97ed31dceef0a9de23fd3a47592aca5034b68f1e13bb498feeb62828215
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Assign or unassign a license to a guest in Windows 365 Business

An [external identity](/en-us/entra/external-id/identity-providers) is a user you invite into your Microsoft Entra tenant.

## Prerequisites

There are several prerequisites when providing a Cloud PC to a guest:

- Requirements
    - **Cloud PC operating system**: The Cloud PC must be running Windows 11 Enterprise with the [2025-09 Cumulative Updates for Windows 11, version 24H2 (KB5065789)](https://aka.ms/Windows24H29DUpdate) or later installed.
    - **Single sign-on**: You must [Configure single sign-on](configure-single-sign-on) for the user's Cloud PC.
    - **Windows App client**: The guest must connect from the Windows App on Windows or a web browser.
- Limitations
    - **Intune device configuration policies**: If you use Intune to manage your Cloud PCs, device configuration policies assigned to the external identity won't be applied to the user's Cloud PC. Instead, assign device configuration policies to the device.
    - **Token protection**: Microsoft Entra has certain [limitations for token protection for external identities](/en-us/entra/identity/conditional-access/concept-token-protection#known-limitations). Learn more about [Windows App support for token protection by platform](/en-us/windows-app/compare-platforms-features?pivots=windows-365#security).

## Assign or unassign licenses

Follow the same steps as described to [Assign or unassign a license](assign-unassign-license) to the guest.

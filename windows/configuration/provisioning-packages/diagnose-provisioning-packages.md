---
source: https://learn.microsoft.com/windows/configuration/provisioning-packages/diagnose-provisioning-packages
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "rYPV2ddYhnlXQV3GhT+G7vqFhZ8="
last_modified: Sat, 05 Dec 2026 08:59:32 GMT
learn_updated_at: 2024-07-09T22:51:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/provisioning-packages/diagnose-provisioning-packages
sha256: c28cd8b3b2239a977a27918232c8bc5e67b5dca000134bbdfe7b20bda02ebc2f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Diagnose Provisioning Packages

This article helps diagnose common issues with applying provisioning packages. You can use the [MdmDiagnosticsTool](/en-us/windows/client-management/diagnose-mdm-failures-in-windows-10) to diagnose general provisioning failures.

## Unable to apply power settings

When you apply a provisioning package (PPKG) containing power settings, elevated permissions are required. Because elevated permissions are required, power settings applied using the user context after the [initial setup](/en-us/windows/configuration/provisioning-packages/provisioning-apply-package#after-initial-setup) results in the error `STATUS_PRIVILEGE_NOT_HELD (HRESULT=0xc0000061)` because an incorrect security context was used.

To apply the power settings successfully with the [correct security context](/en-us/windows/win32/services/localsystem-account), place the PPKG in `%WINDIR%/Provisioning/Packages` directory, and reboot the device. For more information, see [Configure power settings](/en-us/windows-hardware/customize/power-settings/configure-power-settings).

## Unable to perform bulk enrollment in Microsoft Entra ID

When you [enroll devices into Microsoft Entra ID using provisioning packages](https://techcommunity.microsoft.com/t5/intune-customer-success/bulk-join-a-windows-device-to-azure-ad-and-microsoft-endpoint/ba-p/2381400), the bulk token request is rejected, if the user requesting a bulk token isn't authorized to grant application consent. For more information, see [Configure how users consent to applications](/en-us/azure/active-directory/manage-apps/configure-user-consent).

Note

When obtaining the bulk token, you should select "No, sign in to this app only" when prompted for authentication. If you select "OK" instead without also selecting "Allow my organization to manage my device", the bulk token request might be rejected.

## Unable to apply a multivariant provisioning package

When you apply a [multivariant package](/en-us/windows/configuration/provisioning-packages/provisioning-multivariant), it might be difficult to diagnose why a certain target didn't get applied. There may be improperly authored conditions that didn't evaluate as expected.

Starting in Windows 11, version 22H2, [MdmDiagnosticsTool](/en-us/windows/client-management/diagnose-mdm-failures-in-windows-10) includes multivariant condition values to diagnose problems with multivariant packages to determine why the package wasn't applied.

You can use the following PowerShell example to review the multivariant conditions in the `MDMDiagReport.xml` report:

```powershell
([XML](Get-Content MDMDiagReport.xml)).SelectNodes('//Multivariant') | Select -ExpandProperty Condition
```

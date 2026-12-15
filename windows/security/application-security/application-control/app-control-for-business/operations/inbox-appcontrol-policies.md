---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/operations/inbox-appcontrol-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YO2aCYPcwqjoM/pv1f1q+nZGgIA="
last_modified: Fri, 04 Dec 2026 02:55:31 GMT
learn_updated_at: 2026-11-17T12:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/operations/inbox-appcontrol-policies
sha256: f9ba4a0d5702eb79a0b3b58f8049dbf4bcf45de60f9ba19774cb2a1ba84c1522
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Inbox App Control policies

Note

Some capabilities of App Control for Business are only available on specific Windows versions. Learn more about [App Control feature availability](../feature-availability).

This article describes the App Control for Business policies that ship inbox with Windows. Windows manages these policies as operating-system components, independently of policies that your organization deploys. Their presence and activation depend on the Windows version, edition, installed updates, and enabled features. Not every policy is active on every device.

Important

Don't modify, replace, or remove Windows-managed inbox policies using the procedures for organization-deployed App Control policies. Don't delete their files, change file ownership or permissions, or disable security protections to bypass a failed removal. These actions can weaken security or prevent Windows from starting.

To configure an associated Windows feature, use that feature's documented settings instead. Use feature-specific recovery instructions only when they explicitly apply to your situation.

## Identify Windows-managed policies

Use [CiTool](citool-commands) to list policies, including policies that aren't currently active:

```powershell
CiTool.exe -lp -json
```

In the JSON output, `IsSystemPolicy: true` identifies a policy that Microsoft manages as part of Windows. The corresponding text-output label is **Platform Policy**. Exclude these policies from removal scripts regardless of whether they're signed, on disk, or currently enforced. Don't use this article's list as a hard-coded exclusion list: Windows updates can introduce additional policies.

On devices without CiTool, use the [ApplicationControl CSP's IsSystemPolicy property](/en-us/windows/client-management/mdm/applicationcontrol-csp#policiespolicy-guidpolicyinfoissystempolicy) through your management solution to identify Windows-managed policies. You can also check the **CodeIntegrity - Operational** event log for event 3099 to identify policy activation. A policy activation event doesn't by itself establish ownership or permission to remove a policy.

If a Windows-managed policy blocks a driver or application, review the Code Integrity events and work with the software or hardware vendor to obtain a compatible update. An access-denied error when attempting to remove a Windows-managed policy isn't a reason to bypass its protections.

## Inbox App Control policies

| Policy Name | Policy ID | Policy Type | Description |
| --- | --- | --- | --- |
| **Microsoft Windows Cross Certificates for Code Integrity Exceptions Policy** | {8F9CB695-5D48-48D6-A329-7202B44607E3} | Kernel-only base policy | This Windows-managed policy enforces kernel-driver signing requirements with exceptions for permitted cross-signed drivers. Windows controls its activation. Don't attempt to remove it to resolve a driver compatibility issue. |
| **Microsoft Windows Cross Certificates for Code Integrity Exceptions Audit Policy** | {784C4414-79F4-4C32-A6A5-F0FB42A51D0D} | Kernel-only base policy (audit) | This is the evaluation/audit variant of the cross-certificate exceptions policy. It has a separate policy ID from the enforcement policy. Windows manages its activation and lifecycle. |
| **Microsoft Windows SKU SI Policy** | {976D12C8-CB9F-4730-BE52-54600843238E} | Base policy | This Microsoft-signed revocation policy uses `SkuSiPolicy.p7b`. For applicability, deployment requirements, and recovery instructions for VBS rollback protection, see [KB5042562](https://support.microsoft.com/help/5042562). Don't use general App Control removal scripts to remove this policy. |
| **Microsoft Windows Virtualization Based Security Policy** | {A072029F-588B-4B5E-B7F9-05AAD67DF687} | VBS anti-rollback policy | This Windows-managed policy supports protection against rollback of virtualization-based security (VBS) components. Its policy file is `%windir%\System32\CodeIntegrity\VbsSiPolicy.p7b`. Windows services this policy through Windows updates; it isn't an organization-deployed policy. |
| **Microsoft Windows Endpoint Security Policy** | {60FD87F8-4593-44A0-91B0-2E0DA022F248} | Base policy | This signed Windows-managed policy appears in CiTool with **Platform Policy: true**. Don't modify or remove it using the procedures for organization-deployed App Control policies. |
| **Microsoft Windows Driver Policy** | {d2bda982-ccf6-4344-ac5b-0b44427b6816} | Kernel-only Base policy | This policy blocks known [vulnerable or malicious kernel drivers](../design/microsoft-recommended-driver-block-rules). It's active by default on Windows 11 22H2, [Windows in S mode](https://support.microsoft.com/windows/windows-10-and-windows-11-in-s-mode-faq-851057d6-1ee9-b9e5-c30b-93baebeebc85), [Windows 11 SE](/en-us/education/windows/windows-11-se-overview), and anywhere [memory integrity](https://support.microsoft.com/windows/core-isolation-e30ed737-17d8-42f3-a2a9-87521df09b78) (also known as hypervisor-protected code integrity (HVCI)) is on. Its policy binary file is found at `%windir%\System32\CodeIntegrity\driversipolicy.p7b` and in the EFI system partition at `<EFI System Partition>\Microsoft\Boot\driversipolicy.p7b`. |
| **Windows10S\_Lockdown\_Policy\_Supplementable** | {5951a96a-e0b5-4d3d-8fb8-3e5b61030784} | Base policy | This policy is active on devices running [Windows in S mode](https://support.microsoft.com/windows/windows-10-and-windows-11-in-s-mode-faq-851057d6-1ee9-b9e5-c30b-93baebeebc85). Its policy binary file is found in the EFI system partition at `<EFI System Partition>\Microsoft\Boot\winsipolicy.p7b`. |
| **WindowsE\_Lockdown\_Policy** | {82443e1e-8a39-4b4a-96a8-f40ddc00b9f3} | Base policy | This policy is active on devices running [Windows 11 SE](/en-us/education/windows/windows-11-se-overview). Its policy binary file is found in the EFI system partition at `<EFI System Partition>\Microsoft\Boot\CIPolicies\Active\{82443e1e-8a39-4b4a-96a8-f40ddc00b9f3}.cip`. |
| **WindowsE\_Lockdown\_Flight\_Policy\_Supplemental** | {5dac656c-21ad-4a02-ab49-649917162e70} | Supplemental policy | This policy is active on devices running [Windows 11 SE](/en-us/education/windows/windows-11-se-overview) that are enrolled in the [Windows Insider](https://insider.windows.com) program. Its policy binary file is found in the EFI system partition at `<EFI System Partition>\Microsoft\Boot\CIPolicies\Active\{5dac656c-21ad-4a02-ab49-649917162e70}.cip`. |
| **WindowsE\_Lockdown\_Test\_Policy\_Supplemental** | {CDD5CB55-DB68-4D71-AA38-3DF2B6473A52} | Supplemental policy | This policy is active on devices running [Windows 11 SE](/en-us/education/windows/windows-11-se-overview) with Secure Boot disabled and TESTSIGNING on. Its policy binary file is found in the EFI system partition at `<EFI System Partition>\Microsoft\Boot\CIPolicies\Active\{CDD5CB55-DB68-4D71-AA38-3DF2B6473A52}.cip`. |
| **VerifiedAndReputableDesktop** | {0283ac0f-fff1-49ae-ada1-8a933130cad6} | Base policy | This policy is active on devices running Windows 11 with [Smart App Control](https://support.microsoft.com/topic/what-is-smart-app-control-285ea03d-fa88-4d56-882e-6698afdb7003) turned on. Its policy binary file is found at `%windir%\System32\CodeIntegrity\CIPolicies\Active\{0283ac0f-fff1-49ae-ada1-8a933130cad6}.cip`. |
| **VerifiedAndReputableDesktopFlightSupplemental** | {1678656c-05ef-481f-bc5b-ebd8c991502d} | Supplemental policy | This policy is active on devices running Windows 11 with [Smart App Control](https://support.microsoft.com/topic/what-is-smart-app-control-285ea03d-fa88-4d56-882e-6698afdb7003) turned on and enrolled in the [Windows Insider](https://insider.windows.com) program. Its policy binary file is found at `%windir%\System32\CodeIntegrity\CIPolicies\Active\{1678656c-05ef-481f-bc5b-ebd8c991502d}.cip`. |
| **VerifiedAndReputableDesktopTestSupplemental** | {0939ED82-BFD5-4D32-B58E-D31D3C49715A} | Supplemental policy | This policy is active on devices running Windows 11 with [Smart App Control](https://support.microsoft.com/topic/what-is-smart-app-control-285ea03d-fa88-4d56-882e-6698afdb7003) turned on and with Secure Boot disabled and TESTSIGNING on. Its policy binary file is found at `%windir%\System32\CodeIntegrity\CIPolicies\Active\{0939ED82-BFD5-4D32-B58E-D31D3C49715A}.cip`. |
| **VerifiedAndReputableDesktopEvaluation** | {1283ac0f-fff1-49ae-ada1-8a933130cad6} | Base policy | This policy is active on devices running Windows 11 with [Smart App Control](https://support.microsoft.com/topic/what-is-smart-app-control-285ea03d-fa88-4d56-882e-6698afdb7003) in *evaluation mode*. Its policy binary file is found at `%windir%\System32\CodeIntegrity\CIPolicies\Active\{1283ac0f-fff1-49ae-ada1-8a933130cad6}.cip`. |
| **VerifiedAndReputableDesktopEvaluationFlightSupplemental** | {2678656c-05ef-481f-bc5b-ebd8c991502d} | Supplemental policy | This policy is active on devices running Windows 11 with [Smart App Control](https://support.microsoft.com/topic/what-is-smart-app-control-285ea03d-fa88-4d56-882e-6698afdb7003) in *evaluation mode* and enrolled in the [Windows Insider](https://insider.windows.com) program. Its policy binary file is found at `%windir%\System32\CodeIntegrity\CIPolicies\Active\{2678656c-05ef-481f-bc5b-ebd8c991502d}.cip`. |
| **VerifiedAndReputableDesktopEvaluationTestSupplemental** | {1939ED82-BFD5-4D32-B58E-D31D3C49715A} | Supplemental policy | This policy is active on devices running Windows 11 with [Smart App Control](https://support.microsoft.com/topic/what-is-smart-app-control-285ea03d-fa88-4d56-882e-6698afdb7003) in *evaluation mode* and with Secure Boot disabled and TESTSIGNING on. Its policy binary file is found at `%windir%\System32\CodeIntegrity\CIPolicies\Active\{1939ED82-BFD5-4D32-B58E-D31D3C49715A}.cip`. |

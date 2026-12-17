---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/feature-availability
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xDsxS0k+S3RNrauFTGtpN2cc/9w="
last_modified: Fri, 04 Dec 2026 02:33:02 GMT
learn_updated_at: 2026-04-28T18:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/feature-availability
sha256: d08b08cd508d8c9d629d5816727a1604939b4520ccb61b534b170459a52c3429
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# App Control for Business feature availability

Note

Some capabilities of App Control for Business are only available on specific Windows versions. To learn more, review the following table.

| Capability | App Control for Business | AppLocker |
| --- | --- | --- |
| Platform support | Available on Windows 10, Windows 11, and Windows Server 2016 or later. | Available on Windows 8 or later. |
| Edition availability | Available on Windows 10, Windows 11, and Windows Server 2016 or later.  App Control PowerShell cmdlets aren't available on Home edition, but policies are effective on all editions. | Policies are supported on all editions Windows 10 version 2004 and newer with [KB 5024351](https://support.microsoft.com/help/5024351). Windows versions older than version 2004, including Windows Server 2019:<br>- Policies deployed through GP are only supported on Enterprise and Server editions.<br>- Policies deployed through MDM are supported on all editions. |
| Management solutions | - [Intune](deployment/deploy-appcontrol-policies-using-intune)<br>- [Microsoft Configuration Manager](/en-us/configmgr/protect/deploy-use/use-device-guard-with-configuration-manager) (limited built-in policies or custom policy deployment via software distribution)<br>- [Group policy](deployment/deploy-appcontrol-policies-using-group-policy)<br>- [Script](deployment/deploy-appcontrol-policies-with-script) | - [Intune](/en-us/windows/client-management/mdm/applocker-csp) (custom policy deployment via OMA-URI only)<br>- Configuration Manager (custom policy deployment via software distribution only)<br>- [Group Policy](applocker/determine-group-policy-structure-and-rule-enforcement)<br>- PowerShell |
| Per-user and Per-user group rules | Not available (policies are device-wide). | Available on Windows 8+. |
| Kernel mode policies | Available on Windows 10, Windows 11, and Windows Server 2016 or later. | Not available. |
| [Rule option 11 - Disabled:Script Enforcement](design/script-enforcement) | Available on all versions of Windows 10 except 1607 LTSB, Windows 11, and Windows Server 2019 and above. **Disabled:Script Enforcement** isn't supported on **Windows Server 2016** or on **Windows 10 1607 LTSB** and shouldn't be used on those platforms. Doing so results in unexpected script enforcement behaviors. | MSI and Script rule collection is separately configurable. |
| [Per-app rules](design/use-appcontrol-policy-to-control-specific-plug-ins-add-ins-and-modules) | Available on Windows 10, Windows 11, and Windows Server 2019 or later. | Not available. |
| [Managed Installer (MI)](design/configure-authorized-apps-deployed-with-a-managed-installer) | Available on Windows 10, Windows 11, and Windows Server 2019 or later. | Not available. |
| [Reputation-Based intelligence](design/use-appcontrol-with-intelligent-security-graph) | Available on Windows 10, Windows 11, and Windows Server 2019 or later. | Not available. |
| [Multiple policy support](design/deploy-multiple-appcontrol-policies) | Available on Windows 10, version 1903 and above, Windows 11, and Windows Server 2022. | Not available. |
| [Path-based rules](design/select-types-of-rules-to-create) | Available on Windows 10, version 1903 and above, Windows 11, and Windows Server 2022 or later. Exclusions aren't supported. Runtime user-writeability checks enforced by default. | Available on Windows 8+. Exclusions are supported. No runtime user-writeability check. |
| [COM object allowlisting](design/allow-com-object-registration-in-appcontrol-policy) | Available on Windows 10, Windows 11, and Windows Server 2019 or later. | Not available. |
| [Packaged app rules](design/manage-packaged-apps-with-appcontrol) | Available on Windows 10, Windows 11, and Windows Server 2019 or later. | Available on Windows 8+. |
| Enforceable file types | - Driver files: .sys<br>- Executable files: .exe and .com<br>- DLLs: .dll, .rll and .ocx<br>- Windows Installer files: .msi, .mst, and .msp<br>- Scripts: .ps1, .vbs, and .js<br>- Packaged apps and packaged app installers: .appx | - Executable files: .exe and .com<br>- [Optional] DLLs: .dll, .rll and .ocx<br>- Windows Installer files: .msi, .mst, and .msp<br>- Scripts: .ps1, .bat, .cmd, .vbs, and .js<br>- Packaged apps and packaged app installers: .appx |
| [Application ID (AppId) Tagging](appidtagging/appcontrol-appid-tagging-guide) | Available on Windows 10, version 20H1 and later, and Windows 11. | Not available. |
| [Custom Kernel Signers](design/custom-kernel-signers) | Available on Windows 11, version 24H2 and later. | Not available. |

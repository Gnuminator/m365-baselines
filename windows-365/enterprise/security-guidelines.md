---
source: https://learn.microsoft.com/windows-365/enterprise/security-guidelines
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "SN+U4GWTft4B5+k+p4UnQjJtLVM="
last_modified: Fri, 04 Dec 2026 03:07:12 GMT
learn_updated_at: 2026-10-21T23:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/security-guidelines
sha256: c52a6c9da66b3b8f0ad3ae9b7cb14109f022ecced58e3f080cbfc8810020a6b5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Security overview for Windows 365

To help improve security for your Cloud PCs, consider the following general guidelines:

1. Apply Conditional Access policies to control the devices and apps that can connect to your email and company resources. Use Conditional Access to secure access end user access to Windows 365.Specifically, considering using Microsoft Entra multifactor authentication to authenticate users. For more information, see [What is Conditional Access in Microsoft Entra ID?](/en-us/azure/active-directory/conditional-access/overview)
2. Use Microsoft Defender for Endpoint to identify threats and set devices as non-compliant. You can easily connect Microsoft Defender for Endpoint to Cloud PC devices, apply device compliance policies to Cloud PCs, and use Conditional Access to identify threats. For more information, see [Enforce compliance for Microsoft Defender for Endpoint with Conditional Access in Intune](/en-us/mem/intune/protect/advanced-threat-protection).
3. Use Intune compliance policies with Conditional Access policies for Cloud PCs. These policies help identify non-compliant devices and users so they can’t access corporate resources until the device risk level is lowered. For more information, see [Windows 10/11 compliance settings in Microsoft Intune](/en-us/mem/intune/protect/compliance-policy-create-windows).

    Note

    Cloud PCs don't support BitLocker. We recommend excluding this setting from compliance policies targeting Cloud PCs.
4. One of the most important elements of device security is OS updates. These updates make sure that devices stay up-to-date and secure while delivering new features and defenses against vulnerabilities. For Cloud PCs, Endpoint Manager can be used by IT admins to configure Intune Windows 10/11 update rings and policies for Windows Update client policies. For more information, see [Manage Windows 10/11 software updates in Intune](/en-us/mem/intune/protect/windows-update-for-business-configure).
5. By default Windows 365 Enterprise, end users aren't administrators of their Cloud PCs. This policy aligns with Windows 10/11 security guidance. For more information about this guidance, see [Local Accounts](/en-us/windows/security/identity-protection/access-control/local-accounts#sec-restrict-protect-accounts) in the Windows documentation.

    Important

    Cloud PCs don't support [Administrator protection](/en-us/windows/security/application-security/application-control/administrator-protection/). We recommend using an [assignment filter](create-filter) to exclude Cloud PCs from any Intune policy that enables it.

    If you apply the Windows security baselines from the Microsoft Security Compliance Toolkit to your Cloud PCs through Group Policy, Administrator protection is turned on starting with the October 2026 Windows security update, even if you didn't enable it. To turn it off, set **User Account Control: Configure type of Admin Approval Mode** to **Legacy Admin Approval Mode**, then restart the Cloud PCs. For more information, see [Administrator protection isn't supported on Cloud PCs](/en-us/troubleshoot/windows-365/known-issues-enterprise#administrator-protection-isnt-supported-on-cloud-pcs).
6. Windows 365 integrates with Microsoft Defender for Endpoint. Learn why [Microsoft Defender Antivirus and Microsoft Defender for Endpoint are better together](/en-us/microsoft-365/security/defender-endpoint/why-use-microsoft-defender-antivirus). Security and endpoint admins can work together to manage their Cloud PC environment just like they manage a physical endpoint. If subscribed, Cloud PCs will:

    - Send data through to Microsoft 365 Secure Score.
    - Unhealthy PCs will show up on the Microsoft Defender for Endpoint Security Center and threat analysis dashboards.
    - Respond to remediation measures just like other managed devices.
    - Support tamper protection management using [Defender](/en-us/microsoft-365/security/defender-endpoint/manage-tamper-protection-microsoft-365-defender) or [Intune](/en-us/microsoft-365/security/defender-endpoint/manage-tamper-protection-intune)
7. Windows 365 integrates with Microsoft Purview. Onboarding to Defender for Endpoint includes [Purview Endpoint Data Loss Protection (DLP)](/en-us/purview/endpoint-dlp-getting-started). DLP detects when sensitive items are used and shared. This gives you the visibility and control you need to make sure that data is used and protected properly, and to help prevent risky behavior that might compromise them. [Configure endpoint data loss prevention settings](/en-us/purview/dlp-configure-endpoint-settings) to prevent data from getting:

    - Copied from a Cloud PC clipboard/drive to unauthorized devices.
    - Printed to unauthorized printers.

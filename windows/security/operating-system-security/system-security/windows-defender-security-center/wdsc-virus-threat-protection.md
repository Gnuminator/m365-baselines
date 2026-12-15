---
source: https://learn.microsoft.com/windows/security/operating-system-security/system-security/windows-defender-security-center/wdsc-virus-threat-protection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "dlhX0+716+L1zl6XAXcqLS2qhZw="
last_modified: Fri, 04 Dec 2026 17:41:29 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/system-security/windows-defender-security-center/wdsc-virus-threat-protection
sha256: 6e15b2e20a0b57d8824c0afe64d8a00007e5d89abae922a26b2090648603a1a6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Virus and threat protection in Windows Security

The **Virus & threat protection** section contains information and settings for antivirus protection from Microsoft Defender Antivirus and non-Microsoft antivirus products. These settings include Controlled folder access settings to prevent unknown apps from changing files in protected folders, plus Microsoft OneDrive configuration to help you recover from a ransomware attack. This area also notifies users and provides recovery instructions if there's a ransomware attack.

IT administrators and IT pros can get more configuration information from these articles:

- [Microsoft Defender Antivirus in Windows Security](/en-us/microsoft-365/security/defender-endpoint/microsoft-defender-security-center-antivirus)
- [Microsoft Defender Antivirus documentation library](/en-us/microsoft-365/security/defender-endpoint/microsoft-defender-antivirus-in-windows-10)
- [Protect important folders with Controlled folder access](/en-us/microsoft-365/security/defender-endpoint/controlled-folders)
- [Defend yourself from cybercrime with new Office 365 capabilities](https://blogs.office.com/2018/04/05/defend-yourself-from-cybercrime-with-new-office-365-capabilities/)
- [Microsoft Defender for Office 365](/en-us/microsoft-365/security/office-365-security/defender-for-office-365)
- [Ransomware detection and recovering your files](https://support.office.com/article/ransomware-detection-and-recovering-your-files-0d90ec50-6bfd-40f4-acc7-b8c12c73637f?ui=en-US&amp;rs=en-US&amp;ad=US)

You can hide the **Virus & threat protection** section or the **Ransomware protection** area from users of the machine. This option can be useful if you don't want users in your organization to see or have access to user-configured options for these features.

## Hide the Virus & threat protection section

You can choose to hide the entire section by using Group Policy. When hidden, this section doesn't appear on the home page of **Windows Security**, and its icon isn't shown on the navigation bar on the side.

Important

You must have Windows 10, version 1709 or later. The ADMX/ADML template files for earlier versions of Windows don't include these Group Policy settings.

1. On your Group Policy management machine, open the [Group Policy Management Console](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc731212%28v=ws.11%29). Right-click the Group Policy Object (GPO) you want to configure and select **Edit**.
2. In **Group Policy Management Editor**, go to **Computer configuration** and select **Administrative templates**.
3. Expand the tree to **Windows components &gt; Windows Security &gt; Virus and threat protection**.
4. Open the **Hide the Virus and threat protection area** setting and set it to **Enabled**. Select **OK**.
5. [Deploy](/en-us/windows/win32/srvnodes/group-policy) the updated GPO as you normally do.

Note

If you hide all sections, then **Windows Security** shows a restricted interface, as in the following screenshot:

![Screenshot of the Windows Security with all sections hidden by Group Policy.](images/wdsc-all-hide.png)

## Hide the Ransomware protection area

You can choose to hide the **Ransomware protection** area by using Group Policy. When hidden, this area doesn't appear on the **Virus & threat protection** section of **Windows Security**.

Important

You must have Windows 10, version 1709 or later. The ADMX/ADML template files for earlier versions of Windows don't include these Group Policy settings.

1. On your Group Policy management machine, open the [Group Policy Management Console](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc731212%28v=ws.11%29). Right-click the Group Policy Object you want to configure and select **Edit**.
2. In **Group Policy Management Editor**, go to **Computer configuration** and select **Administrative templates**.
3. Expand the tree to **Windows components &gt; Windows Security &gt; Virus and threat protection**.
4. Open the **Hide the Ransomware data recovery area** setting and set it to **Enabled**. Select **OK**.
5. [Deploy](/en-us/windows/win32/srvnodes/group-policy) the updated GPO as you normally do.

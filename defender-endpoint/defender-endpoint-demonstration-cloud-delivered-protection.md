---
source: https://learn.microsoft.com/defender-endpoint/defender-endpoint-demonstration-cloud-delivered-protection
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ECbZyU0O7wAI4ujljfAkCBxlLO0="
last_modified: Sat, 05 Dec 2026 09:21:50 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/defender-endpoint-demonstration-cloud-delivered-protection
sha256: d5acd17e4419f7a96aa19a16f5a71d6e85a4a12321c4e3df791ee6a0401f03a4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Defender for Endpoint Cloud-delivered protection demonstration - Microsoft Defender for Endpoint

Cloud-delivered protection for Microsoft Defender Antivirus, also referred to as Microsoft Advanced Protection Service (MAPS), provides you with strong, fast protection in addition to our standard real-time protection.

## Prerequisites

- Microsoft Defender Real-time protection is enabled
- Cloud-delivered protection is enabled by default, however you may need to re-enable it if it has been disabled as part of previous organizational policies. For more information, see [Enable cloud-delivered protection in Microsoft Defender Antivirus](/en-us/windows/threat-protection/windows-defender-antivirus/enable-cloud-protection-windows-defender-antivirus?ocid=wd-av-demo-cloud-middle).
- You can also download and use the [PowerShell script](https://www.powershellgallery.com/packages/WindowsDefender_InternalEvaluationSettings/) to enable this setting and others on Windows 10 and Windows 11.

### Supported operating systems

- Windows 11
- Windows 10
- Windows 8.1
- Windows 7 SP1

### Scenario

1. Download and extract the [zipped folder that contains the test file](https://go.microsoft.com/fwlink/?linkid=2298135). The password is *infected*.

    Important

    The test file isn't malicious, it's just a harmless file simulating a virus.
2. If you see file blocked by Microsoft Defender SmartScreen, select on "View downloads" button.

    ![SmartScreen blocks an unsafe download, and provides a button to select to view the **Downloads** list details.](media/cloud-delivered-protection-smartscreen-block.png)
3. In Downloads menu right select on the blocked file and select on **Download unsafe file**.

    ![Lists the download as unsafe, but provides an option to proceed with the download](media/cloud-delivered-protection-smartscreen-block-view-downloads.png)
4. Navigate to the location where the file was downloaded. Attempt to open or execute the file by double clicking it. You should see that Microsoft Defender Antivirus found a virus and deleted the file.

    Note

    In some cases, you might also see **Threat Found** notification from Microsoft Defender Security Center.

    ![Microsoft Defender Antivirus Threats found notification provides options to get details](media/cloud-delivered-protection-smartscreen-threat-found-notification.png)
5. If the file executes, or if you see that it was blocked by Microsoft Defender SmartScreen, cloud-delivered protection isn't working. For more information, see [Configure and validate network connections for Microsoft Defender Antivirus](/en-us/windows/threat-protection/windows-defender-antivirus/configure-network-connections-windows-defender-antivirus?ocid=wd-av-demo-cloud-middle).

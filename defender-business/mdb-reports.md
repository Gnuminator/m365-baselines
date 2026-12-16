---
source: https://learn.microsoft.com/defender-business/mdb-reports
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YAR7l/d54i7JaF3ZZRy7SRKakoY="
last_modified: Sat, 05 Dec 2026 08:44:41 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-business/mdb-reports
sha256: 3791f46ae98df92b1fc2f6e4cd426723ea36d3ac3e703d724130e79097f402d0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Reports in Microsoft Defender for Business - Microsoft Defender for Business

Several reports are available in the [Microsoft Defender portal](https://security.microsoft.com). These reports enable your security team to view information about detected threats, device status, and more.

This article describes these reports, how you can use them, and how to find them.

## Monthly security summary (preview)

[![Screenshot of monthly security summary report currently in preview.](media/mdb-monthly-security-summary-report.png)](media/mdb-monthly-security-summary-report.png#lightbox)

The monthly security summary report, currently in preview, shows:

- Threats detected and prevented by Defender for Business, so you can see how the service is working for you.
- Your current status from [Microsoft Secure Score](/en-us/defender-xdr/microsoft-secure-score), which gives you an indication of your organization's security posture.
- Recommended actions you can take to improve your score and your security posture.

To access this report, in the navigation pane, choose **Reports** &gt; **Endpoints** &gt; **Monthly Security Summary**.

## License report

[![Screenshot of licenses report in Defender for Business.](media/mdb-licenses.png)](media/mdb-licenses.png#lightbox)

The license report provides information about licenses bought and used by your organization.

To access this report, in the navigation pane, choose **Settings** &gt; **Endpoints** &gt; **Licenses**.

## Security report

[![Screenshot of the security report in Defender for Business.](media/mdb-security-report.png)](media/mdb-security-report.png#lightbox)

The security report provides information about your company's identities, devices, and apps.

To access this report, in the navigation pane, choose **Reports** &gt; **General** &gt; **Security report**.

Tip

You can view similar information on the home page of your [Microsoft Defender portal](https://security.microsoft.com).

## Threat protection report

[![Screenshot of the threat protection report in Defender for Business.](media/mdb-threat-protection-report.png)](media/mdb-threat-protection-report.png#lightbox)

The threat protection report provides information about alerts and alert trends.

- Use the **Alert trends** column to view information about alerts that were triggered over the last 30 days.
- Use the **Alert status** column to view current snapshot information about alerts, such as categories of unresolved alerts and their classification.

To access this report, in the navigation pane, choose **Reports** &gt; **Endpoints** &gt; **Threat protection**.

## Incidents view

[![Screenshot of the incidents view in Defender for Business.](media/mdb-incidents.png)](media/mdb-incidents.png#lightbox)

You can use the **Incidents** list to view information about alerts. To learn more, see [View and manage incidents in Defender for Business](mdb-view-manage-incidents).

To access this report, in the navigation pane, choose **Incidents** to view and manage current incidents.

## Device health report

[![Screenshot of the device health report in Defender for Business.](media/mdb-device-health.png)](media/mdb-device-health.png#lightbox)

The device health report provides information about device health and trends. Use this report to determine whether Defender for Business sensors are working correctly on devices and the current status of Microsoft Defender Antivirus.

To access this report, in the navigation pane, choose **Reports** &gt; **Endpoints** &gt; **Device health**.

## Device inventory list

[![Screenshot of the device inventory report in Defender for Business.](media/mdb-device-inventory.png)](media/mdb-device-inventory.png#lightbox)

Use the **Devices** list to view information about your company's devices. For more information, see [Manage devices in Defender for Business](mdb-manage-devices).

To access this report, in the navigation pane, go to **Assets** &gt; **Devices**.

## Vulnerable devices report

[![Screenshot of the vulnerable devices report in Defender for Business.](media/mdb-vulnerable-devices.png)](media/mdb-vulnerable-devices.png#lightbox)

The vulnerable devices report provides information about devices and trends.

- Use the **Trends** column to view information about devices that had alerts over the last 30 days.
- Use the **Status** column to view current snapshot information about devices that have alerts.

To access this report, in the navigation pane, choose **Reports** &gt; **Endpoints** &gt; **Vulnerable devices**.

## Web protection report

[![Screenshot of the web protection report in Defender for Business.](media/mdb-web-protection-report.png)](media/mdb-web-protection-report.png#lightbox)

The web protection report shows attempts to access phishing sites, malware vectors, exploit sites, untrusted or low-reputation sites, and sites that are explicitly blocked. Categories of blocked sites include adult content, leisure sites, legal liability sites, and more.

To access this report, in the navigation pane, choose **Reports** &gt; **Endpoints** &gt; **Web protection**.

Note

If you didn't configure web protection for your company, choose **Settings** in a report view. Then, under **Rules**, choose **Web content filtering**. For more information, see [Web content filtering](/en-us/defender-endpoint/web-content-filtering).

## Firewall report

[![Screenshot of the firewall report in Defender for Business.](media/mdb-firewall-report.png)](media/mdb-firewall-report.png#lightbox)

When firewall protection is configured, the firewall report shows blocked inbound, outbound, and app connections. This report also shows remote IPs connected by multiple devices, and remote IPs with the most connection attempts.

To access this report, in the navigation pane, choose **Reports** &gt; **Endpoints** &gt; **Firewall**.

Note

If your firewall report has no data, it might be because you didn't configure firewall protection yet. In the navigation pane, choose **Endpoints** &gt; **Configuration management** &gt; **Device configuration**. For more information, see [Firewall in Defender for Business](mdb-firewall).

## Device control report

[![Screenshot of the device control report in Defender for Business.](media/mdb-device-control.png)](media/mdb-device-control.png#lightbox)

The device control report shows information about media usage, such as the use of removable storage devices in your organization.

To access this report, in the navigation pane, choose **Reports** &gt; **Endpoints** &gt; **Device control**.

## Attack surface reduction rules report

[![Screenshot of the attack surface reduction rules report in Defender for Business.](media/mdb-asr-report.png)](media/mdb-asr-report.png#lightbox)

The attack surface reduction rules report has three tabs:

- **Detections**: Show blocked or audited detections.
- **Configuration**: Filter on standard protection rules or other attack surface reduction rules.
- **Add exclusions**: Define exclusions, if needed.

For more information, see [Attack surface reduction (ASR) rules report in the Microsoft Defender portal](/en-us/defender-endpoint/attack-surface-reduction-rules-report).

To access this report, in the navigation pane, choose **Reports** &gt; **Endpoints** &gt; **Attack surface reduction rules**.

---
source: https://learn.microsoft.com/defender-xdr/m365d-autoir-report-false-positives-negatives
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "a6HABG0y40gtPE+Y2SJfobHd4JE="
last_modified: Sat, 05 Dec 2026 09:23:54 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/m365d-autoir-report-false-positives-negatives
sha256: 54191d9967a462d3d016464d056aca8904fc2a19199a3699028801f6dddb4661
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Address false positives or false negatives in Microsoft Defender XDR - Microsoft Defender XDR

Important

As of September 1, 2026, automated Investigation and Response (AIR) will no longer run as a separate investigation experience or be available for manual triggering in Microsoft Defender for Endpoint alerts and remediations.

- AIR detection and response capabilities for Defender for Endpoint are already included in Microsoft Defender for Endpoint's default antivirus protection stack and run automatically. For on-demand investigations, run a full antivirus scan as needed.
- This change applies only to Microsoft Defender for Endpoint. AIR capabilities for Defender for Office 365 remain available.

False positives or negatives can occasionally occur with any threat protection solution. If [automated investigation and response capabilities](m365d-autoir) in Microsoft Defender XDR missed or wrongly detected something, there are steps your security operations team can take:

- Report a false positive/negative to Microsoft
- Adjust your alerts (if needed)
- Undo remediation actions that were taken on devices

The following sections describe how to perform these tasks.

## Report a false positive/negative to Microsoft for analysis

Use the following table to determine where to submit false positives or false negatives for analysis.

| Item missed or wrongly detected | Service | What to do |
| --- | --- | --- |
| - Email message - Email attachment - URL in an email message - URL in an Office file | [Microsoft Defender for Office 365](/en-us/defender-office-365/mdo-about) | [Submit suspected spam, phish, URLs, and files to Microsoft for scanning](/en-us/defender-office-365/submissions-admin) |
| File or app on a device | [Microsoft Defender for Endpoint](/en-us/windows/security/threat-protection) | [Submit a file to Microsoft for malware analysis](https://www.microsoft.com/wdsi/filesubmission) |

## Adjust an alert to prevent false positives from recurring

Use the following table to choose the appropriate method for preventing similar false positives from recurring.

| Scenario | Service | What to do |
| --- | --- | --- |
| - An alert is triggered by legitimate use - An alert is inaccurate | [Microsoft Defender for Cloud Apps](/en-us/cloud-app-security) or [Azure threat protection](/en-us/azure/security/fundamentals/threat-detection) | [Manage alerts in Defender for Cloud Apps](/en-us/cloud-app-security/managing-alerts) |
| A file, IP address, URL, or domain is treated as malware on a device, even though it's safe | [Microsoft Defender for Endpoint](/en-us/windows/security/threat-protection) | [Create a custom indicator with an "Allow" action](/en-us/windows/security/threat-protection/microsoft-defender-atp/manage-indicators) |

## Undo a remediation action that was taken on a device

If a remediation action was taken on an entity (such as a device or an email message) and the affected entity is not actually a threat, your security operations team can undo the remediation action in the [Action center](m365d-action-center).

1. Go to [Microsoft Defender portal](https://go.microsoft.com/fwlink/p/?linkid=2077139) and sign in.
2. In the navigation pane, choose **Action center**.
3. On the **History** tab, select an action that you want to undo. Its flyout pane opens.
4. In the flyout pane, select **Undo**.

Tip

See [Undo completed actions](m365d-autoir-actions#undo-completed-actions).

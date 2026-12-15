---
source: https://learn.microsoft.com/entra/global-secure-access/concept-alerts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8haqYnAfrM5uGKiVEKxQTIdfudo="
last_modified: Sat, 05 Dec 2026 09:50:33 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/concept-alerts
sha256: 73ecb3efc4be40342076381eadda1a69f41957f8c1a8655c842aedd0737515ef
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Learn about Global Secure Access Alerts - Global Secure Access

Global Secure Access alerts provide real-time notifications about potential security issues and operational concerns within your organization's network. Alerts include details about severity, related MITRE techniques, provider information, and related entities.

Alerts provide visibility into activities, threats, and entities of interest such as users, devices, and applications. Alerts offer operational insights to resolve deployment and health issues. They also deliver security insights from detections and related activities, strengthening your overall security posture.

The Global Secure Access alert structure aligns with the [Microsoft Sentinel security alert schema](/en-us/azure/sentinel/security-alert-schema), enabling a smooth integration with [Microsoft Defender XDR](/en-us/defender-xdr/microsoft-365-defender).

With alerts, Global Secure Access admins can:

- View statistics on alert types and severity.
- Investigate alerts and related data by using filters and linked information.
- Export alerts for use with security information and event management (SIEM) tools or other solutions.

## Types of alerts

Global Secure Access includes the following alert types:

### Token/Device Inconsistency alert

You see this alert when the same access token is used on more than one device.

### Increased External Tenant Activity alert

You see this alert when there's an unusual rise in activity with external tenants. This alert looks at a 14-day sliding window, with access to tenants other than the home tenant.

### Unhealthy Remote Network alert

You see this alert when there are deficiencies in remote network availability. This alert checks hourly for remote network health events like BGPDisconnect or TunnelDisconnect.

### Netskope alerts

The Netskope alerts include:

- **Threat Protection**: You see this alert when Netskope detects malware or suspicious content in traffic.
- **Data Loss Prevention** (DLP): You see this alert when sensitive data matches a DLP profile during inspection.
- **Fallback**: You see this alert when Netskope can't fully process traffic due to technical limitations like file size limits, scan timeouts, or unsupported file types.

Important

Netskope alerts require the Netskope Advanced Threat Protection (ATP) and DLP modules in Global Secure Access. For more information, see [Netskope's Advanced Threat Protection and Data Loss Prevention](concept-netskope-integration).

## View alerts

To view Global Secure Access alerts:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a [Global Secure Access Administrator](/en-us/azure/active-directory/roles/permissions-reference#global-secure-access-administrator).
2. Browse to **Global Secure Access** &gt; **Monitor** &gt; **Alerts**.

[![Screenshot of the Global Secure Access Alerts view.](media/concept-alerts/alerts-view.png)](media/concept-alerts/alerts-view.png#lightbox)

You can filter and sort alerts based on severity, date, and type to quickly identify and respond to potential security issues.

You can also view the **Alerts** widget in the [Global Secure Access dashboard](concept-traffic-dashboard) for a summary of recent alerts.

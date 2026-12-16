---
source: https://learn.microsoft.com/defender-endpoint/endpoint-attack-notifications
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "TcYH5XstzHM0S1NS12cXC5gmaoA="
last_modified: Mon, 14 Dec 2026 13:38:51 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/endpoint-attack-notifications
sha256: 8b8daf8ef51f4c0e3d1d0768808c58e10ef827db7cc6216e701eb214759547cb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Endpoint Attack Notifications - Microsoft Defender for Endpoint

Note

This covers threat hunting on your Microsoft Defender for Endpoint service. However, if you're interested to explore the service beyond your current license, and proactively hunt threats not just on endpoints but also across Office 365, cloud applications, and identity, refer to [Microsoft Defender Experts for Hunting](/en-us/defender-xdr/defender-experts-for-hunting).

Note

The intake of new customers to the Endpoint Attack Notifications service is currently on pause. For customers interested in a managed service, sign up the [Defender Experts service request form](https://aka.ms/IWantDefenderExperts).

Endpoint Attack Notifications (previously referred to as Microsoft Threat Experts - Targeted Attack Notification) provides proactive hunting for the most important threats to your network, including human adversary intrusions, hands-on-keyboard attacks, or advanced attacks like cyber-espionage. These notifications show up as a new alert. The managed hunting service includes:

- Threat monitoring and analysis, reducing dwell time and risk to the business
- Hunter-trained artificial intelligence to discover and prioritize both known and unknown attacks
- Identifying the most important risks, helping SOCs maximize time and energy
- Scope of compromise and as much context as can be quickly delivered to enable fast SOC response

![Screenshot of the Endpoint Attack Notifications alert](/en-us/defender/media/defender-endpoint/endpoint-attack-notification-alert.png)

## Apply for Endpoint Attack Notifications

If you're a Microsoft Defender for Endpoint customer, you can apply for Endpoint Attack Notifications. Go to **Settings** &gt; **Endpoints** &gt; **General** &gt; **Advanced features** &gt; **Endpoint Attack Notifications** to apply. Once accepted, you get the benefits of Endpoint Attack Notifications.

![How to enable Endpoint Attack Notifications in 365 Defender Portal](/en-us/defender/media/defender-endpoint/enable-endpoint-attack-notifications.png)

## Receive Endpoint Attack notifications

Endpoint Attack Notifications are alerts that are hand crafted by Microsoft's managed hunting service based on suspicious activity in your environment. They can be viewed through several mediums:

- The alerts queue in the Microsoft Defender portal
- Using the [API](api/get-alerts)
- [DeviceAlertEvents](/en-us/defender-xdr/advanced-hunting-migrate-from-mde#map-devicealertevents-table) table in Advanced hunting
- Your email if you [configure an email notifications](configure-vulnerability-email-notifications) rule

Endpoint Attack Notifications are identified by:

- Have a tag named **Endpoint Attack Notification**
- Have a service source of **Microsoft Defender for Endpoint** &gt; **Microsoft Defender Experts**

Note

If you enrolled for Endpoint Attack Notifications but are not seeing any alerts from the service, it indicates that you have a strong security posture and are less prone to attacks.

## Create an email notification rule

You can create rules to send email notifications for notification recipients. See [Configure alert notifications](/en-us/defender-xdr/configure-email-notifications) to create, edit, delete, or troubleshoot email notification, for details.

---
source: https://learn.microsoft.com/defender-for-identity/notifications
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "1UOWWjAGdIwNqITRGjbt1SThhYo="
last_modified: Sat, 05 Dec 2026 09:13:21 GMT
learn_updated_at: 2026-11-18T13:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/notifications
sha256: 365cb1f9331876f400fdc8cdcb04b2980129f03c8281de24c203c56af0354d86
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Defender for Identity Notifications - Microsoft Defender for Identity

Note

Defender for Identity notifications are currently supported only by the Defender for Identity sensor version 2.x.

Microsoft Defender provides identity security notifications for health issues and security alerts, either via email notifications or to a Syslog server.

Configure notifications so that you're aware of any identity security health issues or security alerts detected.

Tip

In addition to email or Syslog notifications, we recommend that SOC admins use Microsoft Sentinel to view all alerts in a single portal. For more information, see [Microsoft Defender XDR integration with Microsoft Sentinel](/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration). To integrate other SIEM tools, see [Integrate your SIEM tools with Microsoft Defender XDR](/en-us/microsoft-365/security/defender/configure-siem-defender).

## Configure email notifications

Use the following procedure to configure email notifications for Defender for Identity health issues.

1. In [Microsoft Defender](https://security.microsoft.com), select **Settings** &gt; **Identities**.
2. Under **Notifications**, select **Health issues notifications**.
3. In the **Add recipient email**, enter the email address(es) where you want to receive email notifications, and select **+ Add**.

Whenever Defender for Identity detects a health issue, configured recipients receive an email notification with the details, with a link to the Defender portal for more details.

Note

To receive email notifications about Incidents, please use the [Email Notifications](https://security.microsoft.com/securitysettings/defender/email_notifications) page under Defender XDR Settings for new and existing notifications rules. [Learn more about incident email notifications in Defender XDR](https://aka.ms/IncidentsNotificationsDefenderXdr).

## Configure Syslog notifications

You can configure Defender for Identity to send health issues and security events to a Syslog server through a configured sensor.

Events aren't sent from the Defender for Identity service to your Syslog server directly, but only through the sensor.

Tip

If you use Syslog in TLS mode, install the required certificates on the designated sensor before completing this procedure.

**To configure Syslog notifications**:

1. In [Microsoft Defender](https://security.microsoft.com), select **Settings** &gt; **Identities**.
2. Under **Notifications**, select **Syslog notifications**, then toggle on the **Syslog service** option.
3. Select **Configure service** to open the **Syslog service** pane.
4. Enter the following details:

    - **Sensor**: Select the sensor you want to send notifications to the Syslog server.
    - **Service endpoint** and **Port**: Enter the IP address or fully qualified domain name (FQDN) for the Syslog server, and then enter the port number. You can configure only one Syslog endpoint.
    - **Transport**: Select the **Transport** protocol (TCP or UDP).
    - **Format**: Select the format (RFC 3164 or RFC 5424).
5. Select **Send test SIEM notification** and verify the message is received in your Syslog infrastructure solution.
6. When you've confirmed that the test works, select **Save**.
7. After configuring the Syslog service, select the types of notifications to send to your Syslog server, including whenever:

    - A new security alert is detected
    - An existing security alert is updated
    - A new health issue is detected

## Creating automation scripts for Defender for Identity SIEM logs

When you create automation scripts for Defender for Identity SIEM logs, use the **externalId** field to identify the alert type. Alert names might change over time, but the **externalId** for each alert stays the same. For more information, see [Defender for Identity SIEM log reference](cef-format-sa).

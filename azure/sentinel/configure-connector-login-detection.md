---
source: https://learn.microsoft.com/azure/sentinel/configure-connector-login-detection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JteBbkjJUjushk0Vwd9Zs2zzxS4="
last_modified: Sat, 05 Dec 2026 09:19:54 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/configure-connector-login-detection
sha256: 82857656223c4f9d2abb1c24185ce7b3d361235d847793ed3638655c8e19e10b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the Security Events connector for anomalous RDP login detection

Microsoft Sentinel can apply machine learning (ML) to Security events data to identify anomalous Remote Desktop Protocol (RDP) login activity. This article explains how to configure the Security Events or Windows Security Events data connector to enable anomalous RDP login detection. Scenarios include:

- **Unusual IP** - the IP address has rarely or never been observed in the last 30 days
- **Unusual geo-location** - the IP address, city, country/region, and ASN have rarely or never been observed in the last 30 days
- **New user** - a new user logs in from an IP address and geo-location, both or either of which were not expected to be seen based on data from the 30 days prior.

Important

Anomalous RDP login detection is currently in public preview. This feature is provided without a service level agreement, and it's not recommended for production workloads. For more information, see [Supplemental Terms of Use for Microsoft Azure Previews](https://azure.microsoft.com/support/legal/preview-supplemental-terms/).

## Configure anomalous RDP login detection

To enable anomalous RDP login detection in Microsoft Sentinel, perform the following steps:

1. You must be collecting RDP login data (Event ID 4624) through the **Security events** or **Windows Security Events** data connectors. Make sure you have selected a [Windows security event set](windows-security-event-id-reference) besides "None", or created a data collection rule that includes this event ID, to stream into Microsoft Sentinel.

    Important

    The machine learning algorithm requires 30 days' worth of data to build a baseline profile of user behavior. Ensure that Windows Security events data has been collected for at least 30 days before you expect any incidents to be detected.
2. From the Microsoft Sentinel portal, select **Analytics**, and then select the **Rule templates** tab. Choose the **(Preview) Anomalous RDP Login Detection** rule, and move the **Status** slider to **Enabled**.

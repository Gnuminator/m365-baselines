---
source: https://learn.microsoft.com/defender-xdr/threat-analytics-indicators
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "30c30Rn6rfJ6+yCA6wZYq3FCHLY="
last_modified: Mon, 14 Dec 2026 13:41:06 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/threat-analytics-indicators
sha256: 8dd2891554c3eb0063ef535d104ddeecbe69bad6e3c27c8c4eb44e0b312f2eb3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Access indicators in threat analytics in Microsoft Defender (preview) - Microsoft Defender XDR

**Applies to:**

- Microsoft Defender XDR

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, expressed or implied, with respect to the information provided here.

Each [threat analytics report](threat-analytics) includes an *indicators* section that lists all indicators of compromise (IOCs) associated with the threat. Microsoft researchers update these IOCs in real time as they find new evidence related to the threat. These IOCs and their real-time updates help your security operations center (SOC) and threat intelligence analysts with remediation and proactive hunting. The list also retains expired IOCs, so you can investigate past threats and understand their impact in your environment.

Because IOCs are valuable information in the context of prevalent threats and threat campaigns, only verified Microsoft Defender customers can access them. This article explains how you can check if you have access to the indicators section and how you unlock it if you don't.

## View IOCs in threat analytics

To access the indicators section, go to the **Threat analytics** page, open the report about the tracked threat, and select the **Indicators** tab.

If you're a verified customer, you can immediately see the list of IOCs displayed in the **Indicators** tab.

[![Screenshot of the Indicators tab in a threat analytics report.](/en-us/defender-xdr/media/ta-indicators/indicators-full.png)](/en-us/defender-xdr/media/ta-indicators/indicators-full.png#lightbox)

If you're not a verified customer, the **Indicators** tab displays a message that access to indicators is restricted.

[![Screenshot of a restricted Indicators tab in a threat analytics report.](media/threat-analytics-indicators/indicators-restricted.png)](media/threat-analytics-indicators/indicators-restricted.png#lightbox)

## Unlock access to indicators

To unlock the **Indicators** tab, complete these steps:

1. On the **Indicators** page, select **Complete Verification**.
2. Provide the required information and any supporting documents.
3. Select **Submit verification request**.

Verification can take an hour or more. After it completes, refresh the **Indicators** tab. If your tenant is validated, the list of IOCs appears.

Note

In some cases, we might require additional information during the verification process. We communicate these requirements through email.

If you still don't have access to the **Indicators** section after going through the verification process, contact the email address displayed on the **Indicators** page.

[![Screenshot of a restricted Indicators tab in a threat analytics report showing the email address to contact.](media/threat-analytics-indicators/indicators-contact.png)](media/threat-analytics-indicators/indicators-contact.png#lightbox)

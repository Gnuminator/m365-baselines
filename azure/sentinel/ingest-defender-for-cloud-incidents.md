---
source: https://learn.microsoft.com/azure/sentinel/ingest-defender-for-cloud-incidents
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1//TmqH996sl1rOfahHdfhL1leI="
last_modified: Sat, 05 Dec 2026 09:20:12 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/ingest-defender-for-cloud-incidents
sha256: 657610ceab2395617b124a9e321fb8ead2c15941476af25f8c3b9bb6e565d83a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Ingest Microsoft Defender for Cloud Incidents with Microsoft Defender XDR Integration

Microsoft Defender for Cloud is now [integrated with Microsoft Defender XDR](/en-us/microsoft-365/security/defender/microsoft-365-security-center-defender-cloud), formerly known as Microsoft 365 Defender. This integration allows Defender XDR to collect alerts from Defender for Cloud and create Defender XDR incidents from them.

Thanks to this integration, Microsoft Sentinel customers who enable [Defender XDR incident integration](microsoft-365-defender-sentinel-integration) can now ingest and synchronize Defender for Cloud incidents through Microsoft Defender XDR.

To support this integration, you must set up one of the following Microsoft Defender for Cloud data connectors, otherwise your incidents for Microsoft Defender for Cloud coming through the Microsoft Defender XDR connector won't display their associated alerts and entities:

- Microsoft Sentinel has a new **Tenant-based Microsoft Defender for Cloud (Preview)** connector. This connector allows Microsoft Sentinel customers to receive Defender for Cloud alerts across their entire tenants, without having to monitor and maintain the connector's enrollment to all their Defender for Cloud subscriptions. We recommend using this new connector, as the Microsoft Defender XDR integration with Microsoft Defender for Cloud is also implemented at the tenant level.
- Alternatively, you can use the [**Subscription-based Microsoft Defender for Cloud (Legacy)**](connect-defender-for-cloud) connector. This connector is not recommended, because if you have any Defender for Cloud subscriptions that aren't connected to Microsoft Sentinel in the connector, incidents from those subscriptions won't display their associated alerts and entities.

Both connectors mentioned above can be used to ingest Defender for Cloud alerts, regardless of whether you have Defender XDR incident integration enabled.

Important

- The Defender for Cloud integration with Defender XDR is now generally available (GA). For details, see [General availability of Defender for Cloud's integration with Microsoft Defender XDR](/en-us/azure/defender-for-cloud/release-notes-archive#general-availability-of-defender-for-clouds-integration-with-microsoft-defender-xdr).
- The **Tenant-based Microsoft Defender for Cloud connector** is currently in PREVIEW. The [Azure Preview Supplemental Terms](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) include additional legal terms that apply to Azure features that are in beta, preview, or otherwise not yet released into general availability.

## Choose how to use this integration and the new connector

How you choose to use this integration, and whether you want to ingest complete incidents or just alerts, will depend in large part on what you're already doing with respect to Microsoft Defender XDR incidents.

- If you're already ingesting Defender XDR incidents, or if you're choosing to start doing so now, you're strongly advised to enable this new tenant-based connector. Your Defender XDR incidents will now include Defender for Cloud-based incidents with fully populated alerts from all Defender for Cloud subscriptions in your tenant.

    If you're already ingesting Defender XDR incidents or are starting to do so now, and you remain with the legacy subscription-based Defender for Cloud connector without connecting the new tenant-based one, you may receive Defender for Cloud incidents that contain empty alerts (in the case of a subscription to which the connector isn't enrolled).
- If you don't intend to enable [Microsoft Defender XDR incident integration](microsoft-365-defender-sentinel-integration), you can still receive Defender for Cloud *alerts*, regardless of which version of the connector you enable. However, the new tenant-based connector still affords you the advantage of not needing the permissions to monitor and maintain your list of Defender for Cloud subscriptions in the connector.
- If you *have* enabled Defender XDR integration, but you only want to receive Defender for Cloud *alerts* but not *incidents*, you can use [automation rules](create-manage-use-automation-rules) to immediately close Defender for Cloud incidents as they arrive.

## Set up the integration in Microsoft Sentinel

If you haven't already enabled [incident integration in your Microsoft 365 Defender connector](connect-microsoft-365-defender), do so first.

After you enable incident integration in your Microsoft 365 Defender connector, enable the new **Tenant-based Microsoft Defender for Cloud (Preview)** connector. This connector is available through the **Microsoft Defender for Cloud solution**, version 3.0.0, in the Content Hub. If you have an earlier version of this solution, you can upgrade the solution in the Content Hub.

If you had previously enabled the legacy, subscription-based Defender for Cloud connector (which is displayed as **Subscription-based Microsoft Defender for Cloud (Legacy)**), then you're advised to disable it to prevent duplication of alerts in your logs.

If you have any [Scheduled or Microsoft Security analytics rules](detect-threats-built-in) that create incidents from Defender for Cloud alerts, you're encouraged to disable these rules, since you'll be receiving ready-made incidents created by (and synchronized with) Microsoft 365 Defender.

If there are specific types of Defender for Cloud alerts for which you don't want to create incidents, you can use automation rules to close incidents created from those alerts immediately, or you can use the built-in tuning capabilities in the Microsoft 365 Defender portal.

### Related content

- [Microsoft Defender for Cloud alerts and incidents in Microsoft Defender XDR](/en-us/azure/defender-for-cloud/concept-integration-365)

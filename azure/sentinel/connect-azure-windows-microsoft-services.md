---
source: https://learn.microsoft.com/azure/sentinel/connect-azure-windows-microsoft-services
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "W2C0dj0aWbmKt0AH3ZFb0yXroFc="
last_modified: Sat, 05 Dec 2026 08:58:26 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/connect-azure-windows-microsoft-services
sha256: 14bb390af5a53b59e9a64d10e9d1bcc0e6918f2342fdc4bd418cdf5e63efcc32
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Connect Microsoft Sentinel to Azure, Windows, and Microsoft services

Microsoft Sentinel uses the Azure foundation to provide built-in, service-to-service support for data ingestion from many Azure and Microsoft 365 services, Amazon Web Services, and various Windows Server services. There are a few different methods through which these connections are made.

Note

For information about feature availability in US Government clouds, see the Microsoft Sentinel tables in [Cloud feature availability for US Government customers](/en-us/azure/security/fundamentals/feature-availability).

## Types of connections

Data connectors for Microsoft Sentinel are grouped into the following types of connectors:

- **API-based** connections
- **Diagnostic settings** connections, some of which are managed by Azure Policy
- **Windows agent**-based connections

See the [data connector reference](data-connectors-reference) to find available data connectors and their related information page. You'll find information that's unique to each connector like Log Analytics tables for data storage and a link to the installation instructions.

The following articles present information that is common to each group of connectors for Microsoft services.

- [API-based data connections](connect-services-api-based)
- [Diagnostic settings-based data connections](connect-services-diagnostic-setting-based)
- [Windows agent-based connections](connect-services-windows-based)

The following integrations are both more unique and popular, and are treated individually, with their own articles:

- [Amazon Web Services (AWS) CloudTrail](connect-aws)
- [Microsoft Entra ID](connect-azure-active-directory)
- [Azure Virtual Desktop](connect-azure-virtual-desktop)
- [Microsoft Defender XDR](connect-microsoft-365-defender)
- [Microsoft Defender for Cloud](connect-defender-for-cloud)
- [Microsoft Purview Information Protection](connect-microsoft-purview)
- [Windows DNS](connect-dns-ama)
- [Windows Security Events](connect-windows-security-events)

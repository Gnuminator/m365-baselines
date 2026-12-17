---
source: https://learn.microsoft.com/intune/privacy/enable-windows-diagnostic-data
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "3gsonf4N2kqhaAgT1Q8wmj2GpWc="
last_modified: Fri, 04 Dec 2026 05:50:23 GMT
learn_updated_at: 2026-11-11T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/privacy/enable-windows-diagnostic-data
sha256: 0fea1fc996758dcc220d1ed2f4331bf39b20449fb6ee34ae4071ed4fd8631e41
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable Windows diagnostic data and license verification - Microsoft Intune

Some Microsoft Intune features require access to Windows diagnostic data or verification that the tenant owns eligible Windows licenses. Configure these requirements at the tenant level so dependent features can function correctly.

## Enable Windows diagnostic data

To allow Intune to access Windows diagnostic data collected from enrolled devices:

1. In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Tenant administration** &gt; **Connectors and tokens** &gt; **Windows data**.
2. Toggle **Enable features that require Windows diagnostic data in processor configuration** to **On**. The default is *Off*.

Note

There are multiple ways to enable Windows diagnostic data for a tenant. This toggle reflects only your configuration choice for **Intune features**.

Turning this setting **Off** disables Intune features that rely on this configuration, but it might not disable processor configuration that was enabled by other methods.

Features that require Windows diagnostic data include:

- [Compatibility reports for Windows updates](../device-updates/windows/monitor-compatibility)
- [Reports for expedite policies](../device-updates/windows/configure-expedite-policy#monitoring-and-reporting)
- Driver update policies with alerts for Windows driver update failures
- Expedited quality update policies with alerts for Windows expedited update failures
- Feature update policies with alerts for feature update failures

To learn more about this configuration, see [Enable Windows diagnostic data processor configuration](/en-us/windows/privacy/configure-windows-diagnostic-data-in-your-organization#enable-windows-diagnostic-data-processor-configuration) in the Windows privacy documentation.

## Enable Windows license verification

Some Intune features require an attestation that your tenant owns eligible Windows licenses. This setting confirms tenant entitlement for those features; it does not validate or assign licenses to individual devices.

To attest ownership of the required Windows licenses:

1. In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select [**Tenant administration**](https://intune.microsoft.com/#blade/Microsoft_Intune_DeviceSettings/TenantAdminMenu) &gt; [**Connectors and tokens**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/TenantAdminMenu/%7E/connectorsAndTokens) &gt; [**Windows data**].
2. Toggle **I confirm that my tenant owns one of these licenses** to **On**. By default, it's *Off*.

Supported licenses:

- Windows Enterprise E3/E5 or Microsoft 365 F3/E3/E5
- Windows Education A3/A5 or Microsoft 365 A3/A5
- Windows Virtual Desktop Access E3/E5

Features that require license verification include:

- [Compatibility reports for Windows updates](../device-updates/windows/monitor-compatibility)
- [Remediations](../device-management/tools/deploy-remediations)

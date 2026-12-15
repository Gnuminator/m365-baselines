---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-connections
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZUtOMFAqGyFZO3c2FgBXO+ptxl8="
last_modified: Sat, 05 Dec 2026 08:59:48 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-connections
sha256: f4a3f09160b0375a2b075e9ae4dfc245a5e08bf672dd7d026da0ba6f4bd66a04
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connections

Use to configure settings related to various types of phone connections.

## Applies to

| Setting groups | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| All settings | ✅ | ✅ |  |  |

For each setting group:

1. In **Available customizations**, select the setting group (such as **Cellular**), enter a friendly name for the connection, and then click **Add**.
2. In **Available customizations**, select the name that you created.

## Cellular

See [CM_CellularEntries configuration service provider (CSP)](/en-us/windows/client-management/mdm/cm-cellularentries-csp) for settings and values.

## EnterpriseAPN

See [Configure cellular settings for tablets and PCs](../cellular/provisioning-apn) and

[EnterpriseAPN CSP](/en-us/windows/client-management/mdm/enterpriseapn-csp) for settings and values.

## General

Use **General &gt; DataRoam** to set the default value for the **Default roaming options** option in the **Settings &gt; cellular + SIM** area on the device. Select between **DoNotRoam**, **DomesticRoaming**, or **InternationalRoaming**.

## Policies

See [CMPolicy CSP](/en-us/windows/client-management/mdm/cmpolicy-csp) for settings and values.

## Proxies

See [CM_ProxyEntries CSP](/en-us/windows/client-management/mdm/cm-proxyentries-csp) for settings and values.

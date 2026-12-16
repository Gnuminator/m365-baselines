---
source: https://learn.microsoft.com/defender-for-identity/us-govt-gcc-high
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aJdABQW3JolXAjRNMtFrsv0CkkM="
last_modified: Sat, 05 Dec 2026 09:22:48 GMT
learn_updated_at: 2026-09-10T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/us-govt-gcc-high
sha256: 84b63cae7165328c1d10c785df355660224b2d4dc489d1fd22696146345d8904
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# US Government offerings - Microsoft Defender for Identity

The Microsoft Defender for Identity GCC High offering uses the same underlying technologies and capabilities as the commercial workspace for Defender for Identity.

## Get started with US Government offerings

The Defender for Identity GCC, GCC High, and Department of Defense (DoD) offerings are built on the Microsoft Azure Government Cloud and are designed to inter-operate with Microsoft 365 GCC, GCC High, and DoD. Use Defender for Identity public documentation as a [starting point](deploy-defender-identity) for deploying and operating the service.

## Licensing requirements

Defender for Identity for US Government customers requires one of the following Microsoft volume licensing offers:

| **GCC** | **GCC High** | **DoD** |
| --- | --- | --- |
| Microsoft 365 GCC G5 | Microsoft 365 E5 for GCC High | Microsoft 365 G5 for DOD |
| Microsoft 365 G5 Security GCC | Microsoft 365 G5 Security for GCC High | Microsoft 365 G5 Security for DOD |
| Standalone Defender for Identity licenses | Standalone Defender for Identity licenses | Standalone Defender for Identity licenses |

## URLs

To access Microsoft Defender for Identity for US Government offerings, use the appropriate addresses in this table:

| US Government offering | Microsoft Defender portal | Sensor (agent) endpoint |
| --- | --- | --- |
| DoD | `security.microsoft.us` | `<your-workspace-name>sensorapi.atp.azure.us` |
| GCC-H | `security.microsoft.us` | `<your-workspace-name>sensorapi.atp.azure.us` |
| GCC | `security.microsoft.com` | `<your-workspace-name>sensorapi.atp.gcc.azure.com` |

You can also use the IP address ranges in our Azure service tag (**AzureAdvancedThreatProtection**) to enable access to Defender for Identity. For more information about service tags, see [Virtual network service tags](/en-us/azure/virtual-network/service-tags-overview) or download [the Azure IP Ranges and Service Tags – US Government Cloud file](https://www.microsoft.com/download/details.aspx?id=57063).

## Required connectivity settings

Use [this link](prerequisites#required-ports) to configure the minimum internal ports necessary that the Defender for Identity sensor requires.

## How to migrate from commercial to GCC

Note

The following steps should only be taken after you have initiated the transition of Microsoft Defender for Endpoint and Microsoft Defender for Cloud Apps

1. In the [Microsoft Defender portal](https://security.microsoft.com), go to the Settings -&gt; Identities section to create a new workspace for Defender for Identity
2. Configure a Directory Service account
3. Download the new sensor agent package and copy the workspace key
4. Make sure sensors have access to \*.atp.gcc.azure.com (directly or through proxy)
5. Uninstall existing sensor agents from the domain controllers, AD FS servers, AD CS servers and Entra Connect servers.
6. [Reinstall sensors with the new workspace](deploy-defender-identity)
7. Migrate any settings after the initial sync (use the https://transition.security.microsoft.com portal in a separate browser session to compare)
8. Eventually, delete the previous workspace (historical data will be lost)

Note

No data is migrated from the commercial service.

## Feature parity with the commercial environment

Unless otherwise specified, new feature releases, including preview features, documented in [What's new with Defender for Identity](whats-new), will be available in GCC, GCC High, and DoD environments within 90 days of release in the Defender for Identity commercial environment. Preview features may not be supported in the GCC, GCC High, and DoD environments.

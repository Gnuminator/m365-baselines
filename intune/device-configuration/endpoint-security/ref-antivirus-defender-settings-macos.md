---
source: https://learn.microsoft.com/intune/device-configuration/endpoint-security/ref-antivirus-defender-settings-macos
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "ymPe2pHYAgbsPieFtxSVl1JV9Vc="
last_modified: Fri, 04 Dec 2026 21:44:54 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-configuration/endpoint-security/ref-antivirus-defender-settings-macos
sha256: c9cdcf8f183cd9e7f05eccbedf99a685dd6fcd6919cc696fe14f9056b8801085
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# macOS Antivirus policy settings for Microsoft Defender Antivirus for Intune - Microsoft Intune

View the *Microsoft Defender Antivirus* profile settings you can configure for Microsoft Defender for Endpoint for Mac in Microsoft Intune. For more information about these settings, see [Microsoft Defender for Endpoint for Mac](/en-us/windows/security/threat-protection/microsoft-defender-atp/microsoft-defender-atp-mac) in the Windows documentation.

Learn about using [Endpoint security policies](manage-policies) in Intune.

## Cloud delivered protection preferences

For details about these settings, see the settings entry in [Set preferences for Microsoft Defender for Endpoint on macOS](/en-us/microsoft-365/security/defender-endpoint/mac-preferences) in the Microsoft Defender for Endpoint documentation.

- **Enable / disable cloud delivered protection**

    - *Not configured* (*default*)
    - *Enabled*
    - *Disabled*
- **Enable / disable automatic sample submissions**

    - *Not configured* (*default*)
    - *Enabled*
    - *Disabled*
- **Diagnostic collection level**

    - *Not configured* (*default*)
    - *Optional*
    - *Required*
- **Automatic security intelligence updates**

    - *Not configured* (*default*)
    - *Enabled*
    - *Disabled*

## Antivirus engine

For details about these settings, see the settings entry in [Set preferences for Microsoft Defender for Endpoint on macOS](/en-us/microsoft-365/security/defender-endpoint/mac-preferences) in the Microsoft Defender for Endpoint documentation.

- **Enable real-time protection (deprecated)** - This setting is replaced by *Enforcement level*.

    - *Not configured* (*default*)
    - *Enabled*
    - *Disabled*
- **Enable passive mode (deprecated)** - This setting is replaced by *Enforcement level*.

    - *Not configured* (*default*)
    - *Enabled*
    - *Disabled*
- **Scan history size**

    - *Not configured* (*default*)
    - *Configured* - When configured, specify a number of entries to keep in scan history.
- **Scan results retention**

    - *Not configured* (*default*)
    - *Configured* - When configured, specify the number of days that results are retained in the scan history on the device.
- **Exclusions merge**

    - *Not configured* (*default*)
    - *Admin\_only*
    - *Merge*
- **Scan exclusions**

    - *Configured* (*default*)
    - *Not configured*
- **Threat type settings**

    - *Configured* (*default*)
    - *Not configured*
- **Threat type settings merge**

    - *Not configured* (*default*)
    - *Admin\_only*
    - *Merge*
- **Allowed threats**

    - *Not configured* (*default*)
    - *Configured*
- **Disallowed threat actions**

    - *Not configured* (*default*)
    - *Configured*
- **Degree of parallelism for on-demand scans**

    - *Configured* (*default*) (2)
    - *Not configured*
- **Enable file hash computation**

    - *False* (*default*)
    - *True*
    - *Not configured*
- **Run a scan after definitions are updated**

    - *Enabled* (*default*)
    - *Disabled*
    - *Not configured*
- **Scanning inside archive files**

    - *False* (*default*)
    - *True*
    - *Not configured*
- **Enforcement level**

    - *Passive* (*default*)
    - *Real time*
    - *On Demand*

## Network protection

- **Enforcement level**
    - *Audit* (*default*)
    - *Disabled*
    - *Block*
    - *Not configured*

## Tamper protection

- **Enforcement level**
    - *Audit* (*default*)
    - *Disabled*
    - *Block*
    - *Not configured*

## User interface preferences

For details about these settings, see the settings entry in [Set preferences for Microsoft Defender for Endpoint on macOS](/en-us/microsoft-365/security/defender-endpoint/mac-preferences) in the Microsoft Defender for Endpoint documentation.

- **Control sign-in to consumer version**

    - *Enabled* (*default*)
    - *Disabled*
    - *Not configured*
- **Show / hide status menu icon**

    - *Disabled* (*default*)
    - *Enabled*
    - *Not configured*
- **User initiated feedback**

    - *Enabled* (*default*)
    - *Disabled*
    - *Not configured*

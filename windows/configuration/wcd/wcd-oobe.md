---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-oobe
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "0gb9mARJPC8LqHsvH4djE7FYkbk="
last_modified: Fri, 04 Dec 2026 03:26:45 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-oobe
sha256: 4e53c4ff0a3b442874d1db37726cf4004141a7f4cd5fe193997e6f939c8e0984
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# OOBE

Use to configure settings for the [Out Of Box Experience (OOBE)](/en-us/windows-hardware/customize/desktop/customize-oobe).

## Applies to

| Setting | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| Desktop &gt; EnableCortanaVoice | ✅ |  |  |  |
| Desktop &gt; HideOobe | ✅ |  |  |  |

## EnableCortanaVoice

Use this setting to control whether Cortana voice-over is enabled during OOBE. The voice-over is disabled by default on Windows 10 Pro, Education, and Enterprise. The voice-over is enabled by default on Windows 10 Home. Select **True** to enable voice-over during OOBE, or **False** to disable voice-over during OOBE.

## HideOobe for desktop

When set to **True**, it hides the interactive OOBE flow for Windows 1.

Note

You must create a user account if you set the value to true or the device will not be usable.

When set to **False**, the OOBE screens are displayed.

---
source: https://learn.microsoft.com/windows/client-management/mdm/windowsautopilot-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JJ6oFMtMw6tLTbMZlqgj2uEKbPw="
last_modified: Fri, 04 Dec 2026 05:49:23 GMT
learn_updated_at: 2024-01-18T23:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/windowsautopilot-csp
sha256: 0cc79d9b3e7799b302a7d3a17dac16ae62a7d1e0baab9cb2cafb069382eedcf3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# WindowsAutopilot CSP

The table below shows the applicability of Windows:

| Edition | Windows 10 | Windows 11 |
| --- | --- | --- |
| Home | No | No |
| Pro | No | Yes |
| Windows SE | No | Yes |
| Business | No | Yes |
| Enterprise | No | Yes |
| Education | No | Yes |

Warning

Some information relates to pre-released product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

The WindowsAutopilot CSP exposes Windows Autopilot related device information. The WindowsAutopilot CSP collects hardware information about a device and formats it into a BLOB. This BLOB is used as input for calling Windows Autopilot Service to mark a device as remediation required if the device underwent a hardware change that affects its ability to use Windows Autopilot.

**./Vendor/MSFT/WindowsAutopilot**

Root node for the WindowsAutopilot configuration service provider. Supported operation is Get.

**HardwareMismatchRemediationData**

Interior node for the HardwareMismatchRemediationData configuration service provider. Collects hardware information about a device and returns it as an encoded string. This string is used as input for calling Windows Autopilot Service to remediate a device if the device underwent a hardware change that affects its ability to use Windows Autopilot.

Supported operation is Get.

---
source: https://learn.microsoft.com/defender-endpoint/analyzer-report
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Gx7qYpxjGn79rFOxc+EugB8z7a4="
last_modified: Mon, 14 Dec 2026 11:42:10 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/analyzer-report
sha256: 9cb0ed5c832e7edc09b4f027f34298ddaa31e9a7a0bd28bf01f2566f3d598d82
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understand the Client Analyzer HTML Report - Microsoft Defender for Endpoint

The client analyzer produces a report in HTML format. Learn how to review the report to identify potential sensor issues so that you can troubleshoot them.

## Example output

In this example, the [Defender for Endpoint Client Analyzer](overview-client-analyzer) produced information about a device that was onboarded to an expired Org ID and failed to reach a required Defender for Endpoint URL:

[![Screenshot shows the MDE Client Analyzer Results page.](media/147cbcf0f7b6f0ff65d200bf3e4674cb.png)](media/147cbcf0f7b6f0ff65d200bf3e4674cb.png#lightbox)

- At the top, the script version and script runtime are listed for reference.
- The **Device Information** section provides basic operating system and device identifiers to uniquely identify the device on which the analyzer has run.
- The **Endpoint Security Details** provides general information about Microsoft Defender for Endpoint-related processes including Microsoft Defender Antivirus and the sensor process. If important processes aren't online as expected, the color changes to red.

    [![Screenshot shows the Check Results Summary page.](media/85f56004dc6bd1679c3d2c063e36cb80.png)](media/85f56004dc6bd1679c3d2c063e36cb80.png#lightbox)
- On **Check Results Summary**, there's an aggregated count for error, warning, or informational events detected by the analyzer.
- On **Detailed Results**, there's a list, sorted by severity, with the results and the guidance based on the observations made by the analyzer.

## Open a support ticket to Microsoft and include the Analyzer results

To include analyzer result files [when opening a support ticket](contact-support#open-a-service-request), make sure you use the **Attachments** section and include the `MDEClientAnalyzerResult.zip` file:

[![Screenshot shows an attachment prompt.](media/508c189656c3deb3b239daf811e33741.png)](media/508c189656c3deb3b239daf811e33741.png#lightbox)

Note

If the file size is larger than 25 MB, the support engineer assigned to your case will provide a dedicated secure workspace to upload large files for analysis.

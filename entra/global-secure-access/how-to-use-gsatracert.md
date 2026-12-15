---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-use-gsatracert
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "r2ixVD/p5hNpFKcQsGxCC5VBS5U="
last_modified: Sat, 05 Dec 2026 09:50:48 GMT
learn_updated_at: 2026-12-02T13:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-use-gsatracert
sha256: bd59fb3e9516366f4afc2975518c7287c323f729059fc82afc25dc36fdc8799e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# GSATraceRT for Microsoft Entra Private Access - Global Secure Access

GSATraceRT helps administrators validate connectivity quality for Microsoft Entra Private Access. The diagnostic utility is included with the Global Secure Access client for Windows and supports Private Access traffic.

Use it to measure latency along the path toward the connector for a selected private resource. You can also measure download and upload throughput between the client and the Global Secure Access point of presence (PoP), or edge.

Use the graphical interface or command-line interface (CLI) to run diagnostics and review the results. Before you begin, review the client and Private Access requirements in the Prerequisites section.

## Prerequisites

- Global Secure Access client for Windows version 2.35.136 or later. For installation instructions, see [Install the Global Secure Access client for Windows](how-to-install-windows-client).
- Private Access enabled in your tenant policy and active on the endpoint.

For the version documented in this article, neither the graphical tool nor the CLI requires administrator elevation.

## Measure latency to a private resource

Use the **RTT** tab to view round-trip time (RTT) along the Private Access path in real time. The path visualization shows `Client -> PoP -> Private Access Gateway -> Connector`, with per-hop latency in milliseconds.

1. Open `GsaTracert.exe` at the following location to launch the **Private Access Diagnostic Tool**:

    ```text
    C:\Program Files\Global Secure Access Client\GSATracert\GsaTracert.exe
    ```
2. Select the **RTT** tab.
3. Enter the destination as an application ID or in `host:port` format.
4. Select **Run**.
5. Optionally, set the sample rate.
6. Review the hop-by-hop and total RTT results. The view includes current RTT, average, P95, and sample count, plus history entries with timestamps and path metrics.
7. To save the collected results, select **Export CSV**.

[![Screenshot of GSATraceRT RTT diagnostics showing per-hop latency, summary metrics, and measurement history.](media/how-to-use-gsatracert/gsatracert-rtt-diagnostics.png)](media/how-to-use-gsatracert/gsatracert-rtt-diagnostics.png#lightbox)

## Measure throughput to the Global Secure Access edge

Use the **Throughput** tab to measure download and upload throughput between the client and the Global Secure Access PoP. Unlike the RTT measurement, this measurement doesn't cover the complete path toward the connector.

1. Open `GsaTracert.exe` from `C:\Program Files\Global Secure Access Client\GSATracert\` if the tool isn't already open.
2. Select the **Throughput** tab.
3. Set **Payload (MiB)**.
4. Select **Run**.
5. Review the download and upload throughput values in Mbps. The view also includes average and P95 download and upload throughput, PoP location, and history.
6. To save the results, select **Export CSV**.

[![Screenshot of GSATraceRT throughput diagnostics showing payload controls, download and upload results, and history.](media/how-to-use-gsatracert/gsatracert-throughput-diagnostics.png)](media/how-to-use-gsatracert/gsatracert-throughput-diagnostics.png#lightbox)

## Run diagnostics from the command line

Use `GsaTracertCli.exe` to run diagnostics from the command line. The CLI is installed at `C:\Program Files\Global Secure Access Client\GSATracertCli\GsaTracertCli.exe`.

1. Open Command Prompt.
2. Run the following command to display the CLI syntax and options:

    ```cmd
    "C:\Program Files\Global Secure Access Client\GSATracertCli\GsaTracertCli.exe" --help
    ```

    The command syntax is:

    ```text
    Usage: GsaTracertCli.exe [OPTIONS]
    ```
3. Choose the private resource to probe. Use `--app-id <ID>` for an application ID or `--host <HOST>` for a destination in `host:port` format. Don't provide `--app-id` alongside `--host`.
4. Run the executable with your selected options. Use the following table to choose the probe count, logging, or throughput options.

| Option | Description |
| --- | --- |
| `-h, --help` | Prints help information. |
| `--app-id <ID>` | Specifies the Private Access backend application ID to probe. Don't provide this option alongside `--host`. |
| `--host <HOST>` | Specifies the Private Access backend destination in `host:port` format. The host can be an IP address or a domain name. |
| `-n, --count <COUNT>` | Specifies the number of times to run the probe, in the range `1..10`. |
| `--log <PATH>` | Specifies the path to the log file. If you omit this option or specify an invalid path, no logging is performed. |
| `--preview-speedtest` | Enables experimental throughput (speed-test) measurement. |
| `--preview-payload-size <SIZE>` | Specifies the payload size in MiB for throughput measurements. |

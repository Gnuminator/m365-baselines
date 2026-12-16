---
source: https://learn.microsoft.com/defender-endpoint/troubleshoot-collect-support-log
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "/7x3kJImQmefhFsxt3QiRBasfNM="
last_modified: Mon, 14 Dec 2026 13:39:28 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/troubleshoot-collect-support-log
sha256: df0e6d24d3098f41cd3ccae683d7483c53fb0df853d316ded3648a964fceaf3d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Collect support logs in Microsoft Defender for Endpoint using live response - Microsoft Defender for Endpoint

When contacting support, you might be asked to provide the output package of the Microsoft Defender for Endpoint Client Analyzer tool.

This article provides instructions on how to run the tool via Live Response on Windows and on Linux machines.

## Windows

1. Download and fetch the required scripts available from within the **Tools** subdirectory of the [Microsoft Defender for Endpoint Client Analyzer](https://aka.ms/MDEClientAnalyzerPreview).

    For example, to get the basic sensor and device health logs, fetch `..\Tools\MDELiveAnalyzer.ps1`.

    - If you require additional logs related to Microsoft Defender Antivirus, then use `..\Tools\MDELiveAnalyzerAV.ps1`.
    - If you require [Microsoft Endpoint Data Loss Prevention](/en-us/purview/endpoint-dlp-learn-about) related logs, then use `..\Tools\MDELiveAnalyzerDLP.ps1`.
    - If you require network and [Windows Filter Platform](/en-us/windows-hardware/drivers/network/windows-filtering-platform-architecture-overview) related logs, then use `..\Tools\MDELiveAnalyzerNet.ps1`.
    - If you require [Process Monitor](/en-us/sysinternals/downloads/procmon) logs, then use `..\Tools\MDELiveAnalyzerAppCompat.ps1`.
2. Initiate a [Live Response session](/en-us/defender-endpoint/live-response#initiate-a-live-response-session-on-a-device) on the machine you need to investigate.
3. Select **Upload file to library**.

    [![The upload file](media/upload-file.png)](media/upload-file.png#lightbox)
4. Select **Choose file**. [![The choose file button-1](media/choose-file.png)](media/choose-file.png#lightbox)
5. Select the downloaded file named `MDELiveAnalyzer.ps1`, and then select on **Confirm**.

    [![The choose file button-2](media/analyzer-file.png)](media/analyzer-file.png#lightbox)

    Repeat this step for the `MDEClientAnalyzerPreview.zip` file.
6. While still in the LiveResponse session, use the following commands to run the analyzer and collect the resulting file.

    ```console
    Putfile MDEClientAnalyzerPreview.zip
    Run MDELiveAnalyzer.ps1
    GetFile "C:\ProgramData\Microsoft\Windows Defender Advanced Threat Protection\Downloads\MDECA\MDEClientAnalyzerResult.zip"
    ```

    [![Image of commands.](media/analyzer-commands.png)](media/analyzer-commands.png#lightbox)

### Additional information

- The latest *preview* version of MDE Client Analyzer can be downloaded at https://aka.ms/MDEClientAnalyzerPreview.
- For more information on gathering data locally on a machine in case the machine isn't communicating with Microsoft Defender for Endpoint cloud services, or doesn't appear in Microsoft Defender for Endpoint portal as expected, see [Verify client connectivity to Microsoft Defender for Endpoint service URLs](verify-connectivity).
- As described in [Live response command examples](/en-us/defender-endpoint/live-response-command-examples), you might want to use the `&` symbol at the end of the command to collect logs as a background action:

    ```console
    Run MDELiveAnalyzer.ps1&
    ```

## Linux

Use either the binary Live Response action pair, which doesn't require Python, or the Python action pair. Each installer downloads and validates the required Client Analyzer package on the device.

### Prerequisites

- The binary actions require `curl`, `find`, `mktemp`, `od`, `sha256sum`, `stat`, `unzip`, and standard POSIX shell utilities. They don't require `python3`.
- The Python actions require `python3` in addition to the common prerequisites.
- The device must be able to reach the Microsoft download endpoint over HTTPS. If it can't, use the local workflow in [Run the client analyzer on Linux](/en-us/defender-endpoint/run-analyzer-linux) with a package location that the device can reach.

Choose one of the following workflows for the collection.

### Option 1: Binary Client Analyzer

#### Install the binary Client Analyzer

1. Download the two binary action files:

    - [InstallXMDEClientAnalyzer.sh](https://github.com/microsoft/mdatp-xplat/blob/master/linux/LiveResponse/ClientAnalyzer/InstallXMDEClientAnalyzer.sh)
    - [MDESupportTool.sh](https://github.com/microsoft/mdatp-xplat/blob/master/linux/LiveResponse/ClientAnalyzer/MDESupportTool.sh)
2. If you prepare the action files on Windows, convert them to Unix line endings.
3. Upload both files to the Live Response library. Each action is self-contained.
4. Start a [Live Response session](/en-us/defender-endpoint/live-response#initiate-a-live-response-session-on-a-device), and run the installer without parameters:

    ```console
    run InstallXMDEClientAnalyzer.sh
    ```
5. Copy the workspace ID printed by the installer. It has the format `mde-client-analyzer-binary-` followed by 16 lowercase hexadecimal characters.

#### Run the binary Client Analyzer

Run the matching support action with exactly the workspace ID from the installer:

```console
run MDESupportTool.sh -parameters "mde-client-analyzer-binary-<workspace-id>"
```

The action selects the appropriate amd64 or arm64 package and starts diagnostic collection.

### Option 2: Python Client Analyzer

#### Install the Python Client Analyzer

1. Download the two Python action files:

    - [InstallXMDEPythonClientAnalyzer.sh](https://github.com/microsoft/mdatp-xplat/blob/master/linux/LiveResponse/ClientAnalyzer/InstallXMDEPythonClientAnalyzer.sh)
    - [MDEPythonSupportTool.sh](https://github.com/microsoft/mdatp-xplat/blob/master/linux/LiveResponse/ClientAnalyzer/MDEPythonSupportTool.sh)
2. If you prepare the action files on Windows, convert them to Unix line endings.
3. Upload both files to the Live Response library. Each action is self-contained.
4. Start a [Live Response session](/en-us/defender-endpoint/live-response#initiate-a-live-response-session-on-a-device), and run the installer without parameters:

    ```console
    run InstallXMDEPythonClientAnalyzer.sh
    ```
5. Copy the workspace ID printed by the installer. It has the format `mde-client-analyzer-python-` followed by 16 lowercase hexadecimal characters.

#### Run the Python Client Analyzer

Run the matching support action with exactly the workspace ID from the installer:

```console
run MDEPythonSupportTool.sh -parameters "mde-client-analyzer-python-<workspace-id>"
```

The action starts diagnostic collection.

### Retrieve the diagnostic package

The runner prints its private run-directory path before it starts the Client Analyzer. After the action finishes, retrieve the generated diagnostic archive from that directory. Use the archive filename reported by the analyzer.

```output
Client Analyzer run directory: /var/tmp/<workspace-id>/runs/run-<run-id>
```

```console
GetFile "<run-directory>/<diagnostic-archive>.zip"
```

Successful workspaces aren't automatically removed by these actions, and the actions don't define a fixed cleanup interval. Retrieve the archive promptly, and follow your organization's `/var/tmp` retention and cleanup policy. If the analyzer reports an error, use the error output and the [Run the client analyzer on Linux](/en-us/defender-endpoint/run-analyzer-linux) guidance to troubleshoot the device.

### Security and lifecycle

- The installer creates a randomized private workspace below `/var/tmp`, validates the downloaded package and entrypoint, and writes a completion record only after setup succeeds.
- The runner revalidates the workspace, completion record, ownership, permissions, and entrypoint digest immediately before execution.
- Rerun the installer if the workspace is removed by a local cleanup policy or the runner reports a validation failure.
- Replace both action files for the selected package in the Live Response library when a new version is published. Previously uploaded files and downloaded packages don't update automatically.

This guidance applies only to Linux Live Response actions.

---
source: https://learn.microsoft.com/defender-endpoint/security-intelligence-update-tshoot
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "nWlIu/malYHftX5saZn4YewKKr0="
last_modified: Sat, 05 Dec 2026 09:22:28 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/security-intelligence-update-tshoot
sha256: 448a1db09d1ac05cc41fbf70d9397a9d22a31f3f9137be6498c12cea9f242a1b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Security Intelligence update troubleshooting from Microsoft Update source - Microsoft Defender for Endpoint

Use this article to learn how to troubleshoot security intelligence updates for Microsoft Defender Antivirus when the first source is from Microsoft Update (formerly known as Windows Update). Follow these steps to troubleshoot issues with getting your security intelligence updates:

1. Make sure that the URLs needed for security intelligence updates are allowed thru the firewall or proxy. See the Defender for Endpoint URL spreadsheets in [Configure your network environment to ensure connectivity with Defender for Endpoint service](configure-environment).

    If you're only using Microsoft Defender Antivirus, see the **Windows Update** section in [Manage connection endpoints for Windows 11 Enterprise](/en-us/windows/privacy/manage-windows-11-endpoints).
2. Make sure that the URLs you reviewed during the previous step aren't SSL inspected. Otherwise, you might see the following error in the event log:

    ```properties

    Source: Windows Defender

    Event ID: 2001

    Microsoft Defender Antivirus has encountered an error trying to update security intelligence.

    Error code: 0x80072ee7

    Error description: The server name or address could not be resolved.

    ```

    What is error code `0x80072ee7`?

    ```properties

    C:\>err 0x80072ee7

    # as an HRESULT: Severity: FAILURE (1), Facility: 0x7, Code 0x2ee7

    # for hex 0x2ee7 / decimal 12007 :

    ERROR_INTERNET_NAME_NOT_RESOLVED                              inetmsg.h

    ERROR_INTERNET_NAME_NOT_RESOLVED                              wininet.h

    ```
3. Make sure that the services needed for Windows Update are started. These services include:

    - Windows Update service
    - Background Intelligence Transfer Service (BITS)
4. If you're using a [Fallback order](manage-protection-updates-microsoft-defender-antivirus) policy, make sure that *Microsoft Update* (`MicrosoftUpdateServer`) is the first item in the list.
5. Gather diagnostic data from the [Microsoft Defender for Endpoint Client Analyzer tool](overview-client-analyzer).

    - If you have Microsoft Defender for Endpoint Plan 2 and access to Live Response, you can gather the diagnostic data remotely. See [Collect support logs in Microsoft Defender for Endpoint using live response](troubleshoot-collect-support-log).
    - If you have Microsoft Defender for Endpoint Plan 1 or only Microsoft Defender Antivirus, you can gather the diagnostic data using the client analyzer on Windows. See [Run the client analyzer on Windows](run-analyzer-windows).
    - If either method doesn't work for you, use Microsoft Defender Antivirus diagnostic data collection. See [Collect Microsoft Defender Antivirus diagnostic data](collect-diagnostic-data).
6. When you have your diagnostic data, convert the `WindowsUpdate.etl` logs into a human readable format by using the PowerShell command, [Get-WindowsUpdateLog](/en-us/powershell/module/windowsupdate/get-windowsupdatelog). Use that information to troubleshoot issues with security intelligence updates.

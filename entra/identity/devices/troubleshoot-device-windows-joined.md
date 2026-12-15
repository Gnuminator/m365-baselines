---
source: https://learn.microsoft.com/entra/identity/devices/troubleshoot-device-windows-joined
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "1oECGQQXQW17JrOnr3LflmRd75Q="
last_modified: Sat, 05 Dec 2026 09:53:26 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-device-windows-joined
sha256: 59f442492ba585cdc21774a7b8ba70fdb5ef9f0376211d3ee40300b4d82430e5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot registered, hybrid, and Microsoft Entra joined Windows machines - Microsoft Entra ID

If you have a Windows 11 or Windows 10 device that isn't working with Microsoft Entra ID correctly, start your troubleshooting here.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Reports Reader](../role-based-access-control/permissions-reference#reports-reader).
2. Browse to **Entra ID** &gt; **Devices** &gt; **All devices** &gt; **Diagnose and solve problems**.
3. Select **Troubleshoot** under the **Windows 10+ related issue** troubleshooter. [![A screenshot showing the Windows troubleshooter located in the diagnose and solve pane.](media/troubleshoot-device-windows-joined/devices-troubleshoot-windows.png)](media/troubleshoot-device-windows-joined/devices-troubleshoot-windows.png#lightbox)
4. Select **instructions** and follow the steps to download, run, and collect the required logs for the troubleshooter to analyze.
5. Return to the Microsoft Entra admin center when you collect and zip the `authlogs` folder and contents.
6. Select **Browse** and choose the zip file you wish to upload. [![A screenshot showing how to browse to select the logs gathered in the previous step to allow the troubleshooter to make recommendations.](media/troubleshoot-device-windows-joined/devices-troubleshoot-windows-upload.png)](media/troubleshoot-device-windows-joined/devices-troubleshoot-windows-upload.png#lightbox)

The troubleshooter will review the contents of the file you uploaded and provide suggested next steps. These next steps might include links to documentation or contacting support for further assistance.

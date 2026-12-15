---
source: https://learn.microsoft.com/windows-365/enterprise/retry-citrix-agent-installation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "E6xFsMWFVmZRiXZiCVjEHGl20Yk="
last_modified: Sat, 05 Dec 2026 08:16:20 GMT
learn_updated_at: 2026-04-09T20:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/retry-citrix-agent-installation
sha256: 8e113d68f55714d6196091755eb1a49d083d2032b52254283bfec2cb650b11af
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Retry Citrix agent installation in Windows 365 Enterprise

If provisioning for a Citrix HDX Plus Cloud PC succeeds, but the Citrix agent installation fails, you can retry installing the Citrix agent. You don't need to reprovision the Cloud PC.

To retry the Citrix agent installation, follow these steps:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Devices** &gt; **All Cloud PCs**.
3. Make sure that the **Third party connector** column is displayed. You can add this column by selecting **Columns** &gt; **Third party connector**.
4. In the **Third party connector** column, locate a row that says **Citrix install failed**.
5. Select the warning (like **Provisioned with warning**) in the **Status** column. ![Screenshot of Citrix warning](media/rety-citrix-agent-installation/citrix-warning.png)
6. In the new pane, select **Retry Citrix agent installation**. Because the Cloud PC was successfully provisioned, you don't need to retry provisioning.

    ![Screenshot of Retry Citrix agent installation](media/rety-citrix-agent-installation/retry-install.png)

For more information about Citrix, see [Set up Citrix HDX Plus for Windows 365 Enterprise](set-up-citrix).

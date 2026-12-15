---
source: https://learn.microsoft.com/windows/security/operating-system-security/system-security/windows-defender-security-center/wdsc-family-options
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "6p9J3Vpgue9BQtT/wMWme2mA3cc="
last_modified: Sat, 05 Dec 2026 16:59:17 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/system-security/windows-defender-security-center/wdsc-family-options
sha256: 23c7fc57f81d57fc4c6697c6504129cd5bab1bc24377b8ec5de27161f04152be
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Family options in Windows Security

The **Family options** section contains links to settings and further information for parents of a Windows PC. It isn't intended for enterprise or business environments.

Home users can learn more at the [Help protection your family online in Windows Security article at support.microsoft.com](https://support.microsoft.com/help/4013209/windows-10-protect-your-family-online-in-windows-defender)

This section can be hidden from users of the machine. This option can be useful if you don't want users in your organization to see or have access to this section.

## Hide the Family options section

You can choose to hide the entire section by using Group Policy. When hidden, this section doesn't appear on the home page of **Windows Security**, and its icon isn't shown on the navigation bar on the side.

Important

You must have Windows 10, version 1709 or later. The ADMX/ADML template files for earlier versions of Windows don't include these Group Policy settings.

1. On your Group Policy management machine, open the [Group Policy Management Console](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc731212%28v=ws.11%29). Right-click the Group Policy Object (GPO) you want to configure and select **Edit**.
2. In **Group Policy Management Editor**, go to **Computer configuration** and select **Administrative templates**.
3. Expand the tree to **Windows components &gt; Windows Security &gt; Family options**.
4. Open the **Hide the Family options area** setting and set it to **Enabled**. Select **OK**.
5. [Deploy](/en-us/windows/win32/srvnodes/group-policy) the updated GPO as you normally do.

Note

If you hide all sections, then **Windows Security** shows a restricted interface, as in the following screenshot:

![Screenshot of the Windows Security with all sections hidden by Group Policy.](images/wdsc-all-hide.png)

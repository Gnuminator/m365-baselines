---
source: https://learn.microsoft.com/windows/security/operating-system-security/system-security/windows-defender-security-center/wdsc-device-performance-health
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "etCcxat5Lj7VnUxgCyr7f1JPJkM="
last_modified: Sat, 05 Dec 2026 17:28:22 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/system-security/windows-defender-security-center/wdsc-device-performance-health
sha256: dea3ac4e893d8edce1a81abe084042dca05c983175718a81ea50cefead130f5c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Device & performance health in Windows Security

The **Device performance & health** section contains information about hardware, devices, and drivers related to the machine.

This section can be hidden from users of the machine. This option can be useful if you don't want users in your organization to have access to user-configured options for the features shown in the section.

## Hide the Device performance & health section

You can choose to hide the entire section by using Group Policy. When hidden, this section doesn't appear on the home page of **Windows Security**, and its icon isn't shown on the navigation bar on the side.

Important

You must have Windows 10, version 1709 or later. The ADMX/ADML template files for earlier versions of Windows don't include these Group Policy settings.

1. On your Group Policy management machine, open the [Group Policy Management Console](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc731212%28v=ws.11%29). Right-click the Group Policy Object (GPO) you want to configure and select **Edit**.
2. In **Group Policy Management Editor**, go to **Computer configuration** and select **Administrative templates**.
3. Expand the tree to **Windows components &gt; Windows Security &gt; Device performance and health**.
4. Open the **Hide the Device performance and health area** setting and set it to **Enabled**. Select **OK**.
5. [Deploy](/en-us/windows/win32/srvnodes/group-policy) the updated GPO as you normally do.

Note

If you hide all sections, then **Windows Security** shows a restricted interface, as in the following screenshot:

![Screenshot of the Windows Security with all sections hidden by Group Policy.](images/wdsc-all-hide.png)

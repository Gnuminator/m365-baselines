---
source: https://learn.microsoft.com/defender-endpoint/microsoft-defender-antivirus-ring-deployment-group-policy-microsoft-update
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "e1RnONRGY6p34EWdub3uBTkEN3A="
last_modified: Sat, 05 Dec 2026 09:22:18 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-antivirus-ring-deployment-group-policy-microsoft-update
sha256: 0a7d21da0a5df8aa44b1b2582a35ca74ff38e5a26f211b47ee2fc82216590e82
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Production ring deployment using Group Policy and Microsoft Update (MU) - Microsoft Defender for Endpoint

Microsoft Defender for Endpoint is an enterprise endpoint security platform designed to help enterprise networks prevent, detect, investigate, and respond to advanced threats.

Tip

Microsoft Defender for Endpoint is available in two plans, Defender for Endpoint Plan 1 and Plan 2. A new Microsoft Defender Vulnerability Management add-on is now available for Plan 2.

## Prerequisites

Review the *read me* article at [Readme](https://github.com/microsoft/defender-updatecontrols/blob/main/README.md) https://github.com/microsoft/defender-updatecontrols/blob/main/README.md

Download the latest Windows Defender .admx and .adml

- [WindowsDefender.admx](https://github.com/microsoft/defender-updatecontrols/blob/main/WindowsDefender.admx)
- [WindowsDefender.adml](https://github.com/microsoft/defender-updatecontrols/blob/main/WindowsDefender.adml)

Copy the latest .admx and .adml to the Domain Controller [Central Store](/en-us/troubleshoot/windows-client/group-policy/create-and-manage-central-store#the-central-store).

### Supported operating systems

- Windows
- Windows Server

## Setting up the Pilot (UAT/Test/QA) environment

This section describes the process for setting up the pilot UAT / Test / QA environment.

[![Screenshot that shows an example schedule for Microsoft Defender Antivirus ring deployments in Group Policy and Microsoft Updates environments.](media/microsoft-defender-antivirus-deploy-ring-gp-mu-schedule.png)](media/microsoft-defender-antivirus-deploy-ring-gp-mu-schedule.png#lightbox)

Note

Security intelligence update (SIU) is equivalent to signature updates, which is the same as definition updates.

On about 10-500 Windows and/or Windows Server systems, depending on how many total systems that you all have, perform the following tasks.

Note

If you have a Citrix environment, include at least 1 Citrix VM (non-persistent) and/or (persistent)

In [Group Policy Management Console](/en-us/previous-versions/windows/it-pro/windows-server-2012-R2-and-2012/dn265969%28v=ws.11%29) (GPMC, GPMC.msc), create or append to your Microsoft Defender Antivirus policy.

1. Edit your Microsoft Defender Antivirus policy. For example, edit *MDAV\_Settings\_Pilot*. Go to **Computer Configuration** &gt; **Policies** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Microsoft Defender Antivirus**. There are three related options:

    | Feature | Recommendation for the pilot systems |
    | --- | --- |
    | Select the channel for Microsoft Defender daily **Security Intelligence updates** | Current Channel (Staged) |
    | Select the channel for Microsoft Defender monthly **Engine updates** | Beta Channel |
    | Select the channel for Microsoft Defender monthly **Platform updates** | Beta Channel |

    The three options are shown in the following figure.

    [![Screenshot that shows a screen capture of the pilot Computer Configuration &gt; Policies &gt; Administrative Templates &gt; Windows Components &gt; Microsoft Defender Antivirus update channels.](media/microsoft-defender-antivirus-deploy-ring-gp-microsoft-defender-antivirus-channels.png)](media/microsoft-defender-antivirus-deploy-ring-gp-microsoft-defender-antivirus-channels.png#lightbox)

    For more information, see [Manage the gradual rollout process for Microsoft Defender updates](manage-gradual-rollout)
2. Go to **Computer Configuration** &gt; **Policies** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Microsoft Defender Antivirus**.
3. For *intelligence* updates, double-click **Select the channel for Microsoft Defender monthly intelligence updates**.

    [![Screenshot that shows a screen capture of the Select the channel for Microsoft Defender monthly intelligence updates page with Enabled and Current Channel (Staged) selected.](media/microsoft-defender-antivirus-deploy-ring-gp-microsoft-defender-antivirus-channel-staged.png)](media/microsoft-defender-antivirus-deploy-ring-gp-microsoft-defender-antivirus-channel-staged.png#lightbox)
4. On the **Select the channel for Microsoft Defender monthly intelligence updates** page, select **Enabled**, and in **Options**, select **Current Channel (Staged)**.
5. Select **Apply**, and then select **OK**.
6. Go to **Computer Configuration** &gt; **Policies** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Microsoft Defender Antivirus**.
7. For *engine* updates, double-click **Select the channel for Microsoft Defender monthly engine updates**.
8. On the **Select the channel for Microsoft Defender monthly Platform updates** page, select **Enabled**, and in **Options**, select **Beta Channel**.
9. Select **Apply**, and then select **OK**.
10. For *platform* updates, double-click **Select the channel for Microsoft Defender monthly Platform updates**.
11. On the **Select the channel for Microsoft Defender monthly Platform updates** page, select **Enabled**, and in **Options**, select **Beta Channel**. These two settings are shown in the following figure:
12. Select **Apply**, and then select **OK**.

### Related articles

- [Antivirus profiles - Devices managed by Microsoft Intune](/en-us/intune/intune-service/protect/endpoint-security-antivirus-policy#antivirus-profiles)
- [Use Endpoint security Antivirus policy to manage Microsoft Defender update behavior (Preview)](/en-us/intune/intune-service/fundamentals/whats-new#use-endpoint-security-antivirus-policy-to-manage-microsoft-defender-update-behavior-preview)
- [Manage the gradual rollout process for Microsoft Defender updates](manage-gradual-rollout#manage-the-gradual-rollout-process-for-microsoft-defender-updates)

## Setting up the production environment

1. In [Group Policy Management Console](/en-us/previous-versions/windows/it-pro/windows-server-2012-R2-and-2012/dn265969%28v=ws.11%29) (GPMC, GPMC.msc), go to **Computer Configuration** &gt; **Policies** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Microsoft Defender Antivirus**.

    [![Screenshot that shows a screen capture of the production Computer Configuration &gt; Policies &gt; Administrative Templates &gt; Windows Components &gt; Microsoft Defender Antivirus update channels.](media/microsoft-defender-antivirus-deploy-ring-gp-microsoft-defender-antivirus-channels.png)](media/microsoft-defender-antivirus-deploy-ring-gp-microsoft-defender-antivirus-channels.png#lightbox)
2. Set the three policies as follows:

    | Feature | Recommendation for the production systems | Remarks |
    | --- | --- | --- |
    | Select the channel for Microsoft Defender daily **Security Intelligence updates** | Current Channel (Broad) | This setting provides you with 3 hours of time to find an FP and prevent the production systems from getting an incompatible signature update. |
    | Select the channel for Microsoft Defender monthly **Engine updates** | Critical – Time delay | Updates are delayed by two days. |
    | Select the channel for Microsoft Defender monthly **Platform updates** | Critical – Time delay | Updates are delayed by two days. |
3. For *intelligence* updates, double-click **Select the channel for Microsoft Defender monthly intelligence updates**.
4. On the **Select the channel for Microsoft Defender monthly intelligence updates** page, select **Enabled**, and in **Options**, select **Current Channel (Broad)**.

    [![Screenshot that shows a screen capture of the Select the channel for Microsoft Defender monthly intelligence updates page with Enabled and Current Channel (Staged) selected.](media/microsoft-defender-antivirus-deploy-ring-gp-microsoft-defender-antivirus-channel-staged.png)](media/microsoft-defender-antivirus-deploy-ring-gp-microsoft-defender-antivirus-channel-staged.png#lightbox)
5. Select **Apply**, and then select **OK**.
6. For *engine* updates, double-click **Select the channel for Microsoft Defender monthly engine updates**.
7. On the **Select the channel for Microsoft Defender monthly Platform updates** page, select **Enabled**, and in **Options**, select **Critical – Time delay**.
8. Select **Apply**, and then select **OK**.
9. For *platform* updates, double-click **Select the channel for Microsoft Defender monthly Platform updates**.
10. On the **Select the channel for Microsoft Defender monthly Platform updates** page, select **Enabled**, and in **Options**, select **Critical – Time delay**.
11. Select **Apply**, and then select **OK**.

## If you encounter problems

If you encounter problems with your deployment, create or append your Microsoft Defender Antivirus policy:

1. In [Group Policy Management Console](/en-us/previous-versions/windows/it-pro/windows-server-2012-R2-and-2012/dn265969%28v=ws.11%29) (GPMC, GPMC.msc), create or append to your Microsoft Defender Antivirus policy using the following setting:

    Go to **Computer Configuration** &gt; **Policies** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Microsoft Defender Antivirus** &gt; (administrator-defined) *PolicySettingName*. For example, *MDAV\_Settings\_Production*, right-click, and then select **Edit**. **Edit** for **MDAV\_Settings\_Production** is shown in the following figure:

    [![Screenshot that shows a screen capture of the administrator-defined Microsoft Defender Antivirus policy Edit option.](media/microsoft-defender-antivirus-deploy-ring-group-policy-wsus-gp-policy-edit.png)](media/microsoft-defender-antivirus-deploy-ring-group-policy-wsus-gp-policy-edit.png#lightbox)
2. Select **Define the order of sources for downloading security intelligence updates**.
3. Select the radio button named **Enabled**.
4. Under **Options:**, change the entry to *FileShares*, select **Apply**, and then select **OK**. This change is shown in the following figure:

    [![Screenshot that shows a screen capture of the Define the order of sources for downloading security intelligence updates page.](media/microsoft-defender-antivirus-deploy-ring-group-policy-wsus-gp-policy-define-order.png)](media/microsoft-defender-antivirus-deploy-ring-group-policy-wsus-gp-policy-define-order.png#lightbox)
5. Select **Define the order of sources for downloading security intelligence updates**.
6. Select the radio button named **Disabled**, select **Apply**, and then select **OK**. The disabled option is shown in the following figure:

    [![Screenshot that shows a screen capture of the Define the order of sources for downloading security intelligence updates page with Security Intelligence updates disabled.](media/microsoft-defender-antivirus-deploy-ring-group-policy-wsus-gp-policy-disabled.png)](media/microsoft-defender-antivirus-deploy-ring-group-policy-wsus-gp-policy-disabled.png#lightbox)
7. The change is active when Group Policy updates. There are two methods to refresh Group Policy:

    - From the command line, run the Group Policy update command. For example, run `gpupdate / force`. For more information, see [gpupdate](/en-us/windows-server/administration/windows-commands/gpupdate)
    - Wait for Group Policy to automatically refresh. Group Policy refreshes every 90 minutes +/- 30 minutes.

    If you have multiple forests/domains, force replication or wait 10-15 minutes. Then force a Group Policy Update from the Group Policy Management Console.

    - Right-click on an organizational unit (OU) that contains the machines (for example, Desktops), select **Group Policy Update**. This UI command is the equivalent of doing a gpupdate.exe /force on every machine in that OU. The feature to force Group Policy to refresh is shown in the following figure:

        [![Screenshot that shows a screen capture of the Group Policy Management console, initiating a forced update.](media/microsoft-defender-antivirus-deploy-ring-group-policy-wsus-gp-management-console.png)](media/microsoft-defender-antivirus-deploy-ring-group-policy-wsus-gp-management-console.png#lightbox)
8. After the issue is resolved, set the **Signature Update Fallback Order** back to the original setting. `InternalDefinitionUpdateServder|MicrosoftUpdateServer|MMPC|FileShare`.

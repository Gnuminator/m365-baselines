---
source: https://learn.microsoft.com/windows/security/operating-system-security/network-security/windows-firewall/configure-logging
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "L43J6Myvn4zqAVI68siCQAcGV0Y="
last_modified: Fri, 04 Dec 2026 07:43:43 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/configure-logging
sha256: a1104b82095ebedd053a1615b22f37674f014633f6f657c75213ed3b5911ab0d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Windows Firewall logging

To configure Windows Firewall to log dropped packets or successful connections, you can use:

- Configuration Service Provider (CSP), using an MDM solution like Microsoft Intune
- Group policy (GPO)

The following instructions provide details about how to configure your devices. Select the option that best suits your needs.

# [Intune/CSP](#tab/intune)
1. Sign into the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431)
2. Go to **Endpoint security** &gt; **Firewall** &gt; **Create policy** &gt; **Windows 10, Windows 11, and Windows Server** &gt; **Windows Firewall** &gt; **Create**
3. Enter a name and, optionally, a description &gt; **Next**
4. Under **Configuration settings**, for each network location type (*Domain*, *Private*, *Public*), configure:
    - **Log file path**
    - **Enable log dropped packets**
    - **Enable log success connections**
    - **Log max file size**
5. Select **Next** &gt; **Next**
6. Assign the policy to a group that contains as members the devices or users that you want to configure &gt; **Next** &gt; **Create**

Tip

If you prefer you can also use a [Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) to configure Windows Firewall logging.

Alternatively, you can configure devices using a [custom policy](/en-us/mem/intune/configuration/custom-settings-windows-10) with the [Firewall CSP](/en-us/windows/client-management/mdm/firewall-csp).

| Network profile | Setting |
| --- | --- |
| *Domain* | Setting name: [EnableLogDroppedPackets](/en-us/windows/client-management/mdm/firewall-csp#mdmstoredomainprofileenablelogdroppedpackets) OMA-URI: `./Vendor/MSFT/Firewall/MdmStore/DomainProfile/EnableLogDroppedPackets` |
| *Domain* | Setting name: [LogFilePath](/en-us/windows/client-management/mdm/firewall-csp#mdmstoredomainprofilelogfilepath) OMA-URI: `./Vendor/MSFT/Firewall/MdmStore/DomainProfile/LogFilePath` |
| *Domain* | Setting name: [EnableLogSuccessConnections](/en-us/windows/client-management/mdm/firewall-csp#mdmstoredomainprofileenablelogsuccessconnections) OMA-URI: `./Vendor/MSFT/Firewall/MdmStore/DomainProfile/EnableLogSuccessConnections` |
| *Domain* | Setting name: [LogMaxFileSize](/en-us/windows/client-management/mdm/firewall-csp#mdmstoredomainprofilelogmaxfilesize) OMA-URI: `./Vendor/MSFT/Firewall/MdmStore/DomainProfile/LogMaxFileSize` |
| *Private* | Setting name: [EnableLogDroppedPackets](/en-us/windows/client-management/mdm/firewall-csp#mdmstoreprivateprofileenablelogdroppedpackets) OMA-URI: `./Vendor/MSFT/Firewall/MdmStore/PrivateProfile/EnableLogDroppedPackets` |
| *Private* | Setting name: [LogFilePath](/en-us/windows/client-management/mdm/firewall-csp#mdmstoreprivateprofilelogfilepath) OMA-URI: `./Vendor/MSFT/Firewall/MdmStore/PrivateProfile/LogFilePath` |
| *Private* | Setting name: [EnableLogSuccessConnections](/en-us/windows/client-management/mdm/firewall-csp#mdmstoreprivateprofileenablelogsuccessconnections) OMA-URI: `./Vendor/MSFT/Firewall/MdmStore/PrivateProfile/EnableLogSuccessConnections` |
| *Private* | Setting name: [LogMaxFileSize](/en-us/windows/client-management/mdm/firewall-csp#mdmstoreprivateprofilelogmaxfilesize) OMA-URI: `./Vendor/MSFT/Firewall/MdmStore/PrivateProfile/LogMaxFileSize` |
| *Public* | Setting name: [EnableLogDroppedPackets](/en-us/windows/client-management/mdm/firewall-csp#mdmstorepublicprofileenablelogdroppedpackets) OMA-URI: `./Vendor/MSFT/Firewall/MdmStore/PublicProfile/EnableLogDroppedPackets` |
| *Public* | Setting name: [LogFilePath](/en-us/windows/client-management/mdm/firewall-csp#mdmstorepublicprofilelogfilepath) OMA-URI: `./Vendor/MSFT/Firewall/MdmStore/PublicProfile/LogFilePath` |
| *Public* | Setting name: [EnableLogSuccessConnections](/en-us/windows/client-management/mdm/firewall-csp#mdmstorepublicprofileenablelogsuccessconnections) OMA-URI: `./Vendor/MSFT/Firewall/MdmStore/PublicProfile/EnableLogSuccessConnections` |
| *Public* | Setting name: [LogMaxFileSize](/en-us/windows/client-management/mdm/firewall-csp#mdmstorepublicprofilelogmaxfilesize) OMA-URI: `./Vendor/MSFT/Firewall/MdmStore/PublicProfile/LogMaxFileSize` |

# [GPO](#tab/gpo)
To configure a device with group policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a group policy object (GPO) and use the following settings:

1. Expand the nodes **Computer Configuration** &gt; **Policies** &gt; **Windows Settings** &gt; **Security Settings** &gt; **Windows Firewall with Advanced Security**
2. In the details pane, in the **Overview** section, select **Windows Defender Firewall Properties**
3. For each network location type (*Domain*, *Private*, *Public*), perform the following steps
    1. Select the tab that corresponds to the network location type
    2. Under **Logging**, select **Customize**
    3. The default path for the log is `%windir%\system32\logfiles\firewall\pfirewall.log`. If you want to change this path, clear the **Not configured** check box and enter the path to the new location, or select **Browse** to select a file location
4. The default maximum file size for the log is 4,096 kilobytes (KB). If you want to change this size, clear the **Not configured** check box, and enter the new size in KB, or use the up and down arrows to select a size. The file won't grow beyond this size; when the limit is reached, old log entries are deleted to make room for the newly created ones.
5. No logging occurs until you set one of following two options:
    - To create a log entry when Windows Defender Firewall drops an incoming network packet, change **Log dropped packets** to **Yes**
    - To create a log entry when Windows Defender Firewall allows an inbound connection, change **Log successful connections** to **Yes**
6. Select **OK** twice

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units, [filtered using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29), or [filtered using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

---

Important

The location you specify must have permissions assigned that permit the Windows Firewall service to write to the log file.

## Recommendations

Here are some recommendations for configuring Windows Firewall logging:

- Change the logging size to at least **20,480 KB (20 MB)** to ensure that the log file doesn't fill up too quickly. The maximum log size is 32,767 KB (32 MB)
- For each profile (Domain, Private, and Public) change the default log file name from `%windir%\system32\logfiles\firewall\pfirewall.log` to:
    - `%windir%\system32\logfiles\firewall\pfirewall_Domain.log`
    - `%windir%\system32\logfiles\firewall\pfirewall_Private.log`
    - `%windir%\system32\logfiles\firewall\pfirewall_Public.log`
- Log dropped packets to **Yes**
- Log successful connections to **Yes**

On a single system, you can use the following commands to configure logging:

```cmd
netsh advfirewall>set allprofiles logging allowedconnections enable
netsh advfirewall>set allprofiles logging droppedconnections enable
```

## Parsing methods

There are several methods to parse the Windows Firewall log files. For example:

- Enable *Windows Event Forwarding* (WEF) to a *Windows Event Collector* (WEC). To learn more, see [Use Windows Event Forwarding to help with intrusion detection](/en-us/windows/security/threat-protection/use-windows-event-forwarding-to-assist-in-intrusion-detection)
- Forward the logs to your SIEM product such as our Azure Sentinel. To learn more, see [Windows Firewall connector for Microsoft Sentinel](/en-us/azure/sentinel/data-connectors/windows-firewall)
- Forward the logs to Azure Monitor and use KQL to parse the data. To learn more, see [Azure Monitor agent on Windows client devices](/en-us/azure/azure-monitor/agents/azure-monitor-agent-windows-client)

Tip

If logs are slow to appear in your SIEM solution, you can decrease the log file size. Just beware that the downsizing results in more resource usage due to the increased log rotation.

## Troubleshoot if the log file is not created or modified

Sometimes the Windows Firewall log files aren't created, or the events aren't written to the log files. Some examples when this condition might occur include:

- Missing permissions for the *Windows Defender Firewall Service* (`mpssvc`) on the folder or on the log files
- You want to store the log files in a different folder and the permissions are missing, or aren't set automatically
- if firewall logging is configured via policy settings, it can happen that
    - the log folder in the default location `%windir%\System32\LogFiles\firewall` doesn't exist
    - the log folder in a custom path doesn't exist

In both cases, you must create the folder manually or via script, and add the permissions for `mpssvc`.

```PowerShell
New-Item -ItemType Directory -Path $env:windir\System32\LogFiles\Firewall
```

Verify if `mpssvc` has *FullControl* on the folder and the files. From an elevated PowerShell session, use the following commands, ensuring to use the correct path:

```PowerShell
$LogPath = Join-Path -path $env:windir -ChildPath "System32\LogFiles\Firewall"
(Get-ACL -Path $LogPath).Access | Format-Table IdentityReference,FileSystemRights,AccessControlType,IsInherited,InheritanceFlags -AutoSize
```

The output should show `NT SERVICE\mpssvc` having *FullControl*:

```PowerShell
IdentityReference      FileSystemRights AccessControlType IsInherited InheritanceFlags
-----------------      ---------------- ----------------- ----------- ----------------
NT AUTHORITY\SYSTEM         FullControl             Allow       False    ObjectInherit
BUILTIN\Administrators      FullControl             Allow       False    ObjectInherit
NT SERVICE\mpssvc           FullControl             Allow       False    ObjectInherit
```

If not, add *FullControl* permissions for `mpssvc` to the folder, subfolders and files. Make sure to use the correct path.

```PowerShell
$LogPath = Join-Path -path $env:windir -ChildPath "System32\LogFiles\Firewall"
$NewAcl = Get-Acl -Path $LogPath

$identity = "NT SERVICE\mpssvc"
$fileSystemRights = "FullControl"
$inheritanceFlags = "ContainerInherit,ObjectInherit"
$propagationFlags = "None"
$type = "Allow"

$fileSystemAccessRuleArgumentList = $identity, $fileSystemRights, $inheritanceFlags, $propagationFlags, $type
$fileSystemAccessRule = New-Object -TypeName System.Security.AccessControl.FileSystemAccessRule -ArgumentList $fileSystemAccessRuleArgumentList

$NewAcl.SetAccessRule($fileSystemAccessRule)
Set-Acl -Path $LogPath -AclObject $NewAcl
```

Restart the device to restart the *Windows Defender Firewall* service.

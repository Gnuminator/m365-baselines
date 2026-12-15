---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-pta-user-privacy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8301hIqJS7DwO1U99qrNA2spqmY="
last_modified: Tue, 08 Dec 2026 19:52:50 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-pta-user-privacy
sha256: 3a2d73f591dce548a0b53df2a2fcb26ed5b1512dcb5d4ec07e955e90e86a6a5a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# User Privacy and Microsoft Entra pass-through authentication - Microsoft Entra ID

Note

This article provides steps about how to delete personal data from the device or service and can be used to support your obligations under the GDPR. For general information about GDPR, see the [GDPR section of the Microsoft Trust Center](https://www.microsoft.com/trust-center/privacy/gdpr-overview) and the [GDPR section of the Service Trust portal](https://servicetrust.microsoft.com/ViewPage/GDPRGetStarted).

## Overview

Microsoft Entra pass-through authentication creates the following log type, which can contain Personal Data:

- Microsoft Entra Connect trace log files.
- Authentication Agent trace log files.
- Windows Event log files.

Improve user privacy for Pass-through Authentication in two ways:

1. Upon request, extract data for a person and remove data from that person from the installations.
2. Ensure no data is retained beyond 48 hours.

We strongly recommend the second option as it is easier to implement and maintain. Following are the instructions for each log type:

### Delete Microsoft Entra Connect trace log files

Check the contents of **%ProgramData%\AADConnect** folder and delete the trace log contents (**trace-\*.log** files) of this folder within 48 hours of installing or upgrading Microsoft Entra Connect or modifying Pass-through Authentication configuration, as this action may create data covered by GDPR.

Important

Don’t delete the **PersistedState.xml** file in this folder, as this file is used to maintain the state of the previous installation of Microsoft Entra Connect and is used when an upgrade installation is done. This file will never contain any data about a person and should never be deleted.

You can either review and delete these trace log files using Windows Explorer or you can use the following PowerShell script to perform the necessary actions:

```
$Files = ((Get-Item -Path "$env:programdata\aadconnect\trace-*.log").VersionInfo).FileName

Foreach ($file in $Files) {
    {Remove-Item -Path $File -Force}
}
```

Save the script in a file with the ".PS1" extension. Run this script as needed.

To learn more about related Microsoft Entra Connect GDPR requirements, see [this article](reference-connect-user-privacy).

### Delete Authentication Agent event logs

This product may also create **Windows Event Logs**. To learn more, please read [this article](/en-us/windows/win32/wes/windows-event-log).

To view logs related to the Pass-through Authentication Agent, open the **Event Viewer** application on the server and check under **Application and Service Logs\Microsoft\AzureAdConnect\AuthenticationAgent\Admin**.

### Delete Authentication Agent trace log files

You should regularly check the contents of **%ProgramData%\Microsoft\Azure AD Connect Authentication Agent\Trace** and delete the contents of this folder every 48 hours.

Important

If the Authentication Agent service is running, you'll not be able to delete the current log file in the folder. Stop the service before trying again. To avoid user sign-in failures, you should have already configured Pass-through Authentication for [high availability](how-to-connect-pta-quick-start#step-4-ensure-high-availability).

You can either review and delete these files using Windows Explorer or you can use the following script to perform the necessary actions:

```powershell
$Files = ((Get-ChildItem -Path "$env:programdata\microsoft\azure ad connect authentication agent\trace" -Recurse).VersionInfo).FileName

Foreach ($file in $files) {
    {Remove-Item -Path $File -Force}
}
```

To schedule this script to run every 48 hours follow these steps:

1. Save the script in a file with the ".PS1" extension.
2. Open **Control Panel** and click on **System and Security**.
3. Under the **Administrative Tools** heading, click on “**Schedule Tasks**”.
4. In **Task Scheduler**, right-click on “**Task Schedule Library**” and click on “**Create Basic task…**”.
5. Enter the name for the new task and click **Next**.
6. Select “**Daily**” for the **Task Trigger** and click **Next**.
7. Set the recurrence to two days and click **Next**.
8. Select “**Start a program**” as the action and click **Next**.
9. Type “**PowerShell**” in the box for the Program/script, and in box labeled “**Add arguments (optional)**”, enter the full path to the script that you created earlier, then click **Next**.
10. The next screen shows a summary of the task you are about to create. Verify the values and click **Finish** to create the task:

### Note about Domain controller logs

If audit logging is enabled, this product may generate security logs for your Domain Controllers. To learn more about configuring audit policies, read this [article](/en-us/previous-versions/tn-archive/dd277403%28v=technet.10%29).

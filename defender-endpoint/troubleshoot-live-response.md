---
source: https://learn.microsoft.com/defender-endpoint/troubleshoot-live-response
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "3qGirgf4eiK58Kgc/XGy85Dzv+A="
last_modified: Mon, 14 Dec 2026 11:57:36 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/troubleshoot-live-response
sha256: 81200ef11476129480f219c04b7a2750a87a85569f2166606c11a0e0715694a8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot Microsoft Defender for Endpoint live response issues - Microsoft Defender for Endpoint

This page provides detailed steps to troubleshoot live response issues.

## File can't be accessed during live response sessions

If while trying to take an action during a live response session, you encounter an error message stating that the file can't be accessed, take the following steps to address the issue.

1. Copy the following script code snippet and save it as a PS1 file:

    ```powershell
    $copied_file_path=$args[0]
    $action=Copy-Item $copied_file_path -Destination $env:TEMP -PassThru -ErrorAction silentlyContinue

    if ($action){
         Write-Host "You copied the file specified in $copied_file_path to $env:TEMP Successfully"
    }

    else{
        Write-Output "Error occurred while trying to copy a file, details:"
        Write-Output  $error[0].exception.message

    }
    ```
2. Add the script to the live response library.
3. Run the script with one parameter: the file path of the file to be copied.
4. Navigate to your TEMP folder.
5. Run the action you wanted to take on the copied file.

## Slow live response sessions or delays during initial connections

Live response uses Defender for Endpoint sensor registration with WNS service in Windows. If you're having connectivity issues with live response, confirm the following details:

1. WpnService (Windows Push Notifications System Service) isn't disabled.
2. WpnService connectivity with WNS cloud isn't disabled via group policy or MDM setting. ['Turn off notifications network usage'](/en-us/windows/client-management/mdm/policy-csp-notifications) shouldn't be set to `1`.

Refer to the following articles to fully understand the WpnService service behavior and requirements:

- [Windows Push Notification Services (WNS) overview](/en-us/windows/apps/develop/notifications/push-notifications/wns-overview)
- [Enterprise firewall configurations to support WNS traffic](/en-us/windows/apps/develop/notifications/push-notifications/firewall-allowlist-config)

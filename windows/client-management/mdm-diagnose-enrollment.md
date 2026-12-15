---
source: https://learn.microsoft.com/windows/client-management/mdm-diagnose-enrollment
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "u+fJPqdBL/eOaJJed/O+sQ/nbY0="
last_modified: Fri, 04 Dec 2026 13:12:16 GMT
learn_updated_at: 2025-08-04T17:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm-diagnose-enrollment
sha256: 2a56b4802de4cd1ed08749ffc5ade31733f8001b6c8ae0f029ab22f492e8e5e0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Diagnose MDM enrollment failures

This article provides suggestions for troubleshooting device enrollment issues for MDM.

## Verify autoenrollment requirements and settings

To ensure that the autoenrollment feature is working as expected, you must verify that various requirements and settings are configured correctly. The following steps demonstrate required settings using the Intune service:

1. Verify that the user who is going to enroll the device has a valid [Intune license](/en-us/mem/intune/fundamentals/licenses).

    [![Screenshot of Intune license verification.](images/auto-enrollment-intune-license-verification.png)](images/auto-enrollment-intune-license-verification.png#lightbox)
2. Verify that autoenrollment is activated for those users who are going to enroll the devices into Mobile Device Management (MDM) with Intune. For more information, see [Microsoft Entra ID and Microsoft Intune: Automatic MDM enrollment in the new Portal](azure-ad-and-microsoft-intune-automatic-mdm-enrollment-in-the-new-portal).

    ![Auto-enrollment activation verification.](images/auto-enrollment-activation-verification.png)

    Important

    For bring-your-own devices (BYOD devices), the Mobile Application Management (MAM) user scope takes precedence if both MAM user scope and MDM user scope (automatic MDM enrollment) are enabled for all users (or the same groups of users). The device uses Windows Information Protection (WIP) Policies (if you configured them) rather than being MDM enrolled.

    For corporate-owned devices, the MDM user scope takes precedence if both scopes are enabled. The devices get MDM enrolled.
3. Verify that the device is running a [supported version of Windows](/en-us/windows/release-health/supported-versions-windows-client).
4. Autoenrollment into Intune via Group Policy is valid only for devices that are Microsoft Entra hybrid joined. This condition means that the device must be joined into both local Active Directory and Microsoft Entra ID. To verify that the device is Microsoft Entra hybrid joined, run `dsregcmd /status` from the command line.

    You can confirm that the device is properly hybrid-joined if both **AzureAdJoined** and **DomainJoined** are set to **YES**.

    ![Auto-enrollment device status result.](images/auto-enrollment-device-status-result.png)

    Additionally, verify that the SSO State section displays **AzureAdPrt** as **YES**.

    ![Auto-enrollment Microsoft Entra prt verification.](images/auto-enrollment-azureadprt-verification.png)

    This information can also be found on the Microsoft Entra device list.
5. Verify that the MDM discovery URL during autoenrollment is `https://enrollment.manage.microsoft.com/enrollmentserver/discovery.svc`.

    ![MDM discovery URL.](images/auto-enrollment-mdm-discovery-url.png)
6. Some tenants might have both **Microsoft Intune** and **Microsoft Intune Enrollment** under **Mobility**. Make sure that your autoenrollment settings are configured under **Microsoft Intune** instead of **Microsoft Intune Enrollment**.

    [![Screenshot of Mobility setting MDM Intune.](images/auto-enrollment-microsoft-intune-setting.png)](images/auto-enrollment-microsoft-intune-setting.png#lightbox)
7. When using group policy for enrollment, verify that the *Enable Automatic MDM enrollment using default Microsoft Entra credentials* group policy (**Local Group Policy Editor &gt; Computer Configuration &gt; Policies &gt; Administrative Templates &gt; Windows Components &gt; MDM**) is properly deployed to all devices that should be enrolled into Intune. You may contact your domain administrators to verify if the group policy has been deployed successfully.
8. Verify that Microsoft Intune allows enrollment of Windows devices.

    [![Screenshot of Enrollment of Windows devices.](images/auto-enrollment-enrollment-of-windows-devices.png)](images/auto-enrollment-enrollment-of-windows-devices.png#lightbox)

## Troubleshoot group policy enrollment

Investigate the logs if you have issues even after performing all the verification steps. The first log file to investigate is the event log, on the target Windows device. To collect Event Viewer logs:

1. Open Event Viewer.
2. Navigate to **Applications and Services Logs** &gt; **Microsoft** &gt; **Windows** &gt; **DeviceManagement-Enterprise-Diagnostic-Provider** &gt; **Admin**.

    Tip

    For guidance on how to collect event logs for Intune, see [Collect MDM Event Viewer Log YouTube video](https://www.youtube.com/watch?v=U_oCe2RmQEc).
3. Search for event ID 75, which represents a successful autoenrollment. Here's an example screenshot that shows the autoenrollment completed successfully:

    [![Screenshot of Event ID 75.](images/auto-enrollment-troubleshooting-event-id-75.png)](images/auto-enrollment-troubleshooting-event-id-75.png#lightbox)

If you can't find event ID 75 in the logs, it indicates that the autoenrollment failed. This failure can happen because of the following reasons:

- The enrollment failed with error. In this case, search for event ID 76, which represents failed autoenrollment. Here's an example screenshot that shows that the autoenrollment failed:

    [![Screenshot of Event ID 76.](images/auto-enrollment-troubleshooting-event-id-76.png)](images/auto-enrollment-troubleshooting-event-id-76.png#lightbox)

    To troubleshoot, check the error code that appears in the event. For more information, see [Troubleshooting Windows device enrollment problems in Microsoft Intune](/en-us/troubleshoot/mem/intune/troubleshoot-windows-enrollment-errors).
- The autoenrollment didn't trigger at all. In this case, you won't find either event ID 75 or event ID 76. To know the reason, you must understand the internal mechanisms happening on the device as described here:

    The autoenrollment process is triggered by a task (**Microsoft** &gt; **Windows** &gt; **EnterpriseMgmt**) within the task-scheduler. This task appears if the *Enable automatic MDM enrollment using default Microsoft Entra credentials* group policy (**Computer Configuration** &gt; **Policies** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **MDM**) is successfully deployed to the target machine as shown in the following screenshot:

    [![Screenshot of Task scheduler.](images/auto-enrollment-task-scheduler.png)](images/auto-enrollment-task-scheduler.png#lightbox)

    Note

    This task isn't visible to standard users, run Scheduled Tasks with administrative credentials to find the task.

    This task runs every 5 minutes for the duration of one day. To confirm if the task succeeded, check the task scheduler event logs: **Applications and Services Logs &gt; Microsoft &gt; Windows &gt; Task Scheduler &gt; Operational**. Look for an entry where the task scheduler created by enrollment client for automatically enrolling in MDM from Microsoft Entra ID is triggered by event ID 107.

    [![Screenshot of Event ID 107.](images/auto-enrollment-event-id-107.png)](images/auto-enrollment-event-id-107.png#lightbox)

    When the task is completed, a new event ID 102 is logged.

    [![Screenshot of Event ID 102.](images/auto-enrollment-event-id-102.png)](images/auto-enrollment-event-id-102.png#lightbox)

    The task scheduler log displays event ID 102 (task completed) regardless of the autoenrollment success or failure. This status-display means that the task scheduler log is only useful to confirm if the autoenrollment task is triggered or not. It doesn't indicate the success or failure of autoenrollment.

    If you can't see from the log that task Schedule created by enrollment client for automatically enrolling in MDM from Microsoft Entra ID is initiated, there's possibly an issue with the group policy. Immediately run the command `gpupdate /force` in a command prompt to get the group policy object applied. If this step still doesn't help, further troubleshooting on Active Directory is required. One frequently seen error is related to some outdated enrollment entries in the registry on the target client device (**HKLM &gt; Software &gt; Microsoft &gt; Enrollments**). If a device has been enrolled (can be any MDM solution and not only Intune), some enrollment information added into the registry is seen:

    [![Screenshot of Outdated enrollment entries.](images/auto-enrollment-outdated-enrollment-entries.png)](images/auto-enrollment-outdated-enrollment-entries.png#lightbox)

    By default, these entries are removed when the device is unenrolled, but occasionally the registry key remains even after unenrollment. In this case, `gpupdate /force` fails to initiate the autoenrollment task and error code 2149056522 is displayed in the **Applications and Services Logs** &gt; **Microsoft** &gt; **Windows** &gt; **Task Scheduler** &gt; **Operational** event log file under event ID 7016.

    A resolution to this issue is to remove the registry key manually. If you don't know which registry key to remove, go for the key that displays most entries as the previous screenshot shows. All other keys display fewer entries as shown in the following screenshot:

    [![Screenshot showing manually deleted entries.](images/auto-enrollment-activation-verification-less-entries.png)](images/auto-enrollment-activation-verification-less-entries.png#lightbox)

## Error codes

| Code | ID | Error message |
| --- | --- | --- |
| 0x80180001 | "idErrorServerConnectivity", // MENROLL\_E\_DEVICE\_MESSAGE\_FORMAT\_ERROR | There was an error communicating with the server. You can try to do this again or contact your system administrator with the error code {0} |
| 0x80180002 | "idErrorAuthenticationFailure", // MENROLL\_E\_DEVICE\_AUTHENTICATION\_ERROR | There was a problem authenticating your account or device. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x80180003 | "idErrorAuthorizationFailure", // MENROLL\_E\_DEVICE\_AUTHORIZATION\_ERROR | This user isn't authorized to enroll. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x80180004 | "idErrorMDMCertificateError", // MENROLL\_E\_DEVICE\_CERTIFCATEREQUEST\_ERROR | There was a certificate error. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x80180005 | "idErrorServerConnectivity", // MENROLL\_E\_DEVICE\_CONFIGMGRSERVER\_ERROR | There was an error communicating with the server. You can try to do this again or contact your system administrator with the error code {0} |
| 0x80180006 | "idErrorServerConnectivity", // MENROLL\_E\_DEVICE\_CONFIGMGRSERVER\_ERROR | There was an error communicating with the server. You can try to do this again or contact your system administrator with the error code {0} |
| 0x80180007 | "idErrorAuthenticationFailure", // MENROLL\_E\_DEVICE\_INVALIDSECURITY\_ERROR | There was a problem authenticating your account or device. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x80180008 | "idErrorServerConnectivity", // MENROLL\_E\_DEVICE\_UNKNOWN\_ERROR | There was an error communicating with the server. You can try to do this again or contact your system administrator with the error code {0} |
| 0x80180009 | "idErrorAlreadyInProgress", // MENROLL\_E\_ENROLLMENT\_IN\_PROGRESS | Another enrollment is in progress. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x8018000A | "idErrorMDMAlreadyEnrolled", // MENROLL\_E\_DEVICE\_ALREADY\_ENROLLED | This device is already enrolled. You can contact your system administrator with the error code {0}. |
| 0x8018000D | "idErrorMDMCertificateError", // MENROLL\_E\_DISCOVERY\_SEC\_CERT\_DATE\_INVALID | There was a certificate error. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x8018000E | "idErrorAuthenticationFailure", // MENROLL\_E\_PASSWORD\_NEEDED | There was a problem authenticating your account or device. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x8018000F | "idErrorAuthenticationFailure", // MENROLL\_E\_WAB\_ERROR | There was a problem authenticating your account or device. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x80180010 | "idErrorServerConnectivity", // MENROLL\_E\_CONNECTIVITY | There was an error communicating with the server. You can try to do this again or contact your system administrator with the error code {0} |
| 0x80180012 | "idErrorMDMCertificateError", // MENROLL\_E\_INVALIDSSLCERT | There was a certificate error. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x80180013 | "idErrorDeviceLimit", // MENROLL\_E\_DEVICECAPREACHED | Looks like there are too many devices or users for this account. Contact your system administrator with the error code {0}. |
| 0x80180014 | "idErrorMDMNotSupported", // MENROLL\_E\_DEVICENOTSUPPORTED | This feature isn't supported. Contact your system administrator with the error code {0}. |
| 0x80180015 | "idErrorMDMNotSupported", // MENROLL\_E\_NOTSUPPORTED | This feature isn't supported. Contact your system administrator with the error code {0}. |
| 0x80180016 | "idErrorMDMRenewalRejected", // MENROLL\_E\_NOTELIGIBLETORENEW | The server did not accept the request. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x80180017 | "idErrorMDMAccountMaintenance", // MENROLL\_E\_INMAINTENANCE | The service is in maintenance. You can try to do this again later or contact your system administrator with the error code {0}. |
| 0x80180018 | "idErrorMDMLicenseError", // MENROLL\_E\_USERLICENSE | There was an error with your license. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x80180019 | "idErrorInvalidServerConfig", // MENROLL\_E\_ENROLLMENTDATAINVALID | Looks like the server isn't correctly configured. You can try to do this again or contact your system administrator with the error code {0}. |
| "rejectedTermsOfUse" | "idErrorRejectedTermsOfUse" | Your organization requires that you agree to the Terms of Use. Please try again or ask your support person for more information. |
| 0x801c0001 | "idErrorServerConnectivity", // DSREG\_E\_DEVICE\_MESSAGE\_FORMAT\_ERROR | There was an error communicating with the server. You can try to do this again or contact your system administrator with the error code {0} |
| 0x801c0002 | "idErrorAuthenticationFailure", // DSREG\_E\_DEVICE\_AUTHENTICATION\_ERROR | There was a problem authenticating your account or device. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x801c0003 | "idErrorAuthorizationFailure", // DSREG\_E\_DEVICE\_AUTHORIZATION\_ERROR | This user isn't authorized to enroll. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x801c0006 | "idErrorServerConnectivity", // DSREG\_E\_DEVICE\_INTERNALSERVICE\_ERROR | There was an error communicating with the server. You can try to do this again or contact your system administrator with the error code {0} |
| 0x801c000B | "idErrorUntrustedServer", // DSREG\_E\_DISCOVERY\_REDIRECTION\_NOT\_TRUSTED | The server being contacted isn't trusted. Contact your system administrator with the error code {0}. |
| 0x801c000C | "idErrorServerConnectivity", // DSREG\_E\_DISCOVERY\_FAILED | There was an error communicating with the server. You can try to do this again or contact your system administrator with the error code {0} |
| 0x801c000E | "idErrorDeviceLimit", // DSREG\_E\_DEVICE\_REGISTRATION\_QUOTA\_EXCCEEDED | Looks like there are too many devices or users for this account. Contact your system administrator with the error code {0}. |
| 0x801c000F | "idErrorDeviceRequiresReboot", // DSREG\_E\_DEVICE\_REQUIRES\_REBOOT | A reboot is required to complete device registration. |
| 0x801c0010 | "idErrorInvalidCertificate", // DSREG\_E\_DEVICE\_AIK\_VALIDATION\_ERROR | Looks like you have an invalid certificate. Contact your system administrator with the error code {0}. |
| 0x801c0011 | "idErrorAuthenticationFailure", // DSREG\_E\_DEVICE\_ATTESTATION\_ERROR | There was a problem authenticating your account or device. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x801c0012 | "idErrorServerConnectivity", // DSREG\_E\_DISCOVERY\_BAD\_MESSAGE\_ERROR | There was an error communicating with the server. You can try to do this again or contact your system administrator with the error code {0} |
| 0x801c0013 | "idErrorAuthenticationFailure", // DSREG\_E\_TENANTID\_NOT\_FOUND | There was a problem authenticating your account or device. You can try to do this again or contact your system administrator with the error code {0}. |
| 0x801c0014 | "idErrorAuthenticationFailure", // DSREG\_E\_USERSID\_NOT\_FOUND | There was a problem authenticating your account or device. You can try to do this again or contact your system administrator with the error code {0}. |

---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/deploy/windows-autopatch-device-registration-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "E9EnYXVMDZHrNL/aC6YWxY2ZxeQ="
last_modified: Sat, 05 Dec 2026 09:00:34 GMT
learn_updated_at: 2026-11-17T15:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/deploy/windows-autopatch-device-registration-overview
sha256: 7572c4bf67f7eb2b02c895cddfa8b5b30e3b866b302882a853c8b384e8412552
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Autopatch group registration overview

Important

If you're new to Autopatch, it might take up to 48 hours for devices to appear as Registered in the [Autopatch groups membership report](windows-autopatch-register-devices#windows-autopatch-groups-membership-report). During this 48-hour period, devices undergo the necessary onboarding processes before appearing as registered.

When you assign a Microsoft Entra Group to an Autopatch policy or [create an Autopatch group](../manage/windows-autopatch-manage-autopatch-groups#create-an-autopatch-group), the device is registered with the Autopatch Service.

## Prerequisites for device registration

### Built-in roles required for device registration

A role defines the set of permissions granted to users assigned to that role. You can use the Intune Service Administrator role to register devices. For more information, see [Required Intune permissions](../prepare/windows-autopatch-prerequisites#required-intune-permissions).

### Software prerequisites

To be eligible for Windows Autopatch management, devices must meet a minimum set of required software-based prerequisites. For more information, see [Windows Autopatch prerequisites](../prepare/windows-autopatch-prerequisites).

The Windows Autopatch device registration process is transparent for end users because it doesn't require devices to be reset.

The overall Autopatch group registration process is as follows:

[![Screenshot showing an overview of the device registration process.](../media/windows-autopatch-device-registration-overview.png)](../media/windows-autopatch-device-registration-overview.png#lightbox)

1. IT admin identifies and adds devices, or nests other Microsoft Entra device groups, when you [create an Autopatch group](../manage/windows-autopatch-manage-autopatch-groups#create-an-autopatch-group), or [edit an Autopatch group](../manage/windows-autopatch-manage-autopatch-groups#edit-an-autopatch-group).
2. Windows Autopatch then:

    1. Performs device readiness prior to registration (prerequisite checks).
    2. Calculates the deployment ring distribution.
    3. Assigns devices to one of the deployment rings based on the previous calculation.
    4. Assigns devices to other Microsoft Entra groups required for management.

For more information about the device registration workflow, see the [Detailed device registration workflow diagram](windows-autopatch-register-devices#detailed-device-registration-workflow-diagram) section for more technical details behind the Windows Autopatch device registration process.

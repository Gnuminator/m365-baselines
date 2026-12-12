---
source: https://learn.microsoft.com/autopilot/tutorial/existing-devices/run-autopilot-task-sequence
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "cEqYACkkhhKbo//1bIxzhYwIbpU="
last_modified: Fri, 04 Dec 2026 08:23:11 GMT
learn_updated_at: 2026-02-05T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/tutorial/existing-devices/run-autopilot-task-sequence
sha256: 286803adb0cb596e0063420d7811828e22adc8c79d9b7c6a28942d39d9bca82c
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Windows Autopilot deployment for existing devices in Intune and Configuration Manager - Step 9 of 10 - Run Windows Autopilot task sequence on device

Windows Autopilot user-driven Microsoft Entra join steps:

- Step 1: [Set up a Windows Autopilot profile](setup-autopilot-profile)
- Step 2: [Install required modules to obtain Windows Autopilot profiles from Intune](install-modules)
- Step 3: [Create JSON file for Windows Autopilot profiles](create-json-file)
- Step 4: [Create and distribute package for JSON file in Configuration Manager](create-json-package)
- Step 5: [Create Windows Autopilot task sequence in Configuration Manager](create-autopilot-task-sequence)
- Step 6: [Create collection in Configuration Manager](create-collection)
- Step 7: [Deploy a Windows Autopilot task sequence to collection in Configuration Manager](deploy-autopilot-task-sequence)
- Step 8: [Speed up the deployment process (optional)](speed-up-deployment)

- **Step 9: Run Windows Autopilot task sequence on device**

- Step 10: [Register device for Windows Autopilot](register-device)

For an overview of the Windows Autopilot deployment for existing devices workflow, see [Windows Autopilot deployment for existing devices in Intune and Configuration Manager](existing-devices-workflow#workflow).

## Run Windows Autopilot task sequence on device

Once the Windows Autopilot for existing devices is created, modified as needed, and deployed, the task sequence can be run on a device by following these steps:

1. Start the task sequence using the desired method based on how the task sequence deployment was configured:

    - Configuration Manager Software Center
    - PXE enabled distribution point
    - Task sequence bootable media
2. Allow the task sequence to complete.
3. Once the task sequence completes, the device either restarts or shuts down depending on the shutdown or restart behavior selected in one of the following two steps:

    - [Create Windows Autopilot task sequence in Configuration Manager](create-autopilot-task-sequence#modify-the-task-sequence-to-account-for-sysprep-command-line-configuration).
    - [Speed up the deployment process](run-autopilot-task-sequence).

    The behavior of the device after the task sequence completes depends on whether the device restarted or shut down:

    - **Restart**: the device restarts as soon as the task sequence completes and then immediately boot into Windows for the first time and run OOBE. When OOBE runs, the Windows Autopilot JSON file is processed and the Windows Autopilot deployment starts.
    - **Shutdown**: the device shuts down and power off as soon as the task sequence completes. Shutting down the device gives the option to further prepare the device and then deliver it to an end-user. OOBE and the Windows Autopilot deployment start when the end-user turns on the device for the first time.

    Important

    A Windows Autopilot profile downloaded from Intune is used instead of the Windows Autopilot profile from the JSON file if the following conditions are met after the task sequence completes:

    - Device is registered as a Windows Autopilot device in Intune.
    - Device has a Windows Autopilot profile assigned to it in Intune.

    The Windows Autopilot profile downloaded from Intune has priority over the local Windows Autopilot profile from the JSON file.

## Next step: Register device for Windows Autopilot

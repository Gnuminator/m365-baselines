---
source: https://learn.microsoft.com/microsoftteams/teams-client-preinstallation-script
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4J561Eq3AYrUzMTgP7I5uy9QeYo="
last_modified: Wed, 09 Dec 2026 13:19:56 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-client-preinstallation-script
sha256: 9bc819f4c4a6b65ddc9c4e78fc1bc5267e605c9df013d1777ae05694040a1822
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Preinstallation script for the Teams client - Microsoft Teams

Microsoft has a [preinstallation check script](https://aka.ms/NewTeamsReadinessCheck) designed to identify why devices can't install the Teams client. The script also suggests solutions to any problems it finds. Admins can save time installing Teams by running the script in these two use cases:

- Before you install Teams for the first time.
- After the Teams client installation fails on some devices.

When an admin runs this script, they can proactively identify and resolve issues, making it easier to install the Teams across their organization.

Note

If you want to get a preinstall check status across all devices, run this script using device management software like Intune. If you want to have the preinstallation script check the status for a single device, you can run it directly on the device.

## Using the script

You can run the script locally on a device, in Intune, or using some other device management software.

We have sample instructions to run the script in Intune at this location: [Sample instructions](https://github.com/microsoft/MDE-PowerBI-Templates/blob/master/ASR_scripts/AddShortcuts_with_Intune.md)

After running the script:

- If run locally, the failures and suggested resolutions display in the command line for administrators to see. Administrators can fix the issues and run the Teams client installation again.
- If the script is run in Intune or other device management software:
    - Administrators can see issues and suggested resolutions for each device.
    - Administrators can download these results as a CSV file.
    - Administrators can filter the CSV file for each error to identify all devices requiring a specific fix.
    - Administrators can fix one error at a time across all machines and rerun the Teams installation.

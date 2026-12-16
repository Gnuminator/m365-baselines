---
source: https://learn.microsoft.com/intune-education/what-are-reports
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "wEt49kQv18VTls9Y8+SkmguHB2I="
last_modified: Sat, 05 Dec 2026 20:45:15 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/what-are-reports
sha256: 2da7bbb7955677225c1701a8f82c8e118ee6f1c6fc320673a57cd70f33066b10
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# View and download reports in Intune for Education - Intune for Education

**Applies to**:

- iOS
- Windows

View your current device, application, setting, and health inventory in Intune for Education. Download reports to review or share offline.

## Access reports

1. Sign in to [Intune for Education](https://intuneeducation.portal.azure.com) and go to **Reports**.
2. Select the report you want to view.
3. Use the search boxes to find specific devices, apps, and settings.
4. To export a report, select **Download report**. Intune for Education downloads the report to your computer as a comma-separated value (.csv) file. View and modify the file in a spreadsheet app, such as [Microsoft Excel](https://support.microsoft.com/en-us/office/import-or-export-text-txt-or-csv-files-5250ac4c-663c-47ce-937b-339e391393ba).

## Available reports

The following reports are available in Intune for Education.

- Device inventory
- Device actions
- Application inventory
- Settings errors
- Windows Defender
- Autopilot deployment

### Device inventory

View all of your school's managed devices and device details. If a device is malfunctioning or didn't receive an app or setting, use this report to find out when it last checked in with Intune.

![The device inventory report screen, showing a list of devices under Intune for Education management.](media/reports-001-device-inventory.png)

### Device actions

View all remote device actions that you initiated on managed devices. This report provides details such as Restart, Factory Reset, Autopilot Reset, and Rename actions that an admin initiated.

![The device action report screen, showing a list of devices under Intune for Education management.](media/reports-002-device-actions.png)

### Application inventory

View all apps installed on the managed devices in your school. This report provides details to help you troubleshoot deployment problems. See important details such as the number of devices the app belongs to and the current version installed.

![The application inventory report screen, showing a list of apps under Intune for Education management.](media/reports-003-app-inventory.png)

### Settings errors

View a list of current setting errors and the groups affected. This report lists both the devices and users that have conflicting, unresolved settings.

![The settings errors report screen, showing a list of setting conflicts.](media/reports-004-settings-error.png)

### Windows Defender

View the Windows Defender device health status for every managed device in your school. This report lists a device health status to alert you to devices that aren't fully secure.

![The Windows Defender report screen, showing a list of devices reported by Windows Defender Antivirus.](media/reports-005-windows-defender.png)

### Autopilot deployment

View the Windows Autopilot report for your tenant. This report provides a list of managed Autopilot devices and current enrollment state.

![The Windows Autopilot report, showing a list of devices under Intune for Education management.](media/reports-006-autopilot-deplopyment.png)

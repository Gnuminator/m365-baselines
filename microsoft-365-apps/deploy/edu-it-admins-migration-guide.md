---
source: https://learn.microsoft.com/microsoft-365-apps/deploy/edu-it-admins-migration-guide
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "inFJufNmQVfUulF+A5eehSGs/K8="
last_modified: Sat, 05 Dec 2026 21:18:38 GMT
learn_updated_at: 2025-08-23T00:22:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/deploy/edu-it-admins-migration-guide
sha256: 70798d5f94288d0a56a253f09617a3f671e1906c548f3af712927f5394708782
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# OneNote Migration Guide for Microsoft 365 Education Admins - Microsoft 365 Apps

Important

OneNote for Windows 10 will reach end of support in October 2025. Enterprise customers should switch from OneNote for Windows 10 to OneNote on Windows, which is available from the Microsoft Store and with a Microsoft 365 subscription. OneNote on Windows offers new features and updates and allows you to customize user settings through Group Policy.

As OneNote for Windows 10 nears the end of support, it's crucial for IT admins to migrate users to OneNote on Windows. This move ensures users benefit from the latest technology improvements and have a consistent experience with a single OneNote application on Windows. IT admins should plan migrations to OneNote on Windows during periods when students and staff aren't actively using school equipment, such as school breaks or other noninstructional times.

## EDU Tenants current migration approach

Many education institutions plan to handle this migration in one of two ways:

- Device reimage: Wipe devices and install a fresh OS.
- Operating system upgrade from Windows 10 to Windows 11: Windows 11 includes OneNote on Windows, but it doesn't replace or uninstall OneNote for Windows 10. IT administrators need to uninstall OneNote for Windows 10 separately.

## OneNote's supported migration approach

To simplify the transition, the OneNote team developed a [migration script](onenote-for-windows-10-migration-guide). The script is designed to prevent common issues, such as data loss due to unsynced notebooks, and ensures that users' notebooks fully sync during the migration. It's especially helpful for users whose notebooks didn't sync completely before the migration.

## Critical final steps: Uninstalling OneNote for Windows 10

To finalize the migration and guarantee that users are accessing the correct version of OneNote, IT admins must uninstall the OneNote for Windows 10 app. If the app isn't removed, users could accidentally revert to the old version, leading to confusion and potential data sync problems.

You can customize this sample PowerShell function to uninstall OneNote for Windows 10 (UWP):

```powershell
function uninstallUWP {
    $uwpApp = Get-AppxPackage | Where-Object {$_.Name -eq "Microsoft.Office.OneNote"}
    if ($null -ne $uwpApp) {
        $uwpApp | Remove-AppxPackage
        writeLogsToFileAndConsole "OneNote UWP version uninstalled"
    }
}
```

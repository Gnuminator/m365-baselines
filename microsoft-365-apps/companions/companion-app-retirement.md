---
source: https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "XHNb3uGlxdDCKjejvJpu0iwDzC4="
last_modified: Sat, 05 Dec 2026 05:51:51 GMT
learn_updated_at: 2026-11-05T21:28:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/companions/companion-app-retirement
sha256: b3a689f7470fdf3f5515cd4442e524a29965bc93328bb2cffd37de0c72f21040
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft 365 companion apps retirement - Microsoft 365 Apps

Microsoft will retire the following Microsoft 365 companion apps on December 16, 2026:

- Calendar companion
- People companion
- Files companion

Microsoft provided the companion apps at no extra cost with eligible Microsoft 365 or Office 365 licenses.

The companion apps were an additional way to find calendar information, people, and files. Removing them doesn't delete or affect any existing capabilities or Microsoft 365 data. You can continue finding the same information by using existing Microsoft 365 and Windows experiences.

**When will the apps retire?**

The apps will be fully retired and nonfunctional before December 16, 2026. The apps might be removed sooner, depending on when your organization decides to remove them.

Note

Tenant admins must remove the companion apps from all devices where they're installed. See the **Guidance for admins** section for instructions.

## General guidance

**Do I need to do anything to remove the apps?**

Admins remove the apps from your device in most cases.

However, if your organization doesn't manage your device, you must remove them yourself. You can remove them in the following ways:

1. To uninstall, go to **Windows Settings &gt; Apps &gt; Installed apps**, search for Microsoft 365 companions, and select the **…** menu next to it. Select **Uninstall**, and then confirm.
2. Type **Calendar**, **People**, or **Files** into **Windows Search Box**. When the app appears, **right-click** and select **Uninstall**. Uninstalling one app will uninstall all of them. If the menu doesn’t show up, start typing the app name then go to the **Apps** tab.

**What can I use instead of the companion apps?**

For calendar and people information, use Outlook and Teams. For files, use Windows Search Box, File Explorer, SharePoint, OneDrive, Word, Excel, PowerPoint, and more. You can also use Copilot, even when you only remember a few details about what you’re looking for.

**Will I lose any data in the apps, such as files, meetings, or contacts?**

No. Your files, calendar events, and contacts live in your Microsoft 365 services, not in the companion apps. All your data remains fully available and won't be deleted by this retirement.

For more information about data stored in companion apps, see the Data Storage Notice section in [Get started with Microsoft 365 companions](https://support.microsoft.com/microsoft-365-companions/get-started-with-microsoft-365-companions).

## Guidance for admins

Microsoft 365 companion apps might be installed in three ways:

- Automatically on eligible Windows 11 devices through Microsoft 365 Apps updates, unless admins opt out of automatic installation.
- Through Microsoft Intune or another software-distribution tool.
- Directly by users.

Microsoft stops automatic installations through Microsoft 365 Apps updates. Admins must stop installations through Intune or their organization’s software-management tool and remove existing installations from managed devices.

### Steps to remove the companion apps from your tenant

1. Stop all deployment methods that can install the companion apps. This action prevents new installations while you’re preparing to remove existing installations from your organization.
2. Send an announcement to your organization that the companion apps are being retired to set expectations and reduce confusion. Direct users to Outlook, Teams, Windows Search Box, File Explorer, SharePoint, OneDrive, Word, Excel, PowerPoint, or other relevant Microsoft 365 apps for their workflows.
3. Remove deployment instructions and installer links from internal software catalogs, deployment documentation, and other locations where admins or users can get the apps. This action also prevents new installations.
4. Uninstall the companion apps from all managed devices by using Microsoft Intune or your organization’s software-management tool.
5. Tell users of unmanaged devices to uninstall the apps and provide instructions.
6. Monitor removal until the apps are no longer installed on reporting devices.

#### Stop automatic installations through Microsoft 365 Apps

Companion apps are installed automatically unless you opt out of automatic installation. When the retirement date is announced, Microsoft stops the automatic installation of companion apps through Microsoft 365 Apps updates. This change prevents eligible devices from receiving companion apps automatically through future Microsoft 365 Apps updates.

Note

Microsoft’s change won’t clear the **Enable automatic installation of Microsoft 365 companion apps** setting in the Microsoft 365 Apps admin center. We recommend that you clear this setting to avoid confusion when you later uninstall the companion apps.

To clear the setting:

1. In the Microsoft 365 Apps admin center, go to **Device Configuration** and select the **Modern App settings** tab.
2. Select **Microsoft 365 companion apps**.
3. Uncheck **Enable automatic installation of Microsoft 365 companion apps**.

#### Stop new installations through Intune

If the companion apps were deployed through Microsoft Intune, check whether the companion apps entry in Intune have **Required** or **Available for enrolled devices** assignments. If so, delete them. Otherwise, Intune reinstalls the companion apps after you uninstall them.

To delete the assignments:

1. In the Intune admin center, go to **Apps &gt; Windows**.
2. Select the **Microsoft 365 companion apps Win32 app** entry, and then select **Manage &gt; Properties**. If the entry isn't available, there are no **Required** or **Available for enrolled devices** assignments, and new installations won't occur.
3. Scroll down to **Assignments**, and select **Edit** to change the assignments.
4. Stop Intune-driven installation by deleting the **Required** assignment for the companion apps.
5. Stop Company Portal self-installations by deleting the **Available for enrolled devices** assignment for the companion apps.

#### Announce the retirement of the companion apps to end users

Microsoft recommends that you send an internal announcement before or at the time of uninstallation to avoid confusing users. Use the following template to announce the change.

##### Email template

Hi everyone,

Microsoft has made the decision to retire all Microsoft 365 companion apps:

- Calendar
- People
- Files

When it’s happening:

The apps will be fully retired and non-functional by December 16, 2026. The apps might disappear sooner depending on when your organization decides to uninstall them.

**What you can use instead:** The companion apps were an additional way to find calendar information, people, and files, so you can continue using all existing Microsoft 365 and Windows experiences.

For calendar information and people, use Outlook and Teams. For files, use Windows Search Box, File Explorer, SharePoint, OneDrive, Word, Excel, PowerPoint, and more. Copilot is another option for finding files, people, and calendar information, including when you only remember some details about what you’re looking for.

**What you need to do:** Admins will uninstall the apps from your device in most cases. However, if your organization doesn't manage your device, you must uninstall them yourself. Uninstalling one app uninstalls all of them.

There are two ways to uninstall:

1. Go to Window settings &gt; Apps &gt; Installed apps, search for Microsoft 365 companions, and select the **…** menu next to it. Select **Uninstall** and confirm.
2. Type Calendar, People, or Files into Windows Search Box. When the app appears, right-click and select **Uninstall**.

**What happens to your data in the apps:** Nothing happens to your data. Your files, calendar events, and contacts live in your Microsoft 365 services, not in the companion apps. All your data remains fully available and will not be deleted by the uninstallation.

Learn more: Microsoft 365 companion app retirement (`https://learn.microsoft.com/microsoft-365-apps/companions/companion-app-retirement`)

Questions? Contact *helpdesk contact*.

Thanks, *Admin / IT Department Name*

#### Uninstall companion apps by using a PowerShell script

Use the provided PowerShell uninstallation script to remove the Microsoft 365 companion apps from Windows devices. Deploy the script by using Intune or another device management tool that supports running PowerShell scripts.

If your organization doesn't use a device management tool that can run PowerShell scripts, an administrator can run the script manually on individual devices. You must run the script with administrator permissions.

The script checks whether the companion apps are installed and removes them if they are present. If the apps aren't installed, the script makes no changes and finishes.

##### Deploy the uninstall script using Intune

If your organization uses Intune, follow these steps to deploy the uninstall script as a platform script to managed Windows devices.

If the platform script fails, Intune automatically retries it three times. If all three retries fail, Intune doesn't attempt to run the platform script again unless the script or its settings are changed.

Note

Intune uses the Microsoft Intune Management Extension to run PowerShell scripts on managed Windows devices. Administrators don't need to install this component separately. Intune installs it automatically on eligible devices when you assign a PowerShell script. For information about the Intune management extension for Windows, see [Intune management extension for Windows](/en-us/intune/device-management/tools/management-extension-windows).

1. Copy the script from the PowerShell uninstallation script and save it.
2. In the Intune admin center, go to **Devices** &gt; **Scripts and remediations** &gt; **Platform scripts** &gt; **Add** &gt; **Windows 10 and later**.

![Screenshot of the Intune Platform scripts user interface.](media/devices-scripts-remediation.png)

1. On **Basics**, enter a name for this script, such as "Uninstall Microsoft 365 Companion apps," and select **Next**.
2. In **Script settings**, enter the following properties, and then select **Next**.

    - **Script location**: Browse to the PowerShell.ps1 file that you saved in step 1.
    - **Run this script using the logged on credentials**: You must run the script in the system context, so select **No**.
    - **Enforce script signature check**: Select **No** for the provided script.
    - **Run script in 64-bit PowerShell host**: Select **Yes** to use the native 64-bit Windows environment on 64-bit devices. You can't install companion apps on 32-bit devices.

![Screenshot of the Intune Add PowerShell script user interface.](media/add-powershell-script.png)

1. Specify which devices should run the uninstall script by selecting the relevant Microsoft Entra groups.

    1. Select **Assignments** &gt; **Select groups to include**. An existing list of Microsoft Entra groups is shown.
    2. Select the groups that contain the devices you want to target, and then select **Next**.

![Screenshot of the Intune Add PowerShell script device assignment user interface.](media/add-powershell-script-assign.png)

1. In **Review + create**, a summary is shown of the settings you configured. Select **Create** to deploy the script to the groups you chose. The script runs on targeted devices when they next check in with Intune.
2. Monitor the run status of the script by going to **Devices** &gt; **Scripts and remediations** &gt; **Platform scripts**. Select the platform script you created, such as "Uninstall Microsoft 365 Companion apps," and then review **Device status**.

For guidance on common issues and resolutions, consult the general article on running PowerShell scripts on Windows devices in Intune: [Common issues and resolutions](/en-us/intune/device-management/tools/run-powershell-scripts-windows#common-issues-and-resolutions).

#### Troubleshooting

##### The companion apps reappear after you uninstalled them

If the companion apps are reinstalled after you removed them, check whether your device management tool still has a setting that reinstalls the apps.

If you use Intune, check whether there's still a **Required** assignment for the **Microsoft 365 companion apps Win32 app** entry in Intune. A **Required** assignment causes Intune to reinstall the apps. To fix this problem, remove the **Required** assignment as described in [Stop new installations through Intune], and then uninstall the apps again.

##### Issues with the companion apps during the retirement period

Microsoft no longer provides updates and fixes, including security fixes, for the companion apps. If you encounter an issue that requires a fix during the retirement period, uninstalling the companion apps is the solution. See the uninstall guidance in this article.

### PowerShell uninstallation script

Use the following PowerShell script to uninstall the Microsoft 365 companion apps.

```
$ErrorActionPreference = "Stop"

$packageName = "Microsoft.M365Companions"
$packageFamily = "Microsoft.M365Companions_8wekyb3d8bbwe"

$xpdInventoryKey =
    "HKLM:\SOFTWARE\Microsoft\XPD\Inventory\$packageFamily"

try {
    Write-Output "Starting Microsoft 365 Companion Apps removal."

    # Remove provisioning to prevent registration for new users.
    $provisionedPackages = @(
        Get-AppxProvisionedPackage -Online -ErrorAction Stop |
        Where-Object DisplayName -eq $packageName |
        Sort-Object PackageName -Unique
    )

    if ($provisionedPackages.Count -eq 0) {
        Write-Output "No Companion provisioning was found."
    }

    foreach ($package in $provisionedPackages) {
        Write-Output "Removing provisioned package: $($package.PackageName)"

        Remove-AppxProvisionedPackage `
            -Online `
            -PackageName $package.PackageName `
            -AllUsers `
            -ErrorAction Stop |
        Out-Null
    }

    # Remove registrations for existing users.
    $installedPackages = @(
        Get-AppxPackage `
            -AllUsers `
            -Name $packageName `
            -PackageTypeFilter Main `
            -ErrorAction Stop |
        Sort-Object PackageFullName -Unique
    )

    if ($installedPackages.Count -eq 0) {
        Write-Output "No existing Companion registrations were found."
    }

    foreach ($package in $installedPackages) {
        Write-Output "Removing installed package: $($package.PackageFullName)"

        Remove-AppxPackage `
            -Package $package.PackageFullName `
            -AllUsers `
            -ErrorAction Stop
    }

    # Verify existing-user registrations are absent.
    $remainingInstalled = @(
        Get-AppxPackage `
            -AllUsers `
            -Name $packageName `
            -PackageTypeFilter Main `
            -ErrorAction Stop
    )

    if ($remainingInstalled.Count -gt 0) {
        $names = $remainingInstalled.PackageFullName -join ", "
        throw "Packages remain registered: $names"
    }

    Write-Output "Verified that no Companion registrations remain."

    # Verify future-user provisioning is absent.
    $remainingProvisioned = @(
        Get-AppxProvisionedPackage -Online -ErrorAction Stop |
        Where-Object DisplayName -eq $packageName
    )

    if ($remainingProvisioned.Count -gt 0) {
        $names = $remainingProvisioned.PackageName -join ", "
        throw "Packages remain provisioned: $names"
    }

    Write-Output "Verified that no Companion provisioning remains."

    # Reconcile package-specific XPD inventory.
    if (Test-Path $xpdInventoryKey) {
        Write-Output "Removing stale XPD inventory: $xpdInventoryKey"

        Remove-Item `
            -Path $xpdInventoryKey `
            -Recurse `
            -Force `
            -ErrorAction Stop
    }

    if (Test-Path $xpdInventoryKey) {
        throw "The stale XPD inventory key could not be removed."
    }

    Write-Output "Verified that no Companion XPD inventory remains."
    Write-Output "Microsoft 365 Companion Apps were removed successfully."
    exit 0
}
catch {
    Write-Error "Microsoft 365 Companion Apps removal failed: $($_.Exception.Message)"
    exit 1
}
```

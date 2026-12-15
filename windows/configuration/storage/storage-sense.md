---
source: https://learn.microsoft.com/windows/configuration/storage/storage-sense
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tJRLWKEr3a2BOknz0paWkB0RpeY="
last_modified: Fri, 04 Dec 2026 06:05:02 GMT
learn_updated_at: 2026-02-03T18:57:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/storage/storage-sense
sha256: 9b03e37a2e895007f8ee09d711c2e84be2074700689c190efd87b2cbb9280ec2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Storage Sense in Windows

Storage Sense is a Windows feature that helps automatically free up disk space by deleting unnecessary files—like temporary files, items in the recycle bin, and offline content from OneDrive. For IT administrators, especially those managing large device fleets, configuring Storage Sense is a low-effort, high-impact way to ensure devices remain performant and up to date. When left unmanaged, low disk space can prevent critical updates from installing, degrade system performance, and lead to user frustration. When configuring Storage Sense through policy settings, IT admins can automate storage maintenance and reduce support overhead.

## Practical scenarios

In sectors like education and in frontline roles across industries such as retail, healthcare, or manufacturing, devices with limited storage capacity are commonly deployed due to cost and portability considerations. For example, students using 64 GB Windows laptops in a shared device program might quickly run out of space due to cached files, downloads, and app data. Similarly, frontline workers using shared, shift-based devices often lack the time or permissions to manage storage manually. In both scenarios, Storage Sense can be configured to automatically remove unused files and optimize storage, helping ensure devices stay responsive and updates install without disruption.

## Configuration

By default, Storage Sense is enabled and set to run automatically when disk space is running low. IT administrators can customize its behavior to align with organizational policies and user requirements.

The available configuration options include:

- Enable or disable Storage Sense at the system level.
- Enable or disable the cleanup of user temporary files.
- Set retention thresholds for cloud-backed content: define the minimum number of days a file must remain unaccessed before it's offloaded from the local device (while remaining available in the cloud).
- Configure cleanup of the Downloads folder: specify the minimum number of days files must remain unaccessed before deletion.
- Configure cleanup of the Recycle Bin: set how many days items remain before permanent removal.
- Define the execution cadence for Storage Sense: choose to run Storage Sense daily, weekly, monthly, or only when disk space is low.

The following instructions provide details about how to configure your devices. Select the option that best suits your needs.

# [Intune](#tab/intune)
To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use the following settings:

| Category | Setting name | Value |
| --- | --- | --- |
| **Storage** | Allow Storage Sense Global | Toggle to **Allow** or **Block** |
| **Storage** | Allow Storage Sense Temporary Files Cleanup | Toggle to **Allow** or **Block** |
| **Storage** | Config Storage Sense Cloud Content Dehydration Threshold | Specify a value in the range **0-365** |
| **Storage** | Config Storage Sense Downloads Cleanup Threshold | Specify a value in the range **0-365** |
| **Storage** | Config Storage Sense Recycle Bin Cleanup Threshold | Specify a value in the range **0-365** |
| **Storage** | Config Storage Sense Global Cadence | Choose from: **0** - Only when disk space is low (default) **1** - Daily **7** - Weekly **30** - Monthly |

Assign the policy to a group that contains as members the devices or users that you want to configure.

# [CSP](#tab/csp)
You can configure devices using the [Policy CSP](/en-us/windows/client-management/mdm/policy-csp-settings#pagevisibilitylist).

| Setting |
| --- |
| - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/Storage/`[AllowStorageSenseGlobal](/en-us/windows/client-management/mdm/policy-csp-Storage#allowstoragesenseglobal) - **Data type:** Integer - **Value:** `1` to allow `0` to block |
| - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/Storage/`[AllowStorageSenseTemporaryFilesCleanup](/en-us/windows/client-management/mdm/policy-csp-Storage#allowstoragesensetemporaryfilescleanup) - **Data type:** Integer - **Value:** `1` to allow `0` to block |
| - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/Storage/`[ConfigStorageSenseCloudContentDehydrationThreshold](/en-us/windows/client-management/mdm/policy-csp-Storage#configstoragesensecloudcontentdehydrationthreshold) - **Data type:** Integer - **Value:** [0-365] |
| - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/Storage/`[ConfigStorageSenseDownloadsCleanupThreshold](/en-us/windows/client-management/mdm/policy-csp-Storage#configstoragesensedownloadscleanupthreshold) - **Data type:** Integer - **Value:** [0-365] |
| - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/Storage/`[ConfigStorageSenseRecycleBinCleanupThreshold](/en-us/windows/client-management/mdm/policy-csp-Storage#configstoragesenserecyclebincleanupthreshold) - **Data type:** Integer - **Value:** [0-365] |
| - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/Storage/`[ConfigStorageSenseGlobalCadence](/en-us/windows/client-management/mdm/policy-csp-Storage#configstoragesenseglobalcadence) - **Data type:** Integer - **Value:** `0` - Only when disk space is low (default) `1` - Daily `7` - Weekly `30` - Monthly |

# [GPO](#tab/gpo)
To configure a device with group policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a group policy object (GPO) and use the following settings:

| Group policy path | Group policy setting | Value |
| --- | --- | --- |
| **Computer Configuration\Administrative Templates\System\Storage Sense** | Allow Storage Sense | **Enabled** or **Disabled** |
| **Computer Configuration\Administrative Templates\System\Storage Sense** | Allow Storage Sense Temporary Files Cleanup | **Enabled** or **Disabled** |
| **Computer Configuration\Administrative Templates\System\Storage Sense** | Config Storage Sense Cloud Content Dehydration Threshold | Specify a value in the range **0-365** |
| **Computer Configuration\Administrative Templates\System\Storage Sense** | Config Storage Sense Downloads Cleanup Threshold | Specify a value in the range **0-365** |
| **Computer Configuration\Administrative Templates\System\Storage Sense** | Config Storage Sense Recycle Bin Cleanup Threshold | Specify a value in the range **0-365** |
| **Computer Configuration\Administrative Templates\System\Storage Sense** | Config Storage Sense Global Cadence | Choose from: **During low free disk space** (default) **Every day** **Every week** **Every month** |

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units, [filtered using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29), or [filtered using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

# [Settings](#tab/settings)
1. Go to **Settings &gt; System &gt; Storage &gt; Storage Sense**, or use the following shortcut:
2. Configure the following options:

    - **Cleanup of temporary files**
    - **Automatic User content cleanup**
    - **Locally available cloud content**
    - **Cleanup schedules**

---

## User Experience

When Storage Sense is configured, automatic disk space management is executed without needing to manually delete temporary files or manage storage. This leads to a smoother user experience, as devices remain responsive and updates can be installed without issues related to low disk space. Users might notice that temporary files are cleaned up periodically, and they don't have to worry about running out of space due to cached data or old files.

---
source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-progress-health
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ouLPIDblMV8nxSAM0jzF1WUWbOA="
last_modified: Fri, 04 Dec 2026 17:52:21 GMT
learn_updated_at: 2026-06-15T07:15:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/cloud-update-progress-health
sha256: 919a0a9d9e7661cfb577d005eddd2dfa681d46fce5644cb9c5ff4397543a4275
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Update progress and health - Microsoft 365 Apps

Use the Overview, Devices, and Issues tabs in cloud update to monitor update progress for Microsoft 365 Apps. These views help you confirm that devices are moving through the rollout as expected, identify update issues that need attention, and review device-level details when you need to investigate a specific device.

## Monitor update progress

Update progress shows the rollout status for devices managed by the selected cloud update profile. Use this view to understand how many devices are updated, in progress, failed, or not started for the latest release. You can use the progress summary to validate rollout activity, identify devices that are falling behind, and decide when to review device-level details.

[![Screenshot of the Microsoft 365 Apps admin center showing the Monthly Enterprise page under cloud update. The left navigation menu lists sections such as Overview, Current, Monthly Enterprise, Settings, Health, Inventory, and Setup. The main panel displays rollout information with a status of Active, a current release date of April 14, 2026, and a next release date of May 12, 2026. An update progress section shows 44% of devices updated, with a horizontal bar indicating device states, updated, in progress, failed, and not started. On the right, the update health section reports five failed devices and one total issue, with the top issue listed as 'File operation failed' affecting five devices, along with an error code.](media/cloud-update/updatehealth-figure1-overview-sm.png)](media/cloud-update/updatehealth-figure1-overview-lg.png#lightbox)

## Review rollout waves

Note

[Enhanced rollout waves](/en-us/microsoft-365-apps/admin-center/cloud-update-enhancements#enhanced-rollout-waves) is rolling out gradually and might not be available in your tenant right away. If this experience isn’t available in your tenant, see [rollout waves](/en-us/microsoft-365-apps/admin-center/cloud-update-old-overview#rollout-waves) for guidance on the existing experience.

If rollout waves are configured for the profile, use waves overview to review how devices are distributed across waves and when each wave is scheduled to start. Waves overview helps you confirm that the rollout is following the expected schedule and that devices are assigned to the correct wave before or during the update rollout.

From the Overview tab, select **View waves overview** to open the flyout. The flyout shows wave details, including the wave name, start date, device count, and rollout status for each wave. Use this information to track wave-level progress, identify waves that have not started, and determine whether a device is expected to update based on its assigned wave.

[![Screenshot of the Microsoft 365 Apps admin center showing the Wave overview pane for a Cloud Update profile. The pane displays rollout waves with their start dates, completion status, and device status counts. Rollout waves 1 through 4 are completed, with one device updated in each wave and no failed, in-progress, not-started, or rollback devices.](media/cloud-update/waves-figure2-overview-sm.png)](media/cloud-update/waves-figure2-overview-lg.png#lightbox)

Note

In some cases, a device in a later wave can show a completed status before its scheduled wave starts. This status can occur when the device is already up to date when it onboards to cloud update, when an online repair updates the installation, or when the Office Deployment Tool changes the installation and triggers an update.

## Monitor update health

Update health helps you identify and resolve update issues for Microsoft 365 Apps. Many update issues are temporary and resolve after the device retries the update. Use update health to find devices that repeatedly fail, understand what is preventing the update from applying, and determine whether an issue requires admin action.

The update health card is available on the Overview tab for each cloud update profile. The card summarizes active update issues for devices in the profile, including the number of affected devices and the top issue detected. Use this card to quickly confirm whether updates are progressing normally or whether a subset of devices needs further review.

Use the Issues tab to review update issues across devices in the selected profile. The Issues tab groups devices by issue and shows the number of affected devices, the error code, and a description of the issue. Select an issue to open a details pane that lists the impacted devices, provides an option to export the device list, and includes a link to the Office update troubleshooting article. Use this view to understand the scope of an issue, identify common failure patterns, and prioritize which issues to investigate first.

[![Screenshot of the Microsoft 365 Apps admin center showing the 'Monthly Enterprise' page with the 'Issues' tab selected under cloud update. The left navigation menu lists sections such as Overview, Current, Monthly Enterprise, Settings, Health, Inventory, and Setup. The main panel displays 'Update Issues and Troubleshooting' with a table showing a single issue named 'File operation failed' affecting five devices with error code 30033. A details pane on the right highlights 'File operation failed' with five affected devices and error code 30033, followed by a table listing device names, last contact dates, Office version, and last user for each affected device.](media/cloud-update/updatehealth-figure2-issues-sm.png)](media/cloud-update/updatehealth-figure2-issues-lg.png#lightbox)

Use the Devices tab to review all devices managed by the selected profile. The Devices tab includes status summaries, filters, and sortable columns that help you narrow the device list by update status, version, update channel, rollout wave, error code, last contact time, or other device details. Use this view to validate rollout progress, find outliers, and drill down to a specific device when you need more information for troubleshooting.

[![Screenshot of the Microsoft 365 Apps admin center showing the 'Monthly Enterprise' page with the 'Devices' tab selected under cloud update. The left navigation menu includes sections such as Home, Cloud Update, Overview, Current, Monthly Enterprise, Settings, Health, Inventory, Learn More, and Setup. The main panel displays device update status summary tiles including 'All 9', 'Completed 4', 'Failed 5', 'In progress 0', 'Not started 0', 'Pending reboot 0', 'Rolling back 0', 'Rolled back 0', 'Cancelling rollback 0', and 'Can't roll back 0'. Below the summary, a table lists devices with columns for name, Office version, build, update channel, update status, error code, last contact, last user, last user email, and cloud update status. Several devices show 'Complete' status while five devices show 'Failed' with error code 30033.](media/cloud-update/updatehealth-figure3-devices-sm.png)](media/cloud-update/updatehealth-figure3-devices-lg.png#lightbox)

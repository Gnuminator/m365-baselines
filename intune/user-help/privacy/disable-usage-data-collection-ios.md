---
source: https://learn.microsoft.com/intune/user-help/privacy/disable-usage-data-collection-ios
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "JTbNXGkPG1WMRnUgiUcZLfEDT7k="
last_modified: Fri, 04 Dec 2026 21:46:18 GMT
learn_updated_at: 2026-04-08T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/privacy/disable-usage-data-collection-ios
sha256: 013d9badb8326ef167ca2e0776aafa9eaaf1b95460837f269d345a8ec310ca13
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Share Company Portal usage data with Microsoft Intune - Microsoft Intune

When turned on, the Company Portal usage data feature shares your in-app performance and usage data with Microsoft. Sharing your Company Portal usage data helps to improve the reliability and performance of Microsoft products like Intune.

You can turn this feature on or off from the Settings app. Your organization can't change your usage data preference, and doesn't have any control over the collection of your data.

If you turn off Company Portal usage data:

- All optional telemetry and diagnostic data that's normally collected and sent to Intune will stop being sent.
- Proactive troubleshooting will no longer be possible, so you'll need to manually upload your logs to Intune if you have a problem with the device.

The usage data setting doesn't control the data that's required to run the Intune service. That data will continue to be sent to Intune but doesn't contain any personal information.

## Edit usage data preferences

Change your usage data preferences to turn usage data collection on or off.

1. Open the **Settings** app.
2. Go to **Apps** and tap **Company Portal**.
3. Switch the **Usage Data** toggle to the off position (to stop usage and diagnostic data from being sent to Intune), or to the on position (to allow usage and diagnostic data to be sent to Intune).

## Enable or disable advanced logging

The **Enable Advanced Logging** setting is available in the Intune Company Portal app for iOS/iPadOS devices. Device users can able to enable or disable advanced logging on a device. By turning on advanced logging, detailed log reports will be sent to Microsoft to troubleshoot issues. By default, the **Enable Advanced Logging** setting will be off. Device users should keep this setting off unless otherwise instructed by their organization's IT admin.

To modify this setting on an iOS/iPadOS device:

1. Open the **Settings** app.
2. Find **Company Portal**.
3. Under **Diagnostics**, turn on or off the **Enable Advanced Logging** toggle.

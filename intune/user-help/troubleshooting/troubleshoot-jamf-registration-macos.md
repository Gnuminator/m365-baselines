---
source: https://learn.microsoft.com/intune/user-help/troubleshooting/troubleshoot-jamf-registration-macos
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "EJ2S+FrleV265FkRzUfhL4F5GPk="
last_modified: Wed, 09 Dec 2026 02:33:19 GMT
learn_updated_at: 2026-12-08T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/troubleshooting/troubleshoot-jamf-registration-macos
sha256: 38ce459f631a1c233f5ab9996aaf1fc12badb9959c9f61b844fac1f83fd905d4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Resolve Enrollment Issues on Macs Integrated with Jamf - Microsoft Intune

**Applies to macOS**

This article is for employees and students setting up a Mac for work or school access using Intune Company Portal. It describes how to resolve device registration issues on Macs managed by Jamf Pro. The Intune Company Portal app flags Jamf Pro-managed devices for the following device registration issues:

- Account not onboarded.
- Device is already enrolled.

## Account not onboarded

For a device to successfully enroll and register for work, use Jamf Self Service to open the Intune Company Portal. If you open the Company Portal app any other way, the device enrolls and registers without its connection to Jamf, which results in the *Account not onboarded* message.

To resolve this issue, exit Company Portal. Then open the Jamf Self Service app and select the Company Portal app that's available there to begin device registration.

## Device is already enrolled

The following actions can result in multiple instances of your device showing up in the Intune Company Portal and failed enrollment:

- The device you're using was previously enrolled, and it unenrolled from the Jamf service correctly but didn't successfully unenroll from the Microsoft Intune service.
- Several attempts to register the device were made.

Contact your support person for help with unenrolling your device, or see [Troubleshoot Jamf Pro integration- The device was previously enrolled in Intune](/en-us/troubleshoot/mem/intune/device-protection/troubleshoot-jamf#cause-6---the-device-was-previously-enrolled-in-intune) for steps to properly unenroll the device. Sign in to the Intune Company Portal app or [Company Portal website](https://go.microsoft.com/fwlink/?linkid=2010980) and go to **Help & support** for your organization's support information.

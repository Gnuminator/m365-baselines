---
source: https://learn.microsoft.com/microsoftteams/rooms/rooms-lifecycle-support
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "e7adYj4zc3R/P5w2cYdBB4UwGgk="
last_modified: Fri, 04 Dec 2026 05:04:53 GMT
learn_updated_at: 2026-08-19T14:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-lifecycle-support
sha256: 31fdc64b021263ae20eeb6e424854624a00c7036ff4a44079501bfc65d9c6d5f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Teams Rooms app and Windows versioning support - Microsoft Teams

By default, the Microsoft Teams Rooms application receives updates through the Microsoft Teams Rooms Pro Management Portal. The app uses an evergreen product lifecycle and only the current and the next most recent major version of the app is supported at any given time. The app bundles a specific version of the Teams desktop app that is modified for room use. The Teams desktop app updates frequently while the Teams Rooms app updates less frequently. This means Teams Rooms app current-1 version can be several Teams desktop app updates behind, so it's recommended to keep the Teams Rooms app updated to the latest version always. Learn more about the [Teams update process](../teams-client-update).

Microsoft supports the most current release of Teams Rooms (N) and the previous major release (N-1) (5.1.xxx and 5.0.xxx for example), the support structure for Teams Rooms is dynamic and depends on the availability of the latest version. When you encounter a code defect in a version of the application that's not the latest, you must install the latest version to receive a fix.

All releases are listed in the [Microsoft Teams Rooms release notes](rooms-release-note).

Important

When installing a new device that came with an older version of the Teams Rooms application, it is recommended to [manually update the application](/en-us/microsoftteams/rooms/rooms-operations#teams-rooms-on-windows-software-updates) after setting the account this ensures correct OS version and Windows Updates are installed on your device.

## Windows release support

Microsoft Teams Rooms requires the Windows IoT Enterprise or Windows Enterprise SKUs under the Global Availability Channel servicing option. These other Windows editions aren't supported:

- Windows Enterprise Long-term Servicing Branch (LTSB) / Long Term Servicing Channel (LTSC) editions
- Windows Internet of Things (IoT) Enterprise LTSB / LTSC editions
- any other edition of Windows such as Windows Pro or Home edition

New Windows feature updates aren't offered on Microsoft Teams Rooms devices immediately. There's an intentional delay of up to six months or more after the general availability date published on the [Windows release information](/en-us/windows/release-information/) page. This time is used to validate Windows release compatibility for the Microsoft Teams Rooms app, device hardware, and certified audio video peripherals. Validation begins and continues during active development of each major release of Windows. Extra time is needed to validate that all device manufacturers have built updated images for their devices, and for Microsoft to certify and test those images. During the validation period, the Microsoft Teams Rooms app uses [Windows Update for Business group policies](/en-us/windows/deployment/update/waas-manage-updates-wufb) to delay Windows feature updates. After any compatibility issues are found and resolved, the block is lifted via updating those group policies through a new Teams Rooms app release. Devices that run the Microsoft Teams Rooms app automatically update to an appropriate Windows release during the nightly maintenance reboot.

Important

During the validation period, Microsoft Teams Rooms devices should **not** be updated to the next release of Windows by any means. This includes overriding the group policies in place, or using other device management services. Any of these may cause issues for the Microsoft Teams Rooms app or may leave devices unusable.

The following table shows recommended and supported versions of Windows that are verified to support Microsoft Teams Rooms. All dates are listed in ISO 8601 format: YYYY-MM-DD.

| Version | Availability date | Microsoft Teams Rooms support status | Microsoft Teams Rooms Minimum application version |
| --- | --- | --- | --- |
| 25H2 | 2026-08-03 | Supported, Recommended | 5.6.210.0 |
| 24H2 | 2025-08-12 | Supported | 5.3.205.0 |
| 23H2 | 2023-10-31 | Not Supported | — |
| 22H2 | 2022-10-18 | Not Supported | — |

## Supported device lifecycle

Teams Rooms on Windows OEMs (Original Equipment Manufacturers) define their hardware sales and software support lifecycles. Once a Teams Rooms on Windows OEM no longer supports the device, Microsoft adds the device to the [end of service tab of the certified devices page](/en-us/microsoftteams/rooms/certified-hardware?tabs=eos). Hardware on this list may continue to receive Teams Rooms on Windows app updates as well as Windows feature updates; however, without OEM support the device may encounter bugs which cannot be fixed. Microsoft recommends customers replace hardware on the end of service list to ensure full supportability within an environment.

## Windows 10 end of support

### Support has ended for Teams Rooms devices running Windows 10

Support ended for Windows 10 on October 14, 2025, and devices will no longer receive security and feature updates and Teams Rooms and Teams Rooms Pro Management will no longer update, support, or test Teams Rooms apps on Windows 10. Upgrade your Teams Rooms on Windows devices to Windows 11 to continue to receive the latest productivity, security, and management features.

Utilize the Teams Rooms Pro Management Room Inventory export or the Windows 11 readiness checker to identify devices that need action. Devices running on Windows OS version 10.0.19045 or lower must be updated to Windows 11, if eligible, or replaced to continue receiving Teams Rooms and Teams Rooms Pro Management support and updates.

Most Teams Rooms devices running Windows 10 were automatically upgraded to Windows 11. However, some certified Teams Rooms devices can't be upgraded to Windows 11 and need to be replaced. The devices which can't upgrade to Windows 11 have been added to the [end of service tab of the certified devices page](/en-us/microsoftteams/rooms/certified-hardware?tabs=eos). Contact your device manufacturer for the specific models that are impacted.

Also, see [Microsoft product lifecycle notices for Windows 10 Enterprise](/en-us/lifecycle/products/windows-10-enterprise-and-education) and [Windows10 IoT Enterprise](/en-us/lifecycle/products/windows-10-iot-enterprise).

Important

Teams Rooms on Windows will not support devices placed on ESU: Teams Rooms on Windows has ended support for Windows 10 on the normal Windows 10 end-of-service date, October 14, 2025.

### Microsoft Teams App End of Availability on Surface Hub Running Windows 10 Team Edition

Effective October 14, 2025, the Microsoft Teams Rooms app based on classic Teams is no longer accessible on Surface Hub v1 and Surface Hub 2S devices running Windows 10 Team edition. This change aligns with the previously announced [retirement of the Teams classic client](/en-us/microsoftteams/teams-classic-client-end-of-availability) and the [end of support for Windows 10](/en-us/lifecycle/products/windows-10-team-surface-hub).

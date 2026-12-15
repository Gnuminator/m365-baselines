---
source: https://learn.microsoft.com/intune/device-enrollment/apple/enable-supervised-mode
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "CErIyTR7zSYFe756uu9fXmMUZnY="
last_modified: Fri, 04 Dec 2026 21:45:11 GMT
learn_updated_at: 2026-11-12T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-enrollment/apple/enable-supervised-mode
sha256: 120c21384b06b4a659b57c21f594820c31d6a10fb188f095f97d91cfff20c863
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Turn on iOS/iPadOS supervised mode with Microsoft Intune - Microsoft Intune

Apple iOS/iPadOS supervised mode gives administrators more options when managing Apple devices, making it useful for corporate-owned devices deployed at scale. For example, you can restrict AirDrop or prevent users from changing the name of the device. For a list of settings which require supervised mode, see [iOS device restriction settings in Intune](../../device-configuration/templates/ref-device-restrictions-apple).

Intune supports supervised mode as part of the Apple [Device Enrollment Program (DEP)](setup-automated-ios).

For a list of Apple controls that require supervision, see Apple's [Payload settings reference](https://support.apple.com/guide/deployment/dep2c1b2a43a/web).

## Turn on supervised mode after enrollment

After enrollment, the only way to turn on supervised mode is to connect an iOS/iPadOS device to a Mac and [use the Apple Configurator](setup-configurator-ios) (which will reset the device). You can't configure a device for supervised mode in Intune after enrollment.

Apple Configurator for iPhone can also be used to supervise devices. For more information, see the [Apple support doc](https://support.apple.com/apple-configurator).

## Identify a supervised device

To determine if a device is supervised, check the **Settings** app.

Users are notified that their devices are supervised in the **Settings** app. In the app at the top of the screen, a static message shows the message **This iPhone is supervised and managed by *`<your organization>`***.

---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-personalization
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8wlWW9RmPFukie9eeUjCzI6T/S8="
last_modified: Sat, 05 Dec 2026 08:59:50 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-personalization
sha256: 0f263f6636f00b27927ab5e3682c1d487ff339d91dbf325f74eafb390e49beb1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Personalization

Use to configure settings to personalize a PC.

## Applies to

| Setting | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| DeployDesktopImage | ✅ |  |  |  |
| DeployLockScreenImage | ✅ |  |  |  |
| DesktopImageUrl | ✅ |  |  |  |
| LockScreenImageUrl | ✅ |  |  |  |

## DeployDesktopImage

Deploy a .jpg, .jpeg, or .png image to the device to be used as a desktop image. If you have a local file and want to embed it into the package being deployed, you configure this setting and DesktopImageUrl.

When using **DeployDesktopImage** and [DeployLockScreenImageFile](#deploylockscreenimage, the file names need to be different.

## DeployLockScreenImage

Deploy a .jpg, .jpeg, or .png image to the device to be used as lock screen image. If you have a local file and want to embed it into the package being deployed, you configure this setting and LockScreenImageUrl.

When using DeployDesktopImage and **DeployLockScreenImageFile**, the file names need to be different.

## DesktopImageUrl

Specify a .jpg, .jpeg, or .png image to be used as desktop image. This setting can take an HTTP or HTTPS URL to a remote image to be downloaded or a file URL to a local image. If you have a local file and want to embed it into the package being deployed, you also set DeployDesktopImage.

## LockScreenImageUrl

Specify a .jpg, .jpeg, or .png image to be used as Lock Screen Image. This setting can take an HTTP or HTTPS URL to a remote image to be downloaded or a file URL to an existing local image. If you have a local file and want to embed it into the package being deployed, you also set DeployLockScreenImage.

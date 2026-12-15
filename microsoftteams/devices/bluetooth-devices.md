---
source: https://learn.microsoft.com/microsoftteams/devices/bluetooth-devices
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9869UnkJz7+IJRg83s+3rm25D+g="
last_modified: Fri, 04 Dec 2026 08:58:39 GMT
learn_updated_at: 2026-11-19T21:28:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/devices/bluetooth-devices
sha256: 6301eb1319249fcadd9f19f1760a85642efe47b7b1793855f2b3688c6f322f72
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Certified Native Bluetooth Devices - Microsoft Teams

Native Bluetooth personal peripherals refer to personal headsets or speakerphones that are directly paired and connected to the integrated Bluetooth radio of a host device, such as a PC or mobile phone, without requiring an adapter or also called a dongle. This article provides a comprehensive overview of Native Bluetooth personal peripherals and outlines the certification requirements necessary for compatibility with Microsoft Teams.

## Certification requirements

The certification program ensures that audio personal peripherals offer rich audio quality and full functionality with the Teams app experience. Functionalities included in this certification are:

- Calling
- Mute
- Teams button

Certified devices work with plug & play functionality with no extra configuration required and offer call control with Microsoft Teams. They also offer Mute sync status between the device and the Teams desktop client and vice versa. The certification program scope includes the use of the Teams desktop client only.

## Pairing Native Bluetooth peripherals to a Windows PC

To pair a Native Bluetooth Peripheral to your Windows 11 PC, start by ensuring that your peripheral and PC meets the minimum requirements.

1. Place the peripheral in pairing mode following the instructions from the manufacturer.
2. If the peripheral and your Windows PC support Swift Pair, you may see a notification prompting you to pair the device with a single select.
3. If you don't see this notification when the device enters pairing mode, the device can be paired manually through the **Settings** app. For more information about pairing Bluetooth peripherals with Windows, see [Pair a Bluetooth device in Windows - Microsoft Support](https://support.microsoft.com/windows/pair-a-bluetooth-device-in-windows-2be7b51f-6ae9-b757-a3b9-95ee40c3e242).

## Minimum Requirements

### Hardware Requirements

Native Bluetooth peripherals are supported on PCs that meet the minimum requirements for Windows 11 and have an integrated Bluetooth radio.

We recommend the following processors:

- **AMD - all Windows 11 compatible models**
- **Intel - Intel® Core™ 12th Gen processors or newer**
    - See the OS and software requirements section for recommended driver versions
- **Qualcomm - Snapdragon X or newer**
- **NVIDIA RTX Spark or newer**

PCs using aftermarket USB Bluetooth adapters are not recommended or certified. USB Bluetooth audio dongles that connect to the PC as a USB Audio device instead of a Bluetooth controller cannot support the Native Bluetooth experience in Microsoft Teams.

### OS and software requirements

- Windows: Windows 11
- macOS: Not supported yet

On Windows 11 PCs with Intel processors, we recommend the following minimum driver versions:

- **Intel Smart Sound Technology (Intel SST):**

    - Intel Core Ultra processors (Series 2): 20.42.11233.0 or newer
    - Intel Core Ultra processors (Series 1): 20.40.11112.5 or newer
    - Intel Core 12th Gen / 13th Gen: 10.29.00.11261 or newer
- **Intel Bluetooth: 23.70.x or newer**
- **Intel Wi-Fi: 23.70.x or newer**

### Minimum Teams desktop app version

- Teams App version: 24335.208.3315.1951 or newer

## Known issues

- Teams button won't work consistently in the following cases:
    - Connecting more than one Bluetooth peripheral directly to the laptop at the same time.
    - Logging into more than one tenant under the same Teams desktop client.
    - When the Teams desktop client is closed and reopened, it needs a few seconds for the Teams button to work again. If this doesn't work, turn off and on your headset to resolve the issue.
- Mute status sync from the Teams desktop client to the device works only with Teams-certified peripherals.

### Checking driver versions

#### Checking iSST driver version

1. Open **Device Manager**.
2. Locate **Sound, Video, and Game Controllers** and expand it.
3. Find **Intel Smart Sound Technology (iSST)**.
4. Right-click and select **Properties** and go to the **Driver** tab to check the driver version.

#### Checking Intel Bluetooth driver version

1. Open **Device Manager**.
2. Locate **Bluetooth** and expand it.
3. Find **Intel(R) Wireless Bluetooth**.
4. Right-click and select **Properties** and go to the **Driver** tab to check the driver version.
5. Download the latest version from [Intel Wireless Bluetooth Drivers for Windows 10 and Windows 11](https://www.intel.com/content/www/us/en/download/19351/intel-wireless-wi-fi-drivers-for-windows-10-and-windows-11.html?wapkw=wifi).

#### Checking Intel Wi-Fi driver version

1. Open **Device Manager**.
2. Locate **Network Adapters** and expand it.
3. Find **Intel(R) Wi-Fi Component**.
4. Right-click and select **Properties** and go to the **Driver** tab to check the driver version.
5. Download the latest version from [Intel Wireless Wi-Fi Drivers for Windows 10 and Windows 11](https://www.intel.com/content/www/us/en/download/19351/intel-wireless-wi-fi-drivers-for-windows-10-and-windows-11.html?wapkw=wifi).

## Certified Native Bluetooth peripherals

Native Bluetooth peripherals can be certified either for Bluetooth Classic Audio, or as Dual Mode with support for both Classic Audio and LE Audio.

Certified Dual Mode devices deliver improved voice fidelity in Teams calls when connected to a Windows 11 PC that supports LE Audio. When connected to a Windows 11 PC that only supports Classic Audio, these devices continue to deliver a certified experience with Teams.

To check if your PC supports Bluetooth LE Audio, see [Check if a Windows 11 device supports Bluetooth Low Energy Audio](https://support.microsoft.com/windows/hardware/bluetooth/check-if-a-windows-11-device-supports-bluetooth-low-energy-audio)

To see a list of supported Bluetooth personal peripherals, see [Certified personal peripherals](/en-us/microsoftteams/devices/usb-devices?tabs=bluetooth).

## Requirements for Spatial Audio on Native Bluetooth devices

Spatial Audio is only available for Bluetooth LE Audio connections, and only when the PC supports Super Wideband Stereo. To check if your PC supports Super Wideband Stereo, visit [Configuring Bluetooth LE Audio quality settings on Windows 11](https://support.microsoft.com/windows/hardware/bluetooth/configuring-bluetooth-le-audio-quality-settings-on-windows-11)

## Troubleshooting

The performance of a peripheral in Native Bluetooth mode is impacted by the Bluetooth radio on the host PC. We recommend installing the latest firmware updates for both peripherals and Bluetooth radio.

If problems persist, start by reviewing the Bluetooth troubleshooting steps at [Fix Bluetooth problems in Windows - Microsoft Support](https://support.microsoft.com/help/14169/windows-10-fix-bluetooth-problems).

A small portion of users may need to continue to use a USB dongle to connect to the peripheral instead of using a Native Bluetooth connection to their Windows PC. This can happen in scenarios such as working in a high-density wireless environment, if the PC's Bluetooth radio is heavily used by multiple paired devices, or with certain PCs with older Bluetooth radios that are no longer receiving manufacturer support.

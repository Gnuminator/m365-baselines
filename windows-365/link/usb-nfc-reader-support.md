---
source: https://learn.microsoft.com/windows-365/link/usb-nfc-reader-support
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/4cY/IvfT6qavZ1sxmF/ybETvck="
last_modified: Sat, 05 Dec 2026 08:16:36 GMT
learn_updated_at: 2026-10-16T02:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/usb-nfc-reader-support
sha256: fcf5cc39c0839fbda72cbac8fd8749733975c36a344b5dbbb0579620ffc24da3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# USB NFC smart card reader support for Windows 365 Link

Windows 365 Link supports USB-CCID (Chip Card Interface Device) compatible near-field communication (NFC) FIDO2 smart card readers that:

- Are compatible with the chip card interface device (CCID) USB protocol.
- Have USB base class **0b** and subclass **00**.
- Use NFC Client to Authenticator Protocol (CTAP) for FIDO2 sign in.
- Don’t require a third-party driver (either from Windows Update or through manual driver installation)
- Work on a Windows Desktop with the inbox CCID driver.

For more information, see [Microsoft Class Drivers for USB CCID Smart Cards](/en-us/previous-versions/windows/hardware/design/dn653571%28v=vs.85%29).

## Check compatibility

There are two ways to check if your NFC reader is compatible with Windows 365 Link.

- Refer to the documentation provided by the reader's manufacturer.
- Use the Device Manager on your PC:
    1. Plug in the USB NFC reader to a Windows PC (not Windows 365 Link).
    2. In Device Manager, locate the reader device, right-click on it, and select **Properties**.
    3. In the **Details** tab, select **Compatible Ids** properties.
    4. The reader is compatible if **USB\Class\_0b&SubClass\_00** is in the list.

![Screencap of smartcard reader properties.](media/usb-nfc-support/smartcard-reader-properties.png)

## Sign in with an NFC Reader

Whether you sign into a device you used before or a new device, follow these steps to sign in with an NFC reader:

1. On the landing page, select the USB icon.
2. After you see the sign in prompt **Tap your security key on the reader or insert it into the USB port**, tap your key on the NFC reader.
3. Type your security key PIN (if necessary).
4. Type the FIDO PIN and press Enter on your keyboard.
5. Tap and hold the FIDO token against the reader.
6. You’re signed in.

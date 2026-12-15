---
source: https://learn.microsoft.com/windows/deployment/volume-activation/appendix-information-sent-to-microsoft-during-activation-client
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "lwHs4CrBLSW9ubjF+pTfI2Ir+kI="
last_modified: Sat, 05 Dec 2026 09:00:29 GMT
learn_updated_at: 2026-11-18T15:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/volume-activation/appendix-information-sent-to-microsoft-during-activation-client
sha256: d66de28b97f39432d2e6232d8cba5b124c7ef5e39a49f74a37206d26a8149aea
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Appendix information sent to Microsoft during activation

Tip

Looking for information on retail activation?

- [Activate Windows](https://support.microsoft.com/windows/activate-windows-c39005d4-95ee-b91e-b399-2820fda32227).
- [Product activation for Windows](https://support.microsoft.com/windows/product-activation-for-windows-online-support-telephone-numbers-35f6a805-1259-88b4-f5e9-b52cccef91a0).

When a computer running a currently supported version of Windows is activated, the following information is sent to Microsoft:

- The Microsoft product code (a five-digit code that identifies the Windows product being activated).
- A channel ID or site code that identifies how the Windows product was originally obtained. For example, a channel ID or site code identifies whether the product was:

    - Originally purchased from a retail store.
    - Obtained as an evaluation copy.
    - Obtained through a volume licensing program.
    - Preinstalled by a computer manufacturer.
- The date of installation and whether the installation was successful.
- Information that helps confirm that the Windows product key isn't altered.
- Computer make and model.
- Version information for the operating system and software.
- Region and language settings.
- A unique number called a *globally unique identifier* (GUID), which is assigned to the computer.
- Product key (hashed) and product ID.
- BIOS name, revision number, and revision date.
- Volume serial number (hashed) of the hard disk drive.
- The result of the activation check.

    This result includes error codes and the following information about any activation exploits and related malicious or unauthorized software that was found or disabled:

    - The identifier of the activation exploit.
    - The current state of the activation exploit, such as cleaned or quarantined.
    - Computer manufacturer's identification.
    - The file name and hash of the activation exploit in addition to a hash of related software components that might indicate the presence of an activation exploit.
- The name and a hash of the contents of the computer's startup instructions file.
- If the Windows license is on a subscription basis, information about how the subscription works.

Standard computer information is also sent, but the computer's IP address is only kept temporarily.

## Use of information

Microsoft uses the information to confirm a properly licensed copy of the software. Microsoft doesn't use the information to contact individual consumers.

For more information, see [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement).

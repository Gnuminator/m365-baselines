---
source: https://learn.microsoft.com/entra/identity/authentication/how-to-register-entra-passkey-windows
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "8IjLK9bDJeTcqosooh6sx3GHVDg="
last_modified: Sat, 05 Dec 2026 09:53:00 GMT
learn_updated_at: 2026-08-13T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-register-entra-passkey-windows
sha256: e3d3cce9b74442cdaf27ef4e7fc40f1764a64cf5fccb687b48542f6f4b1a9d53
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Register a Microsoft Entra passkey on Windows - Microsoft Entra ID

This article shows how to register a Microsoft Entra passkey on Windows. A Microsoft Entra passkey on Windows is a device-bound passkey stored in the local Windows Hello container. Unlike synced passkeys, a passkey on Windows doesn't sync across devices — each device requires a separate passkey registration. This approach enables phishing-resistant sign-in with a Windows Hello biometric or PIN, without requiring the device to be Microsoft Entra joined or registered.

For an overview of Microsoft Entra passkey on Windows and how it compares with Windows Hello for Business, see [Microsoft Entra passkey on Windows](how-to-authentication-entra-passkeys-on-windows).

## Prerequisites

Confirm these requirements before you register:

- Your administrator enabled passkeys (FIDO2) and created a passkey profile that allows Windows Hello AAGUIDs. For configuration steps, see [Configure a profile for Microsoft Entra passkey on Windows](how-to-authentication-entra-passkeys-on-windows#configure-a-profile-for-microsoft-entra-passkey-on-windows).
- The device runs a supported version of Windows.
- Attestation must not be enforced in the passkey profile.

For the list of supported Windows Hello passkey AAGUIDs, see [Supported Windows Hello passkey AAGUIDs](how-to-authentication-entra-passkeys-on-windows#supported-windows-hello-passkey-aaguids).

## Register a passkey on Windows

To register a passkey on your Windows device, follow these steps:

1. Open a web browser and sign in to [Security info](https://mysignins.microsoft.com/security-info).
2. Sign in with multifactor authentication (MFA).
3. Tap **Add sign-in method** &gt; **Choose a method** &gt; **Passkey**.
4. Tap **Next**.
5. Select where you want to save your passkey (FIDO2).

    Note

    Options displayed vary depending on your browser and device operating system. If the device where you started the registration process supports passkeys (FIDO2), you'll be asked to save the passkey to that device. Select **Use another device** or **More options** to display additional ways for you to save the passkey.

    ![Screenshot of the dialog where to save your passkey (FIDO2) in My Security info.](media/how-to-register-passkey-with-security-key/choose-where-store-passkey.png)

After verification, Windows creates the passkey and stores it in the local Windows Hello container. You can now use this passkey to sign in to Microsoft Entra ID.

Note

If a Windows Hello for Business credential already exists for the same account, passkey registration might fail. For more information, see [Microsoft Entra passkey on Windows](how-to-authentication-entra-passkeys-on-windows#faq).

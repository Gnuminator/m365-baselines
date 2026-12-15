---
source: https://learn.microsoft.com/entra/identity/authentication/how-to-register-passkey-with-security-key
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bWUT14tS8kaP/hiI+V7ews+k85o="
last_modified: Mon, 07 Dec 2026 18:53:14 GMT
learn_updated_at: 2026-12-07T18:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-register-passkey-with-security-key
sha256: 551f7fc999e34161d70b1eeadc0c094a3e1a1e2c5d266ab9e62cd6907c9cd53a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Register a passkey with a FIDO2 security key - Microsoft Entra ID

FIDO2 security keys are device-bound passkeys stored on a physical authenticator. The private key never leaves the security key, which provides strong protection against remote phishing attacks. Security keys are recommended for highly regulated industries or users with elevated privileges.

This article shows how to register a passkey as an authentication method by using a FIDO2 security key. After registration, you can [sign in with the security key](how-to-security-key-sign-in).

## First-time registration

To register a passkey for the first time, open [Security info](https://mysignins.microsoft.com/security-info) in a web browser to complete the registration.

1. Open a web browser and sign in to [Security info](https://mysignins.microsoft.com/security-info).
2. Sign in with multifactor authentication (MFA).
3. Tap **Add sign-in method** &gt; **Choose a method** &gt; **Passkey**.
4. Tap **Next**.
5. Select where you want to save your passkey (FIDO2).

    Note

    Options displayed vary depending on your browser and device operating system. If the device where you started the registration process supports passkeys (FIDO2), you'll be asked to save the passkey to that device. Select **Use another device** or **More options** to display additional ways for you to save the passkey.
6. (Optional) If you previously set up a passkey (FIDO2) on a mobile device and selected the option to remember that device for quicker sign-in, the device name might appear as a selectable option. In this case, do the following steps:

    1. Choose **Security key**.
    2. Follow the prompts to connect your security key and provide a PIN or biometric method.
    3. After you complete these steps, you're redirected to the **My Security info** screen, where you can change the default name for the new sign-in method.
    4. Select **Done** to finish registering the new method.

## Prompted registration

If your organization requires you to register a passkey (FIDO2), you're prompted after sign-in.

1. When you see the prompt to add a passkey (FIDO2), tap **Next**.
2. You're directed to `login.microsoftonline.com`.
3. Select where you want to save your passkey (FIDO2).

    Note

    Options displayed vary depending on your browser and device operating system. If the device where you started the registration process supports passkeys (FIDO2), you'll be asked to save the passkey (FIDO2) to that device. Select **Use another device** or **More options** to display additional ways for you to save the passkey.
4. (Optional) If you previously set up a passkey (FIDO2) on a mobile device and selected the option to remember that device for quicker sign-in, the device name might appear as a selectable option. In this case, do the following steps:

    1. Choose **Security key**.
    2. Follow the prompts to connect your security key and provide a PIN or biometric method.
    3. After you complete these steps, you're redirected to the **My Security info** screen, where you can change the default name for the new sign-in method.
    4. Select **Done** to finish registering the new method.

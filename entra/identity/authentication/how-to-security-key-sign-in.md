---
source: https://learn.microsoft.com/entra/identity/authentication/how-to-security-key-sign-in
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ERo0+E871hGrbmZTr/bmvT26pMI="
last_modified: Sat, 05 Dec 2026 09:53:01 GMT
learn_updated_at: 2026-07-06T12:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-security-key-sign-in
sha256: 25b226bf09c9cec8e50b51bd687231e3dde858daaef8da5cef7b59022f006fdb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sign in with a FIDO2 security key - Microsoft Entra ID

FIDO2 security keys are device-bound passkeys stored on a physical authenticator. The private key never leaves the security key, which provides strong protection against remote phishing attacks. Security keys come in a variety of form factors (USB, NFC, Bluetooth) and are recommended for highly regulated industries or users with elevated privileges.

For more information about the availability of passkey (FIDO2) authentication across native apps, web browsers, and operating systems, see [Support for FIDO2 authentication with Microsoft Entra ID](concept-fido2-compatibility).

## Sign in with a security key

1. Open your browser and go to the resource you're trying to access, such as [Office](https://www.office.com).
2. You can enter your username and select **Next** to sign in. If you most recently used a passkey to sign in, you're automatically prompted to sign in with a passkey.

    ![Screenshot that shows the Sign in page with a username and the Next button.](media/how-to-sign-in-passkey/sign-in-options-name.png)

    Or select **Sign-in options** &gt; **Face, fingerprint, PIN, or security key** to sign in without a username.

    ![Screenshots that show the Sign-in options button and the Face, fingerprint, PIN or security key option.](media/how-to-sign-in-passkey/sign-in-options-passkey.png)
3. Select **Security key**.

    [![Screenshot that shows the Choose a passkey dialog with Security key option.](media/how-to-security-key-sign-in/choose-passkey-security-key.png)](media/how-to-security-key-sign-in/choose-passkey-security-key.png#lightbox)
4. Your device opens a security window. Insert your FIDO2 security key if it's a USB key, or bring it near the reader if it's an NFC key.
5. To verify your identity, scan your fingerprint or enter your PIN when prompted by the operating system or browser dialog.
6. You're signed in with your work or school account.

## Known issues

### Orphaned passkey

An orphaned passkey occurs when a passkey remains on a security key but is no longer registered with Microsoft Entra ID. This typically happens if the passkey was deleted from a user's Security info or removed due to policy changes, but the local credential wasn't cleaned up.

If you're blocked from sign-in by an orphaned passkey:

1. Remove the orphaned passkey from the security key by using the security key's management tool.
2. Re-register a new passkey after cleanup.

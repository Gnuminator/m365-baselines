---
source: https://learn.microsoft.com/entra/identity/authentication/how-to-sign-in-entra-passkey-windows
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "a9MG0NbL/kSoJDx+oda5Ls+ayWI="
last_modified: Sat, 05 Dec 2026 09:53:01 GMT
learn_updated_at: 2026-08-13T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-sign-in-entra-passkey-windows
sha256: 4a698c03686085c99db7a66a9979d216b92e694e8ae64ccdfcf7afa07ec8a40e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sign in with a Microsoft Entra passkey on Windows - Microsoft Entra ID

This article covers how to sign in to Microsoft Entra ID with a Microsoft Entra passkey on Windows. A Microsoft Entra passkey on Windows is a device-bound passkey stored in the local Windows Hello container. For an overview of Microsoft Entra passkey on Windows and how it compares with Windows Hello for Business, see [Microsoft Entra passkey on Windows](how-to-authentication-entra-passkeys-on-windows).

## Sign in with a passkey on Windows

To sign in with a passkey on Windows, follow these steps:

1. Open your browser and go to the resource you're trying to access, such as [Office](https://www.office.com).
2. You can enter your username to sign in. If you most recently used a passkey to sign in, you're automatically prompted to sign in with a passkey. Otherwise, select **Other ways to sign in**, and then select **Face, fingerprint, PIN, or security key**.

    Alternatively, select **Sign-in options** to sign in without entering a username. If you chose **Sign-in options**, select **Face, fingerprint, PIN, or security key**. Otherwise, skip to the next step.
3. Your device opens a Windows Security dialog. Verify your identity by using Windows Hello (fingerprint, facial recognition, or PIN).

After verification, you're signed in to Microsoft Entra ID.

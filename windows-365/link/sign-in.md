---
source: https://learn.microsoft.com/windows-365/link/sign-in
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JFRKGyI3lQRAM7Ew69yFRe3Vw74="
last_modified: Sat, 05 Dec 2026 08:16:35 GMT
learn_updated_at: 2026-09-28T20:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/sign-in
sha256: ac74c6d43cc1f662f1b3a7314ad0d5c46319f9a5b96922feacc2aa971cb8a514
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sign in to your Windows 365 Link

When you want to use the Windows 365 Link, complete the following steps to sign in:

1. Power on the Windows 365 Link.
2. On the **Sign in** screen, provide your sign in credentials. The device automatically presents you with the sign-in process configured by your organization (FIDO2 security key, Passkey (FIDO2), Microsoft Authenticator app, and so on).
3. Authenticate your account as requested.
4. You're connected to your Cloud PC.

## Sign out

To sign out of your Windows 365 Link:

- Press control-alt-delete and select **Sign out**, or
- Select Start &gt; your account &gt; **Sign out**.

Signing out disconnects the current signed in user from their Cloud PC and brings Windows 365 Link back to the sign-in screen.

## Lock your Windows 365 Link

Lock the device using any of these methods:

- Press the **Windows key + L** on your keyboard.
- Press control-alt-delete and select **Lock**.

After the user locks the device, the user is redirected back to the **Sign in** screen.

If Windows 365 Link is locked, the current signed in user’s connection to their Cloud PC is maintained until Cloud PC’s idle time-out expires. Intune admins can configure the time-out duration, which defaults to 15 minutes. Within this time window, if the user unlocks Windows 365 Link by completing the authentication experience again, they're taken directly on their Cloud PC without the need for re-establishing the connection.

If a new user signs into the device during this time, the previous user’s Cloud PC connection is disconnected and a new connection is established from the device to the new user’s Cloud PC.

## Disconnect Windows 365 Link from your Cloud PC

You can disconnect the device from your Cloud PC using any of these methods:

- Press control-alt-delete and select **Sign out**.
- In your Cloud PC, select Start &gt; **Power** &gt; **Disconnect**.
- In your Cloud PC, select Start &gt; **Power** &gt; **Lock**.\*

\* This method locks the remote session on the Cloud PC. Single sign-on connections are also disconnected (but admins can configure policies to behave differently). Disconnecting from the Cloud PC brings the Windows 365 Link back to the sign-in screen.

## Data

Your data and account information aren't stored on the Windows 365 Link. If someone else signs into their account on the Windows 365 Link, the previous user's Cloud PC connection is automatically disconnected and the new user has no access to the previous user's data.

## Connection Center

If a user is assigned more than one Windows 365 Cloud PC, the Connection Center screen appears when a user first signs in to their Windows 365 Link device and on the Control Alt Delete screen. On the Connection Center screen, users can:

- Choose which of their Cloud PCs to connect to.
- Troubleshoot connection errors.
- Reboot and restore their Cloud PCs.

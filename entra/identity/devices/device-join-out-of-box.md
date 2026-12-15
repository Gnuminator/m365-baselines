---
source: https://learn.microsoft.com/entra/identity/devices/device-join-out-of-box
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "3aQkpzekU8EinMRflnx5x76T85c="
last_modified: Tue, 08 Dec 2026 09:57:49 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/devices/device-join-out-of-box
sha256: ace4aa6fcf8b0d0aea32f76287c99c7f9eeec78b67d09e4e33f5cb518f2fc728
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Join Windows 11 Devices to Microsoft Entra ID During OOBE - Microsoft Entra ID

This tutorial shows you how to join a new Windows 11 device to Microsoft Entra ID during the out-of-box experience (OOBE). When you join a device during OOBE, the device becomes part of your organization's directory and can be managed according to their policies.

This functionality pairs well with mobile device management platforms like [Microsoft Intune](/en-us/mem/intune/fundamentals/what-is-intune) and tools like [Windows Autopilot](/en-us/mem/autopilot/windows-autopilot) to ensure devices are configured according to your standards.

## Prerequisites

To Microsoft Entra join a Windows device, the device registration service must be configured to enable you to register devices. For more information about prerequisites, see the article [How to: Plan your Microsoft Entra join implementation](device-join-plan).

Tip

Windows Home Editions do not support Microsoft Entra join. These editions can still access many of the benefits by using [Microsoft Entra registration](concept-device-registration).

For information about how to complete Microsoft Entra registration on a Windows device, see the support article [Register your personal device on your work or school network](https://support.microsoft.com/account-billing/register-your-personal-device-on-your-work-or-school-network-8803dd61-a613-45e3-ae6c-bd1ab25bf8a8).

## Join a new Windows 11 device to Microsoft Entra ID

Your device might restart several times as part of the setup process. Your device must be connected to the Internet to complete Microsoft Entra join.

1. Turn on your new device and start the setup process. Follow the prompts to set up your device.
2. When prompted **How would you like to set up this device?**, select **Set up for work or school**. ![Screenshot of Windows 11 out-of-box experience showing the option to set up for work or school.](media/device-join-out-of-box/windows-11-first-run-experience-work-or-school.png)
3. On the **Let's set things up for your work or school** page, provide the credentials that your organization provided. These credentials might include a username and password, or a method like a [passkey](/en-us/entra/identity/authentication/how-to-authentication-synced-passkeys). Your users should be able to use the credential that they have to sign in to Microsoft Entra ID, including [passkeys](/en-us/entra/identity/authentication/how-to-authentication-synced-passkeys), as shown in the following animation.

    ![Animation of how to sign in to Windows 11 out of box by using a passkey.](media/device-join-out-of-box/passkey-sign-in.gif)
4. Continue to follow the prompts to set up your device.
5. Microsoft Entra ID checks if an enrollment in mobile device management is required and starts the process.

    1. Windows registers the device in the organization's directory and enrolls it in mobile device management, if applicable.
6. If you sign in with a managed user account, Windows takes you to the desktop through the automatic sign-in process. Federated users are directed to the Windows sign-in screen to enter your credentials. ![Screenshot of Windows 11 at the desktop after first run experience Microsoft Entra joined.](media/device-join-out-of-box/windows-11-first-run-experience-complete-automatic-sign-in-desktop.png)

For more information about the out-of-box experience, see the support article [Join your work device to your work or school network](https://support.microsoft.com/account-billing/join-your-work-device-to-your-work-or-school-network-ef4d6adb-5095-4e51-829e-5457430f3973).

## Verification

To verify whether a device is joined to your Microsoft Entra ID, review the **Access work or school** dialog on your Windows device found in **Settings** &gt; **Accounts**. The dialog should indicate that you're connected to Microsoft Entra ID, and provides information about areas managed by your IT staff.

![Screenshot of Windows 11 Settings app showing current connection.](media/device-join-out-of-box/windows-11-access-work-or-school.png)

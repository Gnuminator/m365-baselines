---
source: https://learn.microsoft.com/windows-365/link/join-microsoft-entra
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pGQNl9/3ejfpNCaAHe1NJ4NT4bU="
last_modified: Sat, 05 Dec 2026 08:16:33 GMT
learn_updated_at: 2026-10-19T17:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/join-microsoft-entra
sha256: 4e7236b6a12eeb495ea7c75dac14974e3a8b8ac78f4a8f6f2883dc21885353a4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Allow joining Windows 365 Link to Microsoft Entra

As the first step in setting up your organization's environment to support Windows 365 Link, you must allow Windows 365 Link devices to [join Microsoft Entra](/en-us/entra/identity/devices/concept-directory-join).

Before signing in, the user must have permission to join and not be blocked by any Intune device enrollment restrictions.

The first time the device is powered on, the Out of Box Experience (OOBE):

1. Prompts the user to sign in.
2. Joins the device to their tenant.

To set permissions to allow your organization's users to join their Windows 365 Link to Microsoft Entra, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://aad.portal.azure.com/) &gt; **Identity** &gt; **Devices** &gt; **Overview** &gt; **Device Settings**.
2. Under **Users may join devices to Microsoft Entra**, select either **All** or **Selected**:

    - **All**: All users can join their devices to Microsoft Entra ID.
    - **Selected**: Only users specified under **Selected** can join devices to Microsoft Entra ID. Selected groups must be a Microsoft Entra group that contains user objects.
3. Make sure that **Maximum number of devices per user** is set to a reasonable value that doesn't prevent users from joining new devices. The default maximum is 50 and applies to all users, including device enrollment managers.
4. Select **Save**.

For more about configuring device settings for Microsoft Entra ID, see [Configure your device settings](/en-us/entra/identity/devices/device-join-plan#configure-your-device-settings).

For full information about planning your join implementation, see [How to: Plan your Microsoft Entra join implementation](/en-us/entra/identity/devices/device-join-plan).

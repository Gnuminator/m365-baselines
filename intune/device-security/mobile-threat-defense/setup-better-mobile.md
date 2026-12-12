---
source: https://learn.microsoft.com/intune/device-security/mobile-threat-defense/setup-better-mobile
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "amQOHPiV81sHE7T4GF3FUwJKkdY="
last_modified: Fri, 04 Dec 2026 08:29:40 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-security/mobile-threat-defense/setup-better-mobile
sha256: 4b0c18d6de2771f41fd8914d8c8bba0b446e19b71af6a6c5afbb2e1802e1efdf
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Set up Better Mobile integration with Intune - Microsoft Intune

Complete the following steps to integrate the Better Mobile Threat Defense solution with Intune.

## Before you begin

The following steps are to be completed in the Better Mobile admin console and will enable a connection to Better Mobile's service for both Intune enrolled devices (using device compliance) and unenrolled devices (using app protection policies).

Before starting the process of integrating Better Mobile with Intune, make sure you have the following:

- Microsoft Intune Plan 1 subscription
- Microsoft Entra admin credentials to grant the following permissions:

    - Sign in and read user profile
    - Access the directory as the signed-in user
    - Read directory data
    - Send device information to Intune
- Admin credentials to access the Better Mobile admin console.

### Better Mobile app authorization

The Better Mobile app authorization process follows:

- Allow the Better Mobile service to communicate information related to device health state back to Intune.
- Better Mobile syncs with Microsoft Entra Enrollment Group membership to populate its device's database.
- Allow the Better Mobile admin console to use Microsoft Entra single sign-on (SSO).
- Allow the Better Mobile app to sign in using Microsoft Entra SSO.

## To set up Better Mobile integration

1. Go to the Better Mobile admin console and sign in with your credentials.
2. Choose **Integration** &gt; **EMM/MDM** &gt; **ADD ACCOUNT**.

    ![Image of the Better Mobile admin console](media/setup-better-mobile/better_mobile_console.png)
3. Choose **Intune**.
4. Next to **ACCOUNT NAME**, type a descriptor.
5. In the **Microsoft Sign in** window, enter your Intune credentials.
6. In the **Permissions requested** window, choose **Accept**.
7. Search for the Microsoft Entra security groups that you want Better Mobile to sync devices from, and select them in the list. Then select **Continue**.
8. Select **Done**.
9. The **Add account** page reappears. Close the page.

---
source: https://learn.microsoft.com/intune/device-security/mobile-threat-defense/setup-trustd-mobile
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "0aR5vofuc/Ia9erZuVo1s0GCGDU="
last_modified: Fri, 04 Dec 2026 21:45:37 GMT
learn_updated_at: 2026-10-07T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-security/mobile-threat-defense/setup-trustd-mobile
sha256: 2b97f5e9c4eb850198d5747ddbd4b2e8a965852e1fe650ba4e7a0c13bf4f533c
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Set up Trustd Mobile Threat Defense integration with Intune - Microsoft Intune

Complete the following steps to integrate the Trustd Mobile solution with Intune. The instructions in this article are performed in the [Trustd Mobile console](https://control.traced.app/devices/zero-trust/intune).

## Before you begin

Before starting the process of integrating Trustd Mobile with Intune, make sure you have the following configurations:

- Microsoft Intune Plan 1 subscription
- Microsoft Entra admin credentials to grant the following permissions:
    - Sign in and read user profile
    - Access the directory as the signed-in user
    - Read directory data
    - Send device information to Intune
- Admin credentials to access the Trustd Mobile console

## Trustd Mobile app authorization

The Trustd Mobile app authorization process consists of the following steps:

1. Go to the [Trustd Mobile console](https://control.traced.app/devices/zero-trust/intune) and sign in with your credentials.
2. Choose **Settings** from the top bar.
3. Choose **Integrations** from the left bar.
4. Under **Microsoft Intune**, select **Authorise now**.
5. Authenticate to Microsoft and add the Trustd Mobile Intune Connector app.

Important

To perform the Trustd Mobile integration setup, you must sign in with a Microsoft Entra user who has the Global Administrator role. This one-time setup operation uses the Global Administrator rights to grant permission in your organization for the Trustd Mobile apps to communicate with Intune.

## Set up Trustd Mobile integration

For step-by-step setup guidance, see [Microsoft Intune – Zero Trust Conditional Access](https://traced.app/getting-started-guide-unmanaged-customer/#step12) in the Trustd Mobile documentation.

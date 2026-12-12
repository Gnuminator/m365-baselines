---
source: https://learn.microsoft.com/intune/device-security/mobile-threat-defense/setup-crowdstrike-falcon
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "QX9+BDBNR/2ejVqhVH6nzWSjnUE="
last_modified: Fri, 04 Dec 2026 08:29:40 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-security/mobile-threat-defense/setup-crowdstrike-falcon
sha256: 3f7b86a04a2b2110489a589e8a32f83575e6790f7b501c0db1b1ed5845863867
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Set up CrowdStrike Falcon for Mobile integration with Intune - Microsoft Intune

Complete the following steps to integrate the CrowdStrike Falcon for Mobile solution with Intune.

Note

This Mobile Threat Defense vendor isn't supported for unenrolled devices.

## Before you begin

The instructions in this article are done in the [CrowdStrike Falcon for Mobile console](https://falcon.crowdstrike.com).

Before starting the process of integrating CrowdStrike Falcon with Intune, make sure you have the following configurations:

- Microsoft Intune Plan 1 subscription
- Microsoft Entra admin credentials to grant the following permissions:

    - Sign in and read user profile
    - Access the directory as the signed-in user
    - Read directory data
    - Send device information to Intune
- Admin credentials to access the CrowdStrike Falcon for Mobile console.

### CrowdStrike Falcon app authorization

The CrowdStrike Falcon app authorization process consists of the following steps:

- Allow the CrowdStrike Falcon for Mobile service to communicate information related to device health state back to Intune.
- CrowdStrike Falcon syncs with Microsoft Entra Enrollment Group membership to populate its device's database.
- Allow the CrowdStrike Falcon for Mobile console to use Microsoft Entra single sign-on (SSO).
- Allow the CrowdStrike Falcon app to sign in using Microsoft Entra SSO.

## Set up CrowdStrike Falcon for Mobile integration

CrowdStrike documents the integration steps at [Integrating Falcon for Mobile with Microsoft Intune for remediation actions](https://falcon.crowdstrike.com/documentation/page/odf8977b/integrating-falcon-for-mobile-with-microsoft-intune-for-remediation-actions). You must sign in with your CrowdStrike credentials before you can access this content.

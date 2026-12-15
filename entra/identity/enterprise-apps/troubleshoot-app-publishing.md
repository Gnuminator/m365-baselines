---
source: https://learn.microsoft.com/entra/identity/enterprise-apps/troubleshoot-app-publishing
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "Y4HbUw4tZ6/c5qFEGNhnS0L2LEA="
last_modified: Mon, 07 Dec 2026 09:55:01 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/troubleshoot-app-publishing
sha256: c9eb0c6b6c83000357fb0bdbdded56143fb53d3d9e96cf356d043d21c5aaffe0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Your sign-in was blocked - Microsoft Entra ID

This article provides information for resolving a blocked sign-in to the Microsoft Application Network portal.

## Symptoms

The user sees this message when trying to sign in to the Microsoft Application Network portal.

![Screenshot that shows a blocked sign-in to the portal.](media/howto-app-gallery-listing/blocked.png)

## Cause

The guest user is federated to a home tenant that is also a Microsoft Entra tenant. The guest user is at high risk. High risk users aren't allowed to access resources. All high risk users (employees, guests, or vendors) must remediate their risk to access resources. For guest users, this user risk comes from the home tenant and the policy comes from the resource tenant.

## Solutions

- MFA registered guest users remediate their own user risk. The guest user [resets or changes a secured password](https://aka.ms/sspr) at their home tenant (this needs MFA and self service password reset (SSPR) at the home tenant). The secured password change or reset must be initiated on Microsoft Entra ID and not on-premises.
- Guest users have their administrators remediate their risk. In this case, the administrator resets a password (temporary password generation). The guest user's administrator can go to https://aka.ms/RiskyUsers and select **Reset password**.
- Guest users have their administrators dismiss their risk. The admin can go to https://aka.ms/RiskyUsers and select **Dismiss user risk**. However, the administrator must do the due diligence to make sure the risk assessment was a false positive before dismissing the user risk. Otherwise, resources are put at risk by suppressing a risk assessment without investigation.

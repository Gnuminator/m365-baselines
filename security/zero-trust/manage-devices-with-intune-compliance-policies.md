---
source: https://learn.microsoft.com/security/zero-trust/manage-devices-with-intune-compliance-policies
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "LNueP6c041PHvUHeBh4o9XkDhiU="
last_modified: Fri, 04 Dec 2026 08:56:20 GMT
learn_updated_at: 2026-04-08T22:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/manage-devices-with-intune-compliance-policies
sha256: 0fbaa990a9edf9f6762578ad5dd991a5ca53bd6cdc5fcc496b47bee905d20ac8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 3. Set up compliance policies for devices with Intune

Enrolling devices to Microsoft Intune gives you the ability to achieve even greater security and control of data in your environment. [Step 2. Enroll devices in Intune](manage-devices-with-intune-enroll) details how to accomplish this using Intune. This article covers the next step, which is to configure device compliance policies.

[![The second step of Mobile Device Management to create compliance policies.](media/devices/intune-mdm-step-2.png)](media/devices/intune-mdm-step-2.png#lightbox)

You want to be sure devices that access your apps and data meet minimum requirements. For example, that they’re password or PIN-protected and the operating system is up to date. Compliance policies are the way to define the requirements that devices must meet. Intune uses these compliance policies to mark a device as compliant or non-compliant. This binary status is passed to Microsoft Entra which can use this status in Conditional Access rules to allow or prevent a device from accessing resources.

## Configuring device compliance policies

This guidance is tightly coordinated with the recommended [Zero Trust identity and device access policies](zero-trust-identity-device-access-policies-overview).

This illustration highlights where the work of defining compliance policies fits into the overall Zero Trust recommended policy set.

[![Highlighted Zero Trust identity and device access policies for Intune device compliance.](media/devices/identity-device-define-compliance.svg)](media/devices/identity-device-define-compliance.svg#lightbox)

In this illustration, defining device compliance policies is a dependency for achieving the recommended level of protection within the Zero Trust framework.

To configure device compliance policies, use the recommended guidance and settings prescribed in [Zero Trust identity and device access policies](zero-trust-identity-device-access-policies-overview). The following table links directly to the instructions for configuring these policies in Intune, including the recommended settings for each platform.

| Policies | More information | Licensing |
| --- | --- | --- |
| [Define device compliance policies](zero-trust-identity-device-access-policies-common#create-device-compliance-policies) | One policy for each platform | Microsoft 365 E3 or E5 |

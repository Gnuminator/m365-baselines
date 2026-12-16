---
source: https://learn.microsoft.com/security/zero-trust/manage-devices-with-intune-require-compliance
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "re1f79bp1dKIqk1dvF1/PJcVTN0="
last_modified: Fri, 04 Dec 2026 08:56:21 GMT
learn_updated_at: 2026-05-31T12:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/manage-devices-with-intune-require-compliance
sha256: 34361f610cda4da3dafd158bbb34aa0700fc899af537306c713476f9725baee5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 4. Require healthy and compliant devices with Intune

Conditional Access provides another verification of device status before allowing access to a service. Conditional Access doesn’t work unless you specify conditions. In [Step 3. Set up compliance policies](manage-devices-with-intune-compliance-policies), you defined compliance policies that specify the minimum requirements a device must meet to access your environment. As described in this article, you’ll create the corresponding Conditional Access policy in Microsoft Entra ID to require compliant devices. This helps keep your corporate data secure while giving users the ability to work from any device and from any location.

After setting up device compliance policies and assigning these to user groups, Intune lets Microsoft Entra ID know if a device is compliant or not. To use this status as a condition for access, you must work with your Microsoft Entra administrator to create a Conditional Access rule to require compliant PCs and mobile devices.

[![The third step of Mobile Device Management to restrict access to managed and compliant devices.](media/devices/intune-mdm-step-3.png)](media/devices/intune-mdm-step-3.png#lightbox)

The recommended Zero Trust identity and device access rule set includes this rule. See [Require compliant PCs and mobile devices](zero-trust-identity-device-access-policies-common#require-compliant-pcs-and-mobile-devices), as seen in the following illustration.

[![Highlighted Zero Trust identity and device access policies to require compliant PCs and mobile devices.](media/devices/identity-device-require-compliance.svg)](media/devices/identity-device-require-compliance.svg#lightbox)

Be sure to:

- Coordinate the user groups you assigned to your compliance policies with the user groups assigned to the Conditional Access policy.
- Test out your Conditional Access policies using the What If and Audit Mode capabilities before fully assigning the Conditional Access policy. These capabilities help you understand the results of the policy.
- Set a grace period in line with the confidentiality of the data or app being accessed.
- Make sure your compliance policies don't interfere with any regulatory or other compliance requirements.
- Understand the device check-in intervals for compliance policies.
- Avoid conflicts between compliance policies and configuration profiles.

For information about these policies, including troubleshooting device profiles in Intune and understanding conflicts between policies, see [Common questions and answers with device policies and profiles in Microsoft Intune](/en-us/mem/intune-service/configuration/device-profile-troubleshoot).

To learn more about implementing common identify and device access policies, see [Common security policies for Microsoft 365 organizations](zero-trust-identity-device-access-policies-common).

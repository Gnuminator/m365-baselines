---
source: https://learn.microsoft.com/defender-cloud-apps/app-onboarding
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "aJXCQPvKdIBjBFK9Z1qHFhNTF9A="
last_modified: Mon, 14 Dec 2026 13:37:53 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/app-onboarding
sha256: a9aba93d28dac1accef1e2438303d7283b6a3af871399d36b6d01868edff6620
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Automatically onboard Microsoft Entra ID apps - Microsoft Defender for Cloud Apps

All SaaS applications that exist in the Microsoft Entra ID catalog will be available automatically in the policy app filter. The following image shows the high-level process for configuring and implementing Conditional Access app control:

![Diagram of the process for configuring and implementing conditional access app control.](media/caac-app-onboarding/process.png)

## Prerequisites

- Your organization must have the following licenses to use Conditional Access App Control:
    - Microsoft Defender for Cloud Apps
- Apps must be configured with single sign-on in Microsoft Entra ID

Fully performing and testing the procedures in this article requires that you have a session or access policy configured. For more information, see:

- [Create Microsoft Defender for Cloud Apps access policies](access-policy-aad)
- [Create Microsoft Defender for Cloud Apps session policies](session-policy-aad)

## Supported Apps

All SaaS apps listed in the Microsoft Entra ID catalog will be available for filtering within the Microsoft Defender for Cloud Apps session and access policies. Each app chosen in the filter will automatically be onboarded into the system and will be controlled.

![Screenshot of the filter showing automatically onboarded apps.](media/caac-app-onboarding/filter.png)

If an application isn't listed, you have the option to manually onboard it as outlined in the provided instructions.

**Note:** Dependency on Microsoft Entra ID Conditional Access policy:

All apps listed in the Microsoft Entra ID catalog will be available for filtering within Microsoft Defender for Cloud Apps session and access policies. However, only those applications that are included in Microsoft Entra ID's conditional policy with Microsoft Defender for Cloud Apps permissions will be actively managed within access or session policies.

When creating a policy, if the relevant Microsoft Entra ID's conditional policy is missing, an alert will appear, both during the policy creation process and upon saving the policy.

**Note:** To ensure that this policy runs as expected, we recommend checking the Microsoft Entra Conditional Access policies created in Microsoft Entra ID. You can see the full Microsoft Entra Conditional Access policies list in a banner on the create policy page.

![Screenshot of the recommendation shown in the portal.](media/caac-app-onboarding/recommendation.png)

## Conditional Access App Control Configuration Page

Admins will be able to control app configurations such as:

- **Status:** App status - Disable or Enable
- **Policies:** Does at least one inline policy connect
- **IDP:** Onboarded app via IDP via Microsoft Entra or Non-MS IDP
- **Edit app:** Edit app configuration such as adding domains or disabling the app.

All apps that automatically onboarded will be set to "enabled" by default. Following the initial sign-in by a user, administrators will have the ability to view the application under **Settings** &gt; **Connected apps** &gt; **Conditional Access App Control apps**.

## Common App Misconfigurations

- [Second sign-in (also known as 'second sign-in')](troubleshooting-proxy#second-sign-in-also-known-as-second-login)
- [Missing domains](troubleshooting-proxy#add-domains-for-your-app)

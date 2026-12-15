---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-configure-conditional-access-policy-for-explicit-forward-proxy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "VwR8nnxvIpDKV79dwaVtvXjDogI="
last_modified: Sat, 05 Dec 2026 09:50:39 GMT
learn_updated_at: 2026-07-17T22:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-configure-conditional-access-policy-for-explicit-forward-proxy
sha256: 91a53df5e346243bddb009ff3e8e4b99b442bdcefc68a3af748918ca7af8fcfa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure a Conditional Access Policy for Explicit Forward Proxy - Global Secure Access

Explicit Forward Proxy for Microsoft Entra Internet Access relies on IP affinity, among other mechanisms, for session management. Although a Conditional Access policy isn't required, we recommend that you configure one that restricts the use of Explicit Forward Proxy to networks that your organization trusts. Additionally, you use Conditional Access policies to assign the Microsoft Entra Internet Access security profiles to users.

## Prerequisites

- Administrators who configure and manage the Conditional Access policy for Explicit Forward Proxy must have at least the Conditional Access Administrator role.
- Enable Explicit Forward Proxy in the **Global Secure Access** &gt; **Session management** section of the Microsoft Entra admin center. Enabling Explicit Forward Proxy creates the workload identity in your tenant. This workload identity is the target for the Conditional Access policy.
- Configure a security profile in **Global Secure Access** &gt; **Secure** &gt; **Security Profiles**.
- Define a named location that represents known company networks in Microsoft Entra Conditional Access.

Note

As you configure groups in the following sections, keep in mind that Explicit Forward Proxy (preview) is not currently included in the **All internet resources with Global Secure Access** group.

## Scope Explicit Forward Proxy to known networks

1. Go to the Microsoft Entra admin center. Under **Entra ID**, select **Conditional Access**. Then, select **+Create new policy**.
2. Give the policy a name that aligns with your organization's policy naming standards. For example, use **GSA – Explicit Forward Proxy Known Locations Policy**.
3. Under **Assignments**, select **Users and Groups**. Typically, you would scope this policy to **All Users** and make exceptions (for example, your break-glass accounts) as necessary on the **Exclude** tab.
4. Under **Target Resources**, choose **Select resources** &gt; **Select specific resources**. Search for the **GSA-ExplicitForwardProxy** workload identity and select it.
5. On the **Network** tab of the new policy, select **Configure** and leave the defaults under **Include** – **Any network or location**. Under **Exclude**, select a named location that represents known networks from which you allow the use of Explicit Forward Proxy.
6. On the **Grant** tab, select **Block**.
7. Set the **Enable policy control** toggle to **On**, and then select the **Create** button.

## Assign security profiles to Explicit Forward Proxy

You assign security profiles by using Microsoft Entra Conditional Access policies. You can assign policies to Explicit Forward Proxy by explicitly targeting the **GSA-ExplicitForwardProxy** workload identity.

1. Go to the Microsoft Entra admin center. Under **Entra ID**, select **Conditional Access**. Then, select **+Create new policy**.
2. Give the policy a name that aligns with your organization's policy naming standards. For example, use **GSA – Explicit Forward Proxy Security Profile**.
3. Under **Assignments**, select **Users and Groups**. You can scope the policy to apply to all users, or you can create multiple policies to assign different security profiles to different groups of users. Configure exceptions (for example, your break-glass accounts) as necessary on the **Exclude** tab.
4. Under **Target Resources**, choose **Select resources** &gt; **Select specific resources**. Search for the **GSA-ExplicitForwardProxy** workload identity and select it.
5. On the **Session** tab of the new policy, select **Use Global Secure Access security profile**. You don't have to configure the **Grant** section.
6. Set the **Enable policy control** toggle to **On**, and then select the **Create** button.

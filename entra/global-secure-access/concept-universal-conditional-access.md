---
source: https://learn.microsoft.com/entra/global-secure-access/concept-universal-conditional-access
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "i97c4I44DxZ8Suux2idC1s4oggY="
last_modified: Sat, 05 Dec 2026 09:50:36 GMT
learn_updated_at: 2026-03-25T05:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/concept-universal-conditional-access
sha256: 1b762b57ccedc1126f0f01c0f84c378a69979f3284c7280777e5495cfcdb24e0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Learn about Universal Conditional Access Through Global Secure Access - Global Secure Access

## Overview

In addition to sending traffic to Global Secure Access, administrators can use Conditional Access policies to secure traffic profiles. They can mix and match controls as needed like requiring multifactor authentication, requiring a compliant device, or defining an acceptable sign-in risk. Applying these controls to network traffic not just cloud applications allows for universal Conditional Access.

Conditional Access on traffic profiles provides administrators with enormous control over their security posture. Administrators can enforce [Zero Trust principles](/en-us/security/zero-trust/) using policy to manage access to the network. Using traffic profiles allows consistent application of policy. For example, applications that don't support modern authentication can now be protected behind a traffic profile.

This functionality allows administrators to consistently enforce Conditional Access policy based on [traffic profiles](concept-traffic-forwarding), not just applications or actions. Administrators can target specific traffic profiles - the Microsoft traffic profile, private resources, and internet access with these policies. Users can access these configured endpoints or traffic profiles only when they satisfy the configured Conditional Access policies.

## Prerequisites

- Administrators who interact with **Global Secure Access** features must have one or more of the following role assignments depending on the tasks they're performing.
    - The [Global Secure Access Administrator role](/en-us/azure/active-directory/roles/permissions-reference) role to manage the Global Secure Access features.
    - The [Conditional Access Administrator](/en-us/azure/active-directory/roles/permissions-reference#conditional-access-administrator) to create and interact with Conditional Access policies.
- The product requires licensing. For details, see the licensing section of [What is Global Secure Access](overview-what-is-global-secure-access). If needed, you can [purchase licenses or get trial licenses](https://aka.ms/azureadlicense).

### Known tunnel authorization limitations

Both the Microsoft and Internet access forwarding profiles use Microsoft Entra ID Conditional Access policies to authorize access to their tunnels in the Global Secure Access Client. This means that you can Grant or Block access to the Microsoft traffic and Internet access forwarding profiles in Conditional Access. In some cases when authorization to a tunnel isn't granted, the recovery path to regain access to resources requires accessing destinations on either the Microsoft traffic or Internet access forwarding profile, locking a user out from accessing anything on their machine.

One example is if you block access to the Internet access target resource on noncompliant devices, you leave Microsoft Entra Internet Access users unable to bring their devices back to compliance. The way to mitigate this issue is bypassing [Network endpoints for Microsoft Intune](/en-us/mem/intune/fundamentals/intune-endpoints) and any other destinations accessed in [Custom compliance discovery scripts for Microsoft Intune](/en-us/mem/intune/protect/compliance-custom-script). You can perform this operation as part of custom bypass in the [Internet access forwarding profile](concept-traffic-forwarding).

### Other known limitations

For detailed information about known issues and limitations, see [Known limitations for Global Secure Access](reference-current-known-limitations).

## Conditional Access policies

With Conditional Access, you can enable access controls and security policies for the network traffic acquired by Microsoft Entra Internet Access and Microsoft Entra Private Access.

- Create a policy that targets all [Microsoft traffic](how-to-target-resource-microsoft-profile).
- Apply Conditional Access policies to your [Private Access apps](how-to-target-resource-private-access-apps), such as Quick Access.
- Enable [Global Secure Access source IP restoration](how-to-source-ip-restoration) so the source IP address is visible in the appropriate logs and reports.

## Internet Access flow diagram

The following example demonstrates how Microsoft Entra Internet Access works when you apply Universal Conditional Access policies to network traffic.

Note

Microsoft's Security Service Edge solution comprises three tunnels: Microsoft traffic, Internet Access, and Private Access. Universal Conditional Access applies to the Internet Access and Microsoft traffic tunnels. There isn't support to target the Private Access tunnel. You must individually target Private Access Enterprise Applications.

The following flow diagram illustrates Universal Conditional Access targeting internet resources and Microsoft apps with Global Secure Access.

[![Diagram shows flow for Universal Conditional Access when targeting internet resources with Global Secure Access and Microsoft apps with Global Secure Access.](media/concept-universal-conditional-access/internet-access-universal-conditional-access-inline.png)](media/concept-universal-conditional-access/internet-access-universal-conditional-access-expanded.png#lightbox)

| Step | Description |
| --- | --- |
| 1 | The Global Secure Access client attempts to connect to Microsoft's Security Service Edge solution. |
| 2 | The client redirects to Microsoft Entra ID for authentication and authorization. |
| 3 | The user and the device authenticate. Authentication happens seamlessly when the user has a valid Primary Refresh Token. |
| 4 | After the user and device authenticate, Universal Conditional Access policy enforcement occurs. Universal Conditional Access policies target the established Microsoft and internet tunnels between the Global Secure Access client and Microsoft Security Service Edge. |
| 5 | Microsoft Entra ID issues the access token for the Global Secure Access client. |
| 6 | The Global Secure Access client presents the access token to Microsoft Security Service Edge. The token validates. |
| 7 | Tunnels establish between the Global Secure Access client and Microsoft Security Service Edge. |
| 8 | Traffic starts being acquired and tunneled to the destination via the Microsoft and Internet Access tunnels. |

Note

Target Microsoft apps with Global Secure Access to protect the connection between the Microsoft Security Service Edge and the Global Secure Access client. To ensure that users can't bypass the Microsoft Security Service Edge service, create a Conditional Access policy that requires compliant network for your Microsoft 365 Enterprise applications.

## User experience

When users sign in to a machine with the Global Secure Access Client installed, configured, and running for the first time they're prompted to sign in. When users attempt to access a resource protected by a policy. Like the previous example, the policy is enforced and they're prompted to sign in if they haven't already. Looking at the system tray icon for the Global Secure Access Client you see a red circle indicating it's signed out or not running.

![Screenshot showing the pick an account window for the Global Secure Access Client.](media/how-to-target-resource-microsoft-profile/windows-client-pick-an-account.png)

When a user signs in the Global Secure Access Client has a green circle that you're signed in, and the client is running.

![Screenshot showing the Global Secure Access Client is signed in and running.](media/how-to-target-resource-microsoft-profile/global-secure-access-client-signed-in.png)

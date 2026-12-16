---
source: https://learn.microsoft.com/security/zero-trust/zero-trust-identity-device-access-policies-guest-access
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "RuaexixIv/GtQnSViXdNZHcaSaE="
last_modified: Fri, 04 Dec 2026 08:56:35 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-identity-device-access-policies-guest-access
sha256: dc6c3070a0787b07145a0f2f837eef73a628f9a5261b3094b36002c6900a9bff
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Identity and device access policies for allowing guest and external user B2B access - Microsoft 365 for enterprise

This article discusses adjusting the recommended Zero Trust identity and device access policies to allow access for guests and external users that have a Microsoft Entra Business-to-Business (B2B) account. This guidance builds on the [common identity and device access policies](zero-trust-identity-device-access-policies-common).

These recommendations are designed to apply to the **starting point** tier of protection. But you can also adjust the recommendations based on your specific needs for **enterprise** and **specialized security** protection.

Providing a path for B2B accounts to authenticate with your Microsoft Entra organization doesn't give these accounts access to your entire environment. B2B users and their accounts have access to services and resources (for example, files) designated by Conditional Access policy.

## Updating the common policies to allow and protect guests and external user access

The following table lists the policies you need to create and update. The common policies link to the associated configuration instructions in [Common identity and device access policies](zero-trust-identity-device-access-policies-common).

| Protection level | Policies | More information |
| --- | --- | --- |
| **Starting point** | [Require MFA always for guests and external users](zero-trust-identity-device-access-policies-common#require-mfa-based-on-sign-in-risk) | Create this new policy and configure the following settings: <br>- **Assignments** &gt; **Users** &gt; **Include** &gt; **Select users and groups**: Select **Guest or external users**, and then select all of the available user types:<br>    - **B2B collaboration guest users**<br>    - **B2B collaboration member users**<br>    - **B2B direct connect users**<br>    - **Local guest users**<br>    - **Service provider users**<br>    - **Other external users**<br>- **Assignments** &gt; **Conditions** &gt; **Sign-in risk**: Select all of the available risk values:<br>    - **No risk**<br>    - **Low**<br>    - **Medium**<br>    - **High** |
|  | [Require MFA when sign-in risk is *medium* or *high*](zero-trust-identity-device-access-policies-common#require-mfa-based-on-sign-in-risk) | Modify this policy to exclude guests and external users. |

To exclude guests and external users from Conditional Access policies, go to **Assignments** &gt; **Users** &gt; **Exclude** &gt; **Select users and groups**: Select **Guest or external users**, and then select all of the available user types:

- **B2B collaboration guest users**
- **B2B collaboration member users**
- **B2B direct connect users**
- **Local guest users**
- **Service provider users**
- **Other external users**

[![Screenshot of the controls for excluding guests and external users.](media/microsoft-365-policies-configurations/identity-access-exclude-guests-ui.png)](media/microsoft-365-policies-configurations/identity-access-exclude-guests-ui.png#lightbox)

## More information

### Guests and external user access with Microsoft Teams

Microsoft Teams defines the following users:

- **Guest access** uses a Microsoft Entra B2B account that can be added as a member of a team and have access to the communications and resources of the team.
- **External access** is for an external user that doesn't have a B2B account. External user access includes invitations, calls, chats, and meetings, but doesn't include team membership and access to the resources of the team.

For more information, see [Compare external access and guest access in Teams](/en-us/microsoftteams/communicate-with-users-from-other-organizations#compare-external-access-and-guest-access).

For more information on securing identity and device access policies for Teams, see [Zero Trust considerations for Microsoft Teams](zero-trust-identity-device-access-policies-workloads#microsoft-teams-recommendations-for-zero-trust).

### Require MFA always for guest and external users

This policy requires guests to register for MFA in your organization, regardless of whether they're registered for MFA in their home organization. Guests and external users in your organization are required to use MFA for every request to access resources.

### Excluding guests and external users from risk-based MFA

While organizations can enforce risk-based policies for B2B users using Microsoft Entra ID Protection, there are limitations in a resource directory because their identity exists in their home directory. Due to these limitations, we recommend that you exclude guests from risk-based MFA policies and require these users to always use MFA.

For more information, see [Limitations of ID Protection for B2B collaboration users](/en-us/entra/id-protection/concept-identity-protection-b2b#limitations-of-id-protection-for-b2b-collaboration-users).

### Excluding guests and external users from device management

Only one organization can manage a device. If you don't exclude guests and external users from policies that require device compliance, these policies block these users.

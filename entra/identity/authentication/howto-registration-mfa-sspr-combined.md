---
source: https://learn.microsoft.com/entra/identity/authentication/howto-registration-mfa-sspr-combined
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "HtP0L78GycDPrWC+8JJ+rhIOh6M="
last_modified: Sat, 05 Dec 2026 09:53:06 GMT
learn_updated_at: 2026-06-15T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/authentication/howto-registration-mfa-sspr-combined
sha256: 55fb69a01e7f7a693d2eabf0ba8ab399adc89ec00ea5609e97eb475adb5c9428
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Combined Security Information Registration - Microsoft Entra ID

Before combined registration was introduced, users registered authentication methods for Microsoft Entra multifactor authentication (MFA) and self-service password reset (SSPR) separately. Users were confused that similar methods were used for Microsoft Entra MFA and SSPR, but they had to register for both features. Now, with combined registration, users can register once and get the benefits of both Microsoft Entra MFA and SSPR.

To help you understand the functionality and effects of the new experience, see [Combined security information registration concepts](concept-registration-mfa-sspr-combined).

![Screenshot that shows the combined security information registration enhanced experience.](media/howto-registration-mfa-sspr-combined/combined-security-info-more-required.png)

## Conditional Access policies for combined registration

To secure when and how users register for Microsoft Entra MFA and SSPR, you can use user actions in a Microsoft Entra Conditional Access policy. Organizations can enable this functionality so that users can register for Microsoft Entra MFA and SSPR from a central location. For example, users can use a trusted network location that they access during human resources onboarding.

Note

This policy applies only when a user accesses a combined registration page. This policy doesn't enforce MFA enrollment when a user accesses other applications.

To create an MFA registration policy, see [Microsoft Entra ID Protection: Configure MFA policy](../../id-protection/howto-identity-protection-configure-mfa-policy).

For more information about how to create trusted locations in Conditional Access, see [What is the location condition in Microsoft Entra Conditional Access?](../conditional-access/concept-assignment-network#trusted-locations).

### Create a policy to require registration from a trusted location

In the following procedure, you create a policy that applies to all selected users who attempt to register by using the combined registration experience. Users connected on a nontrusted network must either perform MFA or sign in by using a temporary access pass to register for MFA or reset their password by using SSPR.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Conditional Access Administrator](../role-based-access-control/permissions-reference#conditional-access-administrator).
2. Browse to **Entra ID** &gt; **Conditional Access**.
3. Select **+ New policy**.
4. Enter a name for this policy, such as **Combined Security Info Registration on Trusted Networks**.
5. Under **Assignments**, select **Users**. Choose the users and groups that must use this policy.

    Warning

    Users must be enabled for combined registration.
6. Under **Cloud apps or actions**, select **User actions**. Select the **Register security information** checkbox, and then select **Done**.

    ![Screenshot that shows creating a Conditional Access policy to control security information registration.](media/howto-registration-mfa-sspr-combined/require-registration-from-trusted-location.png)
7. Under **Conditions** &gt; **Locations**, configure the following options:

    1. Configure **Yes**.
    2. Include **Any location**.
    3. Exclude **All trusted locations**.
8. Under **Access controls** &gt; **Grant**, select **Require multifactor authentication**, and then choose **Select**.
9. Set **Enable policy** to **On**.
10. To finalize the policy, select **Create**.

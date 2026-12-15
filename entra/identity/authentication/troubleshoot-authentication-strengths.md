---
source: https://learn.microsoft.com/entra/identity/authentication/troubleshoot-authentication-strengths
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "+Ofnnp5p5wRuPdViOzvws8EAt50="
last_modified: Sat, 05 Dec 2026 09:53:08 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/authentication/troubleshoot-authentication-strengths
sha256: 8398136c0e4573e6d7170bab848ec6fa724368b536c6dbf5bd73793813869547
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot Conditional Access Authentication Strengths - Microsoft Entra ID

This article describes how to resolve problems that might happen when you use Microsoft Entra Conditional Access authentication strengths.

## A user is asked to sign in with another method, but an expected method doesn't appear

For sign-in, the authentication method needs to be:

- Registered for the user.
- Enabled by the policy for authentication methods.

For more information, see [How Conditional Access authentication strengths work](concept-authentication-strength-how-it-works).

To verify that you can use a method:

1. Check which authentication strength is required. Select **Security** &gt; **Authentication methods** &gt; **Authentication strengths**.
2. Check the policy for authentication methods to see if the user is enabled for any method that the authentication strength requires. Select **Security** &gt; **Authentication methods** &gt; **Policies**.
3. As needed, check if the tenant is enabled for any method that the authentication strength requires. Select **Security** &gt; **Multifactor Authentication** &gt; **Additional cloud-based multifactor authentication settings**.
4. Check which authentication methods are registered for the user in the policy for authentication methods. Select **Users and groups** &gt; *username* &gt; **Authentication methods**.

If the user is registered for an enabled method that meets the authentication strength, the user might need to use another method that isn't available after primary authentication, such as Windows Hello for Business. For more information, see [Authentication methods in Microsoft Entra ID](overview-authentication). The user needs to restart the session, select **Sign-in options**, and then select a method that the authentication strength requires.

![Screenshot of the dialog for choosing another sign-in method.](media/troubleshoot-authentication-strengths/choose-another-method.png)

## A user can't access a resource

If an authentication strength requires a method that a user can't use, the user is blocked from signing in. To check which method an authentication strength requires, and which method the user is registered and enabled to use, follow the steps in the previous section.

## You need to check which authentication strength was enforced during sign-in

Use the **Sign-ins** log to find more information about the sign-in:

- On the **Authentication Details** tab, the **Requirement** column shows the name of the authentication strength policy.

    ![Screenshot that shows authentication strengths in a sign-in log.](media/troubleshoot-authentication-strengths/sign-in-logs-authentication-details.png)
- On the **Conditional Access** tab, you can see which Conditional Access policy was applied. Select the name of the policy, and look for **Grant Controls** to see the authentication strength that was enforced.

    ![Screenshot that shows an authentication strength under Conditional Access policy details in a sign-in log.](media/troubleshoot-authentication-strengths/sign-in-logs-control.png)

## A user can't register a new method during sign-in

Some methods can't be registered during sign-in, or they need more setup beyond the combined registration. For more information, see [Register passwordless authentication methods](concept-authentication-strength-how-it-works#registration-of-passwordless-authentication-methods).

![Screenshot of a sign-in error when a user can't register a method.](media/troubleshoot-authentication-strengths/register.png)

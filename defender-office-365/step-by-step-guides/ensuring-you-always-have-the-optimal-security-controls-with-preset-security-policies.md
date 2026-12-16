---
source: https://learn.microsoft.com/defender-office-365/step-by-step-guides/ensuring-you-always-have-the-optimal-security-controls-with-preset-security-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Wud6EfiB4Hi8KGMDM8xgXe8kRj0="
last_modified: Sat, 05 Dec 2026 09:23:10 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-office-365/step-by-step-guides/ensuring-you-always-have-the-optimal-security-controls-with-preset-security-policies
sha256: 0b264b9a0d2508e1625081fa4c87ca4585e50a093341a06ae5163a4efb8b3a4b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up the Standard or Strict preset security policies for Microsoft Defender for Office 365 - Microsoft Defender for Office 365

When a best practice for a security control changes due to the evolving threat landscape, or as new controls are added, security control settings are automatically updated for accounts assigned to the Standard or Strict preset security policy.

Standard and Strict preset security policies apply predefined security control settings that reflect recommended best practices and are maintained by the service.

To assign accounts to a Standard or Strict preset security policy and let Defender for Office 365 manage ongoing security control updates, follow this procedure.

## Prerequisites

- Microsoft Defender for Office 365 Plan 1 or higher (Included in E5)
- Sufficient permissions (Security Administrator role)
- 5 minutes to complete this procedure.

## Choose between Standard and Strict policies

Our Strict preset security policy has more aggressive limits and settings for security controls that result in more aggressive detections and involve the admin in making decisions on which blocked emails are released to end users.

- Collect the list of your users that require more aggressive detections even if it means more good mail gets flagged as suspicious. These are typically your executive staff, executive support staff, and historically highly targeted users.
- Ensure that the selected users have admin coverage to review and release emails if the end user thinks that the mail might be good and requests that the message be released to them.
- If the user requires more aggressive detections and has admin coverage to review and release blocked messages, place the user in the Strict preset security policy. Otherwise, place the user in the Standard preset security policy.

Tip

For information on what Standard and Strict security policies are, see [Recommended settings for EOP and Microsoft Defender for Office 365 security](../recommended-settings-for-eop-and-office365).

## Enable Security Presets in Microsoft Defender for Office 365

Once you've chosen between the Standard and Strict security preset policies for your users, complete the following steps to assign users to each preset.

1. Identify the users, groups, or domains you would like to include in Standard and Strict security presets.
2. Sign in to the Microsoft Security portal at https://security.microsoft.com.
3. On the left nav, under **Email & collaboration**, select **Policies & rules**.
4. Select **Threat policies**.
5. Select **Preset Security Policies** underneath the **Templated policies** heading
6. Select **Manage** underneath the Standard protection preset.
7. Select **All Recipients** to apply [the built-in security features](../eop-about) to all recipients in the organization, or select **Specific recipients** to manually add users, groups, or domains you want to apply the preset security policy to. Click the **Next** button.
8. Select **All Recipients** to apply Defender for Office 365 Protection for all recipients in the organization, or select **Specific recipients** to manually add users, groups, or domains you want to apply the preset security policy to. Click the **Next** button.
9. On the **Impersonation Protection** section, add email addresses & domains to protect from impersonation attacks, then add any trusted senders and domains you don't want the impersonation protection to apply to, then press **Next**.
10. Click on the **Confirm** button.
11. Select the **Manage protection settings** link in the Strict protection preset.
12. Repeat steps 7-10 again, but for these users *strict* protection should be applied.
13. Click on the **Confirm** button.

Tip

To learn more, see [Preset security policies in Microsoft Defender for Office 365](../preset-security-policies).

## Next step: Use Config Analyzer

Use [Configuration analyzer](../configuration-analyzer-for-security-policies) to determine whether your users are configured according to Microsoft's best practices.

Tip

Configuration analyzer allows admins to find and fix threat policies where the settings are below the Standard or Strict protection profile settings in preset security policies. For more information, see [Configuration analyzer for threat policies in cloud organizations](../configuration-analyzer-for-security-policies).

We recommend preset security policies because they *ensure* admins are exercising Microsoft best practices. However, customized configurations are required is some cases. Learn about the [reasons to use custom threat policies](../mdo-deployment-guide#determine-your-protection-policy-strategy).

---
source: https://learn.microsoft.com/defender-for-identity/custom-account-correlation-rules
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "lYdooukVMdDZc0dNp4wKO49nK4g="
last_modified: Sat, 05 Dec 2026 09:22:39 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/custom-account-correlation-rules
sha256: 124cf5f670bafec55a01dc9b535f0648bee66a09cbaa047af061a6dde230a53e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Identity accounts correlation rules in Microsoft Defender (Preview) - Microsoft Defender for Identity

Use custom identity account correlation rules in Microsoft Defender to correlate identity accounts that don't share strong identifiers. These identifiers include account ID, SID, object ID, or UPN. The rules are especially useful for privileged accounts with unique naming conventions. By defining custom rules, you get full visibility and better protection for all identity accounts.

[![Screenshot of the Account Correlation Rules settings page with rule management actions and configured rules.](media/account-correlation-rules-settings.png)](media/account-correlation-rules-settings.png#lightbox)

Before you begin, review the license and role requirements in Prerequisites.

This article explains how to choose a correlation type, create custom account correlation rules, and edit or remove existing rules in the Microsoft Defender portal.

## Prerequisites

- An active Microsoft Defender for Identity license, or another license that includes Defender for Identity (such as E5). Without the required license, the policies page is read-only.
- At least one of the following roles to **view** policies:
    - **Microsoft Entra ID roles**: Security Reader, Security Operator, or Security Administrator
    - **Defender roles**: Security operations, Security data, Alerts (manage)
- One of the following roles to **create, edit, or remove** policies:
    - **Microsoft Entra ID roles**: At least Security Administrator
    - **Defender roles**: Security operations, Security data, Alerts (manage)

Tip

Use the least-privileged role that meets your needs. If your organization uses [Microsoft Entra Privileged Identity Management (PIM)](/en-us/entra/id-governance/privileged-identity-management/pim-configure), request just-in-time role activation instead of permanent role assignments.

## Choose a correlation type

Before you create a rule, decide which correlation type fits your scenario. The following table describes the available options:

| Correlation type | Description | Example |
| --- | --- | --- |
| **Root UPN Prefix** | Correlates accounts with matching prefixes before the '@' symbol. | `user@acme.com` and `adm_user@acme.com` share the prefix `user`. |
| **Root UPN Suffix** | Correlates accounts with matching suffixes after the '@' symbol. | `user@acme.com` and `user_svc@acme.com` share the suffix `@acme.com`. |
| **Domain UPN** | Correlates accounts across different domains with the same username. | `user@acme.com` and `user@contoso.com`. |

## Add a correlation rule

To add an account correlation rule, follow these steps:

1. In the [Microsoft Defender portal](https://security.microsoft.com), go to **Settings** &gt; **Identities**.
2. Select **Account Correlation Rules**.
3. Select **Add Rule**.
4. In the wizard, enter a **Rule Name** (up to 50 characters). You can use letters, numbers, and the following special characters: `. - _ ! # ^ ~`.
5. Select the **Correlation Type** (Root UPN Prefix, Root UPN Suffix, or Domain UPN).
6. Enter the required values for the selected correlation type, such as prefixes, suffixes, or domains.
7. Review the summary, which includes the rule name, correlation type, and selected values.
8. Select **Submit** to create the rule. Correlation rule changes take effect within 12 hours.

## Edit a correlation rule

To change an existing account correlation rule, follow these steps:

1. On the **Account Correlation Rules** page, select the checkbox next to the rule you want to edit. You can select only one rule at a time.
2. Select **Edit**.
3. In the wizard, update the rule configuration as needed.
4. Review your changes, and then select **Save**. Changes take effect within 12 hours.

## Remove a correlation rule

To remove an account correlation rule, follow these steps:

1. On the **Account Correlation Rules** page, select the checkbox next to the rule you want to remove.
2. Select **Delete**.
3. In the confirmation prompt, select **Remove** to confirm, or **Cancel** to abort. Correlation rule changes take effect within 12 hours.

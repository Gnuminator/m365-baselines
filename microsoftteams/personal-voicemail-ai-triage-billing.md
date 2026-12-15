---
source: https://learn.microsoft.com/microsoftteams/personal-voicemail-ai-triage-billing
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "l9jLAPHiBWJQqXsWX5m0Xejgli4="
last_modified: Fri, 04 Dec 2026 08:59:18 GMT
learn_updated_at: 2026-11-21T00:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/personal-voicemail-ai-triage-billing
sha256: 8f6cbd0c65453f1efa169beedfe038be3f14e2aa9958d227b3ffeea5cae44350
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Personal voicemail AI triage billing - Microsoft Teams

This article is for IT pros and Teams administrators who want to set up usage-based billing for personal voicemail AI triage.

Important

This feature is available only through the Microsoft Frontier Program. General availability (GA) timing hasn't been announced yet.

## Planning and licensing review

### Planning

- [Usage-based billing](/en-us/copilot/implement/usage-based-billing-copilot-credits-setup)
- [Configure billing methods](/en-us/copilot/implement/usage-based-billing-copilot-credits-setup#configure-billing-method)

### Licensing

Personal voicemail AI triage requires:

- A Microsoft 365 Copilot license for each voicemail receiver.
- Usage-based billing.

## Personal voicemail AI triage usage-based billing

Each personal voicemail is charged once per processed voicemail.

If you want to enable personal voicemail AI triage for all eligible users, use the **All users** option in spending policy scope.

If you want to limit which users have personal voicemail AI triage enabled, create a Microsoft 365 security group and use the **Specific groups** option in the spending policy scope. To apply different spending limits to different users, create separate security groups. Limit the number of people who own these security groups.

Configuring a spending policy alone doesn't enable AI triage for users. AI triage must also be enabled in voicemail policy.

#### For **Specific groups** option create a Microsoft 365 security group

1. In the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339), go to **Teams & groups** &gt; **Active teams and groups** &gt; **Security groups**.
2. Select **Add a security group**.
3. Complete group setup and create the group.

and Add users to the group

1. Open the security group you created.
2. Add owners.
3. Add users who should be included in this policy.

### Create a spending policy

These steps require the **AI Administrator** role.

#### Add spending policy

1. In the Microsoft 365 admin center, go to **Copilot** &gt; **Cost Management**.
2. Select the **Configuration** tab.
3. Select **+ Add spending policy**.

#### Agents and services

1. Turn off **Allow new Agents and services as they become available**.
2. Select only **AI Triage for Personal Voicemail**.
3. Clear all other services.
4. Select **Next**.

#### Access scope

1. Name the policy.
2. Select one of the following:
    - **Specific groups** to limit applicable users, and then select the Microsoft 365 security groups that contain the users.
    - **All users** to apply the policy to all eligible users.
3. Select **Next**.

#### Set limits and alerts

1. Configure monthly spending limits.
2. Optionally configure per-user limits.
3. Optionally configure policy-level and user-level alerts.
4. Select **Next**.

#### Billing method

1. Use the default spending policy billing method, or override it if you're a Global admin or Billing admin.
2. Select **Next**.

#### Review and add the policy

1. Verify scope, services, billing method, limits, and alerts.
2. Select **Create spending policy**.

### Activation prerequisites and charging behavior

Personal voicemail AI triage runs only when all of the following are true:

- The user has a Microsoft 365 Copilot license.
- A spending policy for **AI Triage for Personal Voicemail** is configured for that user in the Microsoft 365 admin center.
- **Personal voicemail AI triage** is enabled in [Voicemail policies](manage-voicemail-policies) in the Teams admin center.

If any requirement isn't met, AI triage isn't performed and no usage-based billing charges are incurred.

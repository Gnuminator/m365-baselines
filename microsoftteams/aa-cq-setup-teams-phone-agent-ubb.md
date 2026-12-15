---
source: https://learn.microsoft.com/microsoftteams/aa-cq-setup-teams-phone-agent-ubb
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "M8zxWJU64+WU6DC6Ss8dsq5Uj7c="
last_modified: Tue, 08 Dec 2026 20:11:08 GMT
learn_updated_at: 2026-11-24T18:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-setup-teams-phone-agent-ubb
sha256: 4a1fb19e7fd0ae9bdf244ac5b54d6af9e7bb99f7c740099239becd283ad74aef
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Setup - Teams Phone Agent - Usage-based billing - Microsoft Teams

Important

**Teams Phone Agent is now generally available.**

Submit a brief [Teams Phone & Voice AI Interest](https://go.microsoft.com/fwlink/?LinkId=2375305) intake form to indicate your interest in exploring Teams Phone Agent & Voice AI capabilities for your business.

**We want your feedback**

Help us improve Teams Phone Agent. [Share your feedback](https://go.microsoft.com/fwlink/?LinkId=2375134) on our planning and setup documentation, the Teams admin center experience, Teams Phone Agent features, or tell us about features and improvements you'd like to see.

This article is for IT pros and Teams administrators who want to set up usage-based billing for Teams Phone Agent.

## Planning and licensing review

### Planning

- [Usage-based billing](aa-cq-plan-teams-phone-agent-ubb)
- [Copilot Credit Estimator](https://nptnlopcost-ppe-h8b6dtchacfcgqhk.b02.azurefd.net/#/estimator).

### Licensing

- [Auto Attendant and Call Queue](aa-cq-reference-prerequisites-licensing#base-licensing)
- [Teams Phone Agent](aa-cq-reference-prerequisites-licensing#teams-phone-agent)

## Known issues

None.

## What's new in Teams Phone Agent (last six months)

- November 16, 2026
    - Dial by name enhanced search context for [multiple users with the same name](aa-cq-setup-teams-phone-agent#multiple-users-with-the-same-name)
- October 21, 2026
    - [Spam detection](aa-cq-setup-teams-phone-agent-template-spam-detection) can be configured in Teams admin center.
- October 19, 2026
    - [Copilot Credit Estimator](https://nptnlopcost-ppe-h8b6dtchacfcgqhk.b02.azurefd.net/#/estimator) now supports Teams Phone Agent.
- October 14, 2026
    - Teams Phone Agent now supports 42 voices, including 33 new ones.
- September 30, 2026
    - Teams Phone Agent is now generally available to all customers.
    - [Appointment integration with Microsoft Bookings](aa-cq-setup-teams-phone-agent-tools-appointments) can be configured in Teams admin center.
    - [Automatic Recording for Teams Phone Agent](aa-cq-setup-teams-phone-agent-template-recording-automatic) can be configured in Teams admin center.
    - [Maximum call length with configurable disconnect message](aa-cq-setup-teams-phone-agent#whats-new-configurable-call-length) can be configured in Teams admin center.
    - Question and Answers URLs are refreshed daily.
- September 29, 2026
    - [Historical reporting](aa-cq-report-historical) for Teams Phone Agent updated.
- September 1, 2026
    - Appointment integration with Microsoft Bookings can be configured via PowerShell.
- August 31, 2026
    - [AI disclaimer](aa-cq-setup-teams-phone-agent#ai-disclaimer-customization) can be configured in Teams admin center.
    - [Maximum call length](aa-cq-setup-teams-phone-agent#whats-new-configurable-call-length) can be configured in Teams admin center.
- August 17, 2026
    - Automatic Recording for Teams Phone Agent can be configured via PowerShell.
- August 12, 2026
    - Spam detection can be configured via PowerShell.
    - AI disclaimer customization can be configured via PowerShell.
    - Maximum call length can be configured in PowerShell.
- July 20, 2026
    - [Historical reporting](aa-cq-report-historical) for Teams Phone Agent is now available.
- June 15, 2026
    - Entered Frontier Public Preview

## Teams Phone Agent usage-based billing

All Teams Phone Agent resource accounts in the same Microsoft 365 security group follow the same spending policy. To apply different spending limits to different Teams Phone Agents, create separate security groups.

Limit the number of people who own these security groups.

## Create a Microsoft 365 security group

1. In the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339), go to **Teams & groups**, **Active teams and groups**, **Security groups**.
2. Select **Add a security group**.
3. On the **Set up the basics** page, add your group name and a description and choose **Next**.
4. On the **Edit settings** page, select whether you want to allow Microsoft Entra roles to be assigned to the group and select **Next**.
    - Teams Phone Agent doesn't require this setting.
5. Review your selections and choose **Create group** and **Close**.

## Add Teams Phone Agent resource accounts

1. In the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339), go to **Teams & groups**, **Active teams and groups**, **Security groups**.
2. Select the security group created.
3. On the **General** tab, select **Add owners** to add group owners.
4. On the **Members** tab, select **View all and manage members**, **+ Add members**, and use the **Search** box to find the resource accounts for the Teams Phone Agent. Select **Add** and then select **Close**.
    - The search returns all matching resource accounts, not only Teams Phone Agent accounts.

For more information, see [Create, edit, or delete a security group](/en-us/microsoft-365/admin/email/create-edit-or-delete-a-security-group).

## Create a spending policy

Note

To create, edit, and manage spending policies, **Global administrator** and **Billing administrator** roles are needed. To edit existing spending policies, the **AI Administrator** role is needed.

### Add spending policy

1. In the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339), go to **Copilot** and **Cost Management**.
2. Select the **Configuration** tab and then select **+ Add spending policy**.

### Agents and services

1. Turn off **Allow new Agents and services as they become available**.
2. Make sure that only the **Teams Phone Agent** service is selected.
    - Clear the checkboxes for all other services.
3. Select **Next**.

### Access scope

1. Give the spending policy a name.
2. Select **Specific groups**.
3. Select the Microsoft 365 security groups that contain your Teams Phone Agent resource accounts that should be part of this spending policy.
4. Select **Next**.

### Set limits and alerts

For the security groups that you selected for this policy, select the credit limits that apply to them.

#### Set the monthly spending limit for this policy

Set spending limits on a per-calendar month basis.

- **Unlimited monthly budget**: No limit is applied.
- **Limited monthly budget**: Limit the number of credits that this policy can spend each month.
    - Any Teams Phone Agent in the security group can consume the entire monthly budget.
    - When the limit is reached, Teams Phone Agent works as an Auto Attendant until credits reset on the first day of the next month.
    - The policy always uses prepaid credits first, whether through capacity packs or through pre-purchase plans, before moving to pay-as-you-go.

#### Select monthly budget limits for users (optional)

Set a monthly limit per resource account in the security group. This limit prevents a single Teams Phone Agent from spending all available credits.

- Specify the maximum credit limit users can spend per month.

#### Define alerts (optional)

Configure policy level alerts:

- Specify the usage threshold for the policy.
- Select the administrators or stakeholders who must receive email notifications when policy usage reaches the threshold.
- Review the prepopulated administrator email address and add other recipients as needed.

If the policy has a monthly per-user limit, configure user-level threshold notifications:

- Turn on user notifications for the policy.
- Specify the threshold percentage at which users receive an email.

User-level notifications alert users as they approach their spending limit. The user-level notifications are separate from notifications sent to administrators or stakeholders about overall policy consumption.

Select **Next**.

### Billing method

By default, the policy uses the billing method from the default spending policy.

If you're a Global administrator or a Billing administrator, you can override this selection and select how this policy should be billed. This feature enables you to do departmental billing and vary billing methods for each group, department, or set of users.

**For Global or Billing administrators**

1. If your tenant has capacity packs, you can choose to use them.
2. Alternatively, you can choose a different Azure subscription to bill against. For more information, see [Configure billing methods](/en-us/microsoft-365/copilot/usage-based-billing-copilot-credits-setup#configure-billing-method).
3. Select **Next**

### Review and add the policy

1. Before you create the spending policy, verify these settings:

    - **Budget scope**.
    - **Agents and services**.
    - **Billing method**.
    - **Spending limit**.
    - **User and group limits**.
    - **Alerts**.
2. Select **Create spending policy** to complete the setup.

A notification confirms that the spending policy is created.

Important

Spending policies can take up to one hour to fully take effect so that the Teams Phone Agent experience is available for all calls.

## Related Teams Phone Agent setup and configuration articles

- [Questions and Answers](aa-cq-setup-teams-phone-agent-tools-questions-answers)
- [Appointment](aa-cq-setup-teams-phone-agent-tools-appointments)
- [Third-party voice agents](aa-cq-setup-third-party-voice-agents)
- [Holidays](aa-cq-setup-holidays)
- [Teams Phone Agent](aa-cq-setup-teams-phone-agent)

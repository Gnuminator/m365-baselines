---
source: https://learn.microsoft.com/purview/insider-risk-management-settings-inline-alert-customization
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "wrjfzpF2nnvEiss4vGR2RkWf7TU="
last_modified: Wed, 09 Dec 2026 06:50:03 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/insider-risk-management-settings-inline-alert-customization
sha256: d5dde6a1cfd00620fd825ae729d1b455a365f9442bb5b6fe2e94d133b87ba484
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure inline alert customization in Insider Risk Management

Important

[Microsoft Purview Insider Risk Management](insider-risk-management) correlates various signals to identify potential malicious or inadvertent insider risks, such as IP theft, data leakage, and security violations. Insider Risk Management enables customers to create policies to manage security and compliance. Built with privacy by design, users are pseudonymized by default, and role-based access controls and audit logs are in place to help ensure user-level privacy.

Inline alert customization in Microsoft Purview Insider Risk Management enables you to quickly tune an Insider Risk Management policy directly from the **Alert dashboard** while reviewing the alert. Alerts are generated when a risk management activity meets the thresholds configured in the related policy. To reduce the number of alerts you get from the risk management activity associated with the alert, you can change the thresholds or remove the risk management activity from the policy altogether.

You can enable inline alert customization to allow users assigned to the *Insider Risk Management Analysts* and *Insider Risk Management Investigators* role groups to edit policy thresholds and to disable specific indicators. If you don't enable inline alert customization, only users assigned to the *Insider Risk Management Admins* or *Insider Risk Management* role groups can edit these policy conditions. Inline alert customization supports alerts regardless of the current alert status, so analysts and investigators can update policies for *Dismissed* and *Resolved* alerts if needed.

When enabled, analysts and investigators can select **Reduce alerts for this activity** for an alert on the **Alert dashboard** and view details about the risk management activity and indicators associated with the alert. The portal displays the current policy thresholds for the number of events used to create low, medium, and high severity alerts. If you select **Reduce alerts for this activity** and a previous policy edit changes the threshold or removes the associated indicator, you see a notification message detailing previous changes to the policy.

Analysts and investigators can choose from the following options on the **Reduce alerts for this activity** pane to quickly edit the policy that created the alert:

- **Reduce alerts using Microsoft's recommended thresholds**: This option automatically increases the thresholds in the policy for you. You can review the new recommended threshold settings before changing the policy.
- **Reduce alerts by choosing your own thresholds**: This option lets you manually increase the thresholds for the risk management activity associated with the alert for the current and future alerts. You can review the current threshold settings and configure the new threshold settings before changing the policy.
- **Stop getting alerts for this activity**: This option removes the indicator associated with the selected alert from the policy and the risk management activity is no longer detected by the policy. This option applies to all indicators, regardless of whether the indicator is threshold-based.

After choosing an option, analysts and investigators can choose two options to update the policy:

- **Save and dismiss alert**: Saves the changes to the policy and updates the alert status to *Resolved*.
- **Save only**: Saves the changes to the policy, but the alert status remains the same.

## Enable inline alert customization

Perform the following steps to enable inline alert customization:

1. Sign in to the [Microsoft Purview portal](https://purview.microsoft.com) with credentials for an admin account in your Microsoft 365 organization.
2. Select **Settings** in the upper-right corner of the page.
3. Select **Insider Risk Management** to go to the Insider Risk Management settings.
4. Under **Insider risk settings**, select **Inline alert customization**, and then turn on the setting.
5. Select **Save**.

    Note

    After turning on the **Inline alert customization** setting, it takes approximately one hour before inline alert customization is available in new and existing policy alerts.

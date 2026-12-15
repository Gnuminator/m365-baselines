---
source: https://learn.microsoft.com/purview/data-security-posture-management-copilot
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Q4GxLZQzBiAt5bh8JURVAa7/azM="
last_modified: Wed, 09 Dec 2026 06:49:10 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/data-security-posture-management-copilot
sha256: 131f582d4f9adaae78549fee7329b5177a61659617b5fddc7629e4b8300d5587
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Microsoft Security Copilot with Data Security Posture Management - (classic)

Note

This article is for the **classic** version of Data Security Posture Management, now replaced with a new version that expands coverage to more data sources, introduces guided workflows for proactive risk management, and streamlines data security operations so you can more confidently adopt AI across your digital estate.

These improvements won't be added to this classic version so we invite you to try the new [Data Security Posture Management](data-security-posture-management-learn-about).

Use Microsoft Security Copilot and Data Security Posture Management (DSPM) to quickly explore the details and get answers about unprotected sensitive data assets and potentially risky user activities in your organization. Data security insights come from scanned data across [Data Loss Prevention (DLP)](dlp-learn-about-dlp), [Information Protection](information-protection), and [Insider Risk Management](insider-risk-management) solutions in [Microsoft Purview](purview).

## Get started with Copilot

After you [configure DSPM](data-security-posture-management-get-started), [onboard your organization](data-security-posture-management-get-started#step-3-configure-security-copilot) to Security Copilot, and complete the automated scanning, use Security Copilot featured promptbooks and the new prompt gallery to help you get started. Promptbooks are a built-in sequence of prompts that help you quickly learn more about your data security posture. Choose from the following Security Copilot promptbooks or built-in prompts in the Copilot Prompt Gallery:

### Risky user investigation promptbook

This promptbook is a six-prompt sequence that helps you investigate users handling sensitive data and shows their data activities, anomalies, and related alerts. By providing the User Principal Name (UPN) for a user and a duration (in days), this promptbook automatically runs the following prompts in order:

1. Show all sensitive data activities performed by &lt;upn&gt; in the last &lt;duration&gt; days
2. Was &lt;upn&gt; involved in any potential sensitive data exfiltration (for example, email forwarding, external file sharing, USB transfers, cloud uploads) in the last &lt;duration&gt; days?
3. Summarize &lt;upn&gt;'s sensitive data interactions over the last &lt;duration&gt; days, highlighting the most accessed classifiers, labels, SharePoint sites, common upload domains, and primary email recipient domains and users.
4. Did &lt;upn&gt; exhibit unusual behavior or take uncommon actions like excessive access or downloads in the last &lt;duration&gt; days?
5. Are there any alerts associated with &lt;upn&gt; in the last &lt;duration&gt; days, and what is the user's current risk level?
6. What actions can be taken to prevent &lt;upn&gt; from leaking sensitive data? Include policies, data loss prevention controls, and access restriction strategies.

### Sensitive data protection promptbook

This promptbook is a sequence of six prompts that helps you identify and protect sensitive data across your organization. It suggests recommended policy changes and data loss prevention rules. By using the full name of the trainable classifier, sensitivity label, or sensitive information type (SIT) and a duration in days, this promptbook automatically runs the following prompts in order:

1. Where is data labeled as &lt;label\_or\_classifier\_or\_SIT&gt; stored?
2. Provide an overview of activities involving &lt;label\_or\_classifier\_or\_SIT&gt; data in the last &lt;duration&gt; days.
3. Identify instances where &lt;label\_or\_classifier\_or\_SIT&gt; data was transferred outside of the organization in the last &lt;duration&gt; days.
4. Who are the top five users with the most &lt;label\_or\_classifier\_or\_SIT&gt; data exfiltration in the last &lt;duration&gt; days?
5. Are there any alerts for users who interacted with &lt;label\_or\_classifier\_or\_SIT&gt; data in the last &lt;duration&gt; days?
6. How can I prevent unauthorized transfers of &lt;label\_or\_classifier\_or\_SIT&gt; data?

To get started with Security Copilot promptbooks, complete the following steps:

1. Go to the [Microsoft Purview portal](https://purview.microsoft.com) and sign in with the credentials for a user account assigned DSPM permissions.
2. Select the **Data Security Posture Management (classic)** solution card, then select **Overview** in the left nav.
3. Select one of the suggested prompts for Security Copilot:

    - Risky user investigation promptbook
    - Sensitive data protection promptbook
4. Enter the requested inputs for the user, classifier, sensitivity label, or SIT and duration in days.
5. Select **Submit**.

The promptbook responses automatically scope insight data and provide quick answers in a separate flyout pane. You can select additional built-in prompts to automatically update and generate new responses in the flyout pane. Select **New chat** to clear previous responses to suggested prompts. Create additional custom prompts directly in Copilot to generate responses from AI-driven analytics based on the scanning results from your organization.

### Copilot prompt gallery

Data Security Posture Management also offers built-in prompts to help you investigate sensitive areas, potentially risky users, potentially suspicious activity, and more in your organization. To view these built-in Copilot prompts, select **View more in prompt gallery** in the **Get started with Security Copilot featured promptbooks** section on the **Overview** page. You can customize the built-in prompt or immediately run the prompt directly in Copilot.

Select built-in Copilot prompts from the following categories:

- Alerts and policies
- Data at risk
- Potentially risky users
- Potentially suspicious activity
- Sensitive data

## Tips for custom Copilot prompts in DSPM

For an enhanced experience with Security Copilot in Data Security Posture Management, use the following tips for higher accuracy for your Copilot responses:

- Always include the user's UPN for questions involving a specific user.
- Always specify the complete name for the sensitive info type or label for questions that involve a specific type of sensitive info type or label.
- Clearly list the sorting criteria for questions for top users, activities, and alerts.
- Always specify the date period for questions for data in a specific date period. If you don't specify a date period, only data from the last 10 days from current date is included. The maximum lookback is 30 days from the current date.
- Put all items (classifiers or labels) in single quotes in your prompt.
- Use "/" as a separator for any path (for example, a file path) in a user prompt.
- Scope the prompt to a single intent for higher accuracy of responses. Break complex prompts into single intent questions and enter the prompts one by one.
- Make questions self-contained. Avoid referring to previous questions or responses.
- Avoid using generic terms.
- Support prompts for data security across Information Protection, DLP, Insider Risk Management, or from public documentation.

For more information about creating Security Copilot prompts, see [Create effective prompts](/en-us/copilot/security/prompting-tips).

## Using Copilot in other solutions

Security Copilot is also available directly in other Purview solutions to help you quickly find answers for specific scenarios or to generate insights scoped to specific solution areas that aren't related to unprotected assets.

- [Using Copilot to summarize an alert in Insider Risk Management](insider-risk-management-activities#use-copilot-to-summarize-an-alert)
- [Use Copilot to summarize user activities in Insider Risk Management](insider-risk-management-users#use-copilot-to-summarize-user-activities-preview)

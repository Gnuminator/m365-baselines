---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-lightweight-dlp-step2
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QJib3BQOD8t+rfWF/7eH15Hwvwo="
last_modified: Wed, 09 Dec 2026 06:49:15 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-lightweight-dlp-step2
sha256: b8ac05e52b238a7fa04ab571d76e6f654310e037dbde3203d7f9e6c7082922d6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 2: Expand protection to endpoints - Lightweight guide to mitigate data leakage

This guide is divided into three steps:

- [Introduction](depmod-lightweight-dlp-intro)
- [Step 1: Establish foundational data security](depmod-lightweight-dlp-step1)
- Step 2: Expand protection to endpoints (this article)
- [Step 3: Continuous improvement](depmod-lightweight-dlp-step3)

With foundational data security in place from Step 1, this step expands protection to endpoints and automates classification. You create custom sensitive information types (SITs), configure client-side auto-labeling, and deploy Data Loss Prevention (DLP) policies for Microsoft Teams, endpoints, and email. Features in this step require Microsoft 365 Information Protection Governance (IPG) or above.

## Create custom sensitive information types

[Create custom SITs](../sit-create-a-custom-sensitive-information-type) to detect and classify data unique to your organization. Custom SITs can be used in auto-labeling and DLP policies.

| Name | Pattern type | Example match |
| --- | --- | --- |
| Employee ID | Regex | EMP-123456 |
| Internal project code | Keyword list | Project Falcon, Orion, Phoenix |
| Proprietary source code | Regex + keyword | Code snippets containing 'internal\_use=true' near class or function |

1. Define the name, description, and confidence levels for each custom SIT.
2. Configure the primary element (keyword list, regex, or function), character proximity, and supporting elements.
3. Save and publish the custom SIT.

## Configure client-side auto-labeling

[Configure client-side auto-labeling](../apply-sensitivity-label-automatically) to classify and protect content as users create or edit it in Microsoft 365 apps like Word, Excel, and Outlook.

1. Edit the **Confidential/AllEmployees** label and enable **Auto-labeling for files and emails**.
2. Add conditions by using your custom SITs.
3. Set the action to **Recommend that users apply the label** rather than automatically applying it.

Tip

Start with recommending labels rather than auto-applying them. This approach gives users the opportunity to review and accept the recommendation, reducing friction during initial deployment.

## Create a DLP policy for endpoints

[Create an Endpoint DLP policy](../dlp-create-deploy-policy) to prevent sensitive data from being copied to USB drives, printed, or uploaded to unapproved apps. To learn more about Endpoint DLP, see [Learn about Endpoint data loss prevention](../endpoint-dlp-learn-about).

1. Create a custom DLP policy with **Devices** as the location.
2. Set conditions to detect content containing custom SITs or the **Confidential/AllEmployees** sensitivity label.
3. Set actions to block copy to USB, print, clipboard, or browser upload.
4. Run in simulation mode or turn on the policy immediately.

## Create a DLP policy for Microsoft Teams

[Create a DLP policy](../dlp-create-deploy-policy) to prevent sensitive data from being shared in chat or channel messages with external users or guests.

1. Create a custom DLP policy with **Teams chat and channel messages** as the location.
2. Set conditions to detect content containing custom SITs or the **Confidential/AllEmployees** sensitivity label.
3. Add a condition for **Content is shared from Microsoft 365** with **people outside my organization**.
4. Set the action to **Block only people outside your organization**.
5. Run in simulation mode or turn on the policy immediately.

## Apply DLP to email with custom SITs and label inheritance

[Create a DLP policy for email](../dlp-create-deploy-policy) that detects sensitive information in emails and attachments and enables [email label inheritance](../sensitivity-labels-office-apps#configure-label-inheritance-from-email-attachments) so the email automatically adopts the most restrictive sensitivity label from attached or linked files.

1. Create a custom DLP policy with **Exchange mail** as the location (best practice is to have email as its own DLP policy workload).
2. Set conditions for content shared with **people outside my organization** containing the **Confidential/AllEmployees** sensitivity label.
3. Set the action to **Restrict access or encrypt the content in Microsoft 365 locations**.
4. Run in simulation mode and optionally turn on automatically after 15 days.

## Summary

At the end of this step, your organization has:

- Custom SITs detecting organization-specific data in auto-labeling and DLP policies.
- Client-side auto-labeling recommending labels as users create or edit content.
- Endpoint DLP policies preventing sensitive data from being copied to USB drives, printed, or uploaded.
- Teams DLP policies blocking external sharing of sensitive content in chats and channels.
- Email DLP policies with label inheritance protecting sensitive email communications.

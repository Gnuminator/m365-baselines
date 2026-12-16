---
source: https://learn.microsoft.com/defender-for-identity/okta-defender-for-identity-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gLLnKzV+cVxsIC2dKaPCGfQXB8k="
last_modified: Sat, 05 Dec 2026 09:22:44 GMT
learn_updated_at: 2026-11-18T13:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/okta-defender-for-identity-overview
sha256: 01ff7b96cde5e290accc39c3f37cb6fb31f9b51ffc5cc6b75383a375f1eb5ed0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How Microsoft Defender for Identity protects your Okta accounts - Microsoft Defender for Identity

Okta is a cloud-based identity and access management (IAM) platform that helps organizations control how users and administrators sign in and access enterprise applications. Okta manages high-value identities, including privileged accounts and API tokens. As a result, it’s a frequent target for misuse or attack. Many organizations use Okta alongside on-premises systems like Active Directory and cloud services like Microsoft Entra ID. This hybrid model can make it harder to monitor identity activity and detect threats consistently across platforms.

When you connect Okta to Microsoft Defender for Identity, you can extend your identity threat detection and investigation capabilities to include Okta-managed users. Defender for Identity ingests user and activity data from Okta and correlates it with identity data from Active Directory and Microsoft Entra ID. This integration gives you a centralized view of user activity, posture risks, and suspicious behavior across your identity infrastructure, and you can take the necessary remediation actions.

Note

The **Identity details** page in the Microsoft Defender portal shows the **Okta user risk score** only if the **Identity Threat Protection with Okta AI** feature is enabled. For more information, see [Risk scoring (Okta Identity Engine)](https://help.okta.com/oie/en-us/content/topics/security/security_risk_scoring.htm).

## What you can do after connecting Okta

With Okta connected, Defender for Identity provides the following capabilities:

| Capability | Description |
| --- | --- |
| View Okta accounts in the Identity Inventory | Defender for Identity adds Okta users to the identity inventory in the Microsoft Defender portal. These accounts correlate with matching identities from Active Directory or Microsoft Entra ID, to allow unified tracking across platforms. |
| Improve Okta security posture | Defender for Identity evaluates identity configuration in Okta and surfaces posture recommendations in Microsoft Secure Score. Example recommendations include:  - [Assign multifactor authentication to Okta privileged user accounts](/en-us/defender-for-identity/security-posture-assessments/cloud-identities#assign-multifactor-authentication-to-okta-privileged-user-accounts) - [Change password for Okta privileged user accounts](/en-us/defender-for-identity/security-posture-assessments/cloud-identities#change-okta-password-privileged-user-accounts.md) - [High number of Okta accounts with privileged role assigned](/en-us/defender-for-identity/security-posture-assessments/cloud-identities#high-number-of-okta-accounts-with-privileged-role-assigned.md) - [Highly privileged Okta API token](/en-us/defender-for-identity/security-posture-assessments/cloud-identities#highly-privileged-okta-api-token) - [Limit the number of Okta Super Admin accounts](/en-us/defender-for-identity/security-posture-assessments/cloud-identities#limit-number-okta-super-admin-accounts.md) - [Remove dormant Okta privileged accounts](/en-us/defender-for-identity/security-posture-assessments/cloud-identities#remove-dormant-okta-privileged-accounts.md) |
| Get alerts on suspicious Okta activity | Microsoft Defender alerts you when it detects high-risk behavior in Okta, including anonymous sign-ins, privileged role assignments, and token abuse. These alerts are available in Microsoft Defender. When connected, Defender raises the following alerts based on Okta activity:  - Okta anonymous user access  - Privileged API token created  - Privileged API token updated  - Privileged Role assignment to Application  - Suspicious privileged role assignment  For a full list of supported alerts, see: [Defender for Identity Defender alerts](/en-us/defender-for-identity/alerts-xdr#initial-access-alerts). |
| Use advanced hunting to investigate Okta activity | Advanced hunting lets you investigate identity activity across different services including Okta, Active Directory, and Microsoft Entra ID.  The **IdentityInfo** table includes account metadata such as privilege level, group membership, and identity source.  The **IdentityEvents** table includes events related to those identities, such as sign-ins, authentication attempts, and identity-related alerts across supported identity providers.  To explore the full schema and build your own queries, see:  - [IdentityInfo](/en-us/defender-xdr/advanced-hunting-identityinfo-table) - [IdentityEvents(Preview)](/en-us/defender-xdr/advanced-hunting-identityevents-table). |
| Take remediation actions | When Microsoft Defender for Identity identifies an identity as at risk, you can take the following remediation actions directly from the Defender portal to update the user's status in Okta.  - Revoke all user's sessions  - Deactivate user in Okta  - Set user risk in Okta  For more information, see: [Remediation actions in Microsoft Defender for Identity](remediation-actions#roles-and-permissions). |

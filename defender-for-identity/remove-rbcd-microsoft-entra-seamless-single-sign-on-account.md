---
source: https://learn.microsoft.com/defender-for-identity/remove-rbcd-microsoft-entra-seamless-single-sign-on-account
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "+5SLJQT8E5y5YHUq2I4FDd3iy4M="
last_modified: Fri, 04 Dec 2026 08:24:14 GMT
learn_updated_at: 2026-06-01T17:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/remove-rbcd-microsoft-entra-seamless-single-sign-on-account
sha256: 3dbe5ed0883203e896c5faebd19cbb5cb0d80a6bfce5ef06359b81804151c860
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Security assessment: Remove Resource Based Constrained Delegation for Microsoft Entra seamless SSO account - Microsoft Defender for Identity

This article describes Microsoft Defender for Identity's Microsoft Entra Seamless Single sign-on (SSO) account with Resource Based Constrained Delegation (RBCD) applied security posture assessment report.

Note

This security assessment will be available only if Microsoft Defender for Identity sensor is installed on servers running Microsoft Entra Connect services and Sign on method as part of Microsoft Entra Connect configuration is set to single sign-on and the SSO computer account exists. Learn more about Microsoft Entra seamless sign-on [here](/en-us/entra/identity/hybrid/connect/how-to-connect-sso).

## Why might the Microsoft Entra seamless SSO computer account with RBCD configured be a risk?

Microsoft Entra seamless SSO automatically signs in users when they're using their corporate desktops that are connected to your corporate network. Seamless SSO provides users with easy access to your cloud-based applications without using any other on-premises components. Seamless SSO creates a computer account named AZUREADSSOACC in each Windows Server AD Forest in your on-premises Windows Server AD directory. If resource-based constrained delegation is configured on the AZUREADSSOACC computer account, an account with the delegation would be able to generate service tickets for the AZUREADSSOACC account on behalf of any user and impersonate any user in the Microsoft Entra tenant that is synchronized from AD.

## How do I use this security assessment to improve my hybrid organizational security posture?

1. Review the recommended action at https://security.microsoft.com/securescore?viewid=actionsfor Remove Resource Based Constrained Delegation for Microsoft Entra seamless SSO account.
2. Review the list of exposed entities to discover which of your Microsoft Entra SSO computer accounts have RBCD applied.
3. Evaluate if the RBCD configuration for the AZUREADSSOACC account is essential for your operations. If the delegation is not required for critical functionalities, it’s safer to remove it by ensuring that the `msDS-AllowedToActOnBehalfOfOtherIdentity` attribute on any AZUREADSSOACC account is empty – this is the normal state for this account:

![Screenshot of the user details page.](media/remove-rbcd-microsoft-entra-seamless-single-sign-on-account/permissions.png)

Note

While assessments are updated in near real time, scores and statuses are updated every 24 hours. While the list of impacted entities is updated within a few minutes of your implementing the recommendations, the status may still take time until it's marked as **Completed**.

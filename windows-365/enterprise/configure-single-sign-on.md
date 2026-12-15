---
source: https://learn.microsoft.com/windows-365/enterprise/configure-single-sign-on
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "PxjUAedQb+4rtcAKroQ4vMqOV6c="
last_modified: Fri, 04 Dec 2026 03:28:28 GMT
learn_updated_at: 2026-05-07T22:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/configure-single-sign-on
sha256: 2560bf19472e5d98f72c852d0d2c303b32fb46eabc083b0505d5ff6e1976aeec
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure single sign-on for Windows 365

This article explains the process of configuring single sign-on (SSO) for Windows 365 by using Microsoft Entra authentication. When you enable SSO, you can use passwordless authentication and third-party Identity Providers that federate with Microsoft Entra ID to sign in to your Cloud PC. When enabled, this feature provides a single sign-on experience both when authenticating to the Cloud PC and inside the session when accessing Microsoft Entra ID-based apps and websites.

For information on using passwordless authentication within the session, see [In-session passwordless authentication](identity-authentication#in-session-passwordless-authentication).

To get started, following the steps to [Configure single sign-on](/en-us/azure/virtual-desktop/configure-single-sign-on) for Azure Virtual Desktop with the following caveats:

- If the Kerberos Server object isn't present for Microsoft Entra hybrid joined provisioning policies, a new error appears in your Azure Network Connection (ANC) [health check for single sign-on](health-checks#supported-checks).
- If you have Conditional Access policies that apply when accessing Windows 365, review the recommendations to [set Conditional Access policies](set-conditional-access-policies) for Windows 365 to make sure users have the expected experience.
- SSO can be enabled on any provisioning policies. You can find the **Use Microsoft Entra single sign-on** option under the **Join type** on the **General** page. This can be done when [creating a new provisioning policy](create-provisioning-policy) or when [editing an existing provisioning policy](edit-provisioning-policy), with an option to apply SSO to existing Cloud PCs.
- When provisioning Windows 365 Flex Cloud PCs in Shared mode, [hide the consent prompt](/en-us/azure/virtual-desktop/configure-single-sign-on#hide-the-consent-prompt-dialog) so that users don't see it with each shared device. You can use a dynamic device group based on the provisioning policy name to scope this configuration.
- When provisioning Cloud PCs for external identities, SSO is a requirement. If SSO isn't configured, the users won't be able to complete login to the Cloud PC.

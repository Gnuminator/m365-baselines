---
source: https://learn.microsoft.com/compliance/anz/e8-mfa-configure-authentication-strengths
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/Joe5FOmRdeXXM0vVscN2M9k8bM="
last_modified: Sat, 05 Dec 2026 08:22:53 GMT
learn_updated_at: 2025-10-08T17:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/e8-mfa-configure-authentication-strengths
sha256: c56049c3904de13919af3cfa011ba9424aa6c4a3500b121725ba9f8ccc285dc6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Essential Eight MFA authentication strengths - Essential Eight

This article provides guidance on configuring the authentication strengths that users are allowed to use when authenticating at a given maturity level. The authentication strengths defined in this section are used to define the Essential Eight MFA conditional access policy.

To configure the authentication strength:

1. Browse to the [Microsoft Entra admin center](https://entra.microsoft.com/) &gt; **Microsoft Entra admin center**.
2. Select **Protection** &gt; **Authentication methods** &gt; **Authentication strengths**.
3. Select **New authentication strength**.
4. **Configure the strengths for the required maturity level** using the following table as a guide.
5. Select **Next** &gt; Select **Create**.

This table outlines the authentication strengths that are available for each maturity level.

| Category | Authentication strength | Maturity Level 1 | Maturity Levels 2 & 3 |
| --- | --- | --- | --- |
| Phishing-resistant MFA | Windows Hello For Business | ![Yes.](../media/e8-icon-yes.svg) | ![Yes.](../media/e8-icon-yes.svg) |
|  | Passkeys (FIDO2) | ![Yes.](../media/e8-icon-yes.svg) | ![Yes.](../media/e8-icon-yes.svg) |
|  | Certificate-based Authentication (Multi-factor) | ![Yes.](../media/e8-icon-yes.svg) | ![Yes.](../media/e8-icon-yes.svg) |
| Passwordless MFA | Microsoft Authenticator (Phone Sign-in) | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
| Multifactor authentication | Temporary Access Pass (One-time use)^1^ | ![Yes.](../media/e8-icon-yes.svg) | ![Yes.](../media/e8-icon-yes.svg) |
|  | Temporary Access Pass (Multi-use)^1^ | ![Yes.](../media/e8-icon-yes.svg) | ![Yes.](../media/e8-icon-yes.svg) |
|  | Password + Microsoft Authenticator (Push Notification) | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
|  | Password + Software OATH token | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
|  | Password + Hardware OATH token | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
|  | Password + SMS | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
|  | Password + Voice | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
|  | Federated Multi factor | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
|  | Federated Single factor + Microsoft Authenticator (Push Notification) | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
|  | Federated Single factor + Software OATH token | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
|  | Federated Single factor + Hardware OATH token | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
|  | Federated Single factor + SMS | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
|  | Federated Single factor + Voice | ![Yes.](../media/e8-icon-yes.svg) | ![No.](../media/e8-icon-no.svg) |
| Single factor authentication | Certificate-based Authentication (Single factor) | ![No.](../media/e8-icon-no.svg) | ![No.](../media/e8-icon-no.svg) |
|  | SMS | ![No.](../media/e8-icon-no.svg) | ![No.](../media/e8-icon-no.svg) |
|  | Password | ![No.](../media/e8-icon-no.svg) | ![No.](../media/e8-icon-no.svg) |
|  | Federated Single factor | ![No.](../media/e8-icon-no.svg) | ![No.](../media/e8-icon-no.svg) |

^1^ Ensure that help desk staff adequately verify the identity of the user when issuing the temporary access pass.

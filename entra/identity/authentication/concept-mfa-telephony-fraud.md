---
source: https://learn.microsoft.com/entra/identity/authentication/concept-mfa-telephony-fraud
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "umPfq7hT0Su0PdSZLIFpl+WxQac="
last_modified: Sat, 05 Dec 2026 09:07:42 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-telephony-fraud
sha256: f886729c055ac5fe17a064a3d3fc655aa4db874d9134f3534698ef8a74224bf0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understanding telephony fraud risk for Microsoft Entra multifactor authentication - Microsoft Entra ID

In today's digital landscape, telecommunication services seamlessly integrate into our daily lives. But technological progress also brings the risk of fraudulent activities like International Revenue Share Fraud (IRSF), which poses financial consequences and service disruptions. IRSF involves exploiting telecommunication billing systems by unauthorized actors. They divert telephony traffic and generate profits through a technique called *traffic pumping*. Traffic pumping targets multifactor authentication systems, and causes inflated charges, service unreliability, and system errors.

To counter this risk, a thorough understanding of IRSF is crucial for implementing preventive measures like regional restrictions and phone number verification, while our system aims to minimize disruptions and safeguard both our business, users, and your business we prioritize your security and as such we may sometimes take proactive measures.

## How we help fight telephony fraud

To protect our customers and vigilantly defend against bad actors who attempt fraud, we may engage in proactive remediation in the event of a fraud attack. Telephony fraud is a very dynamic space where even seconds can result in massive financial impact. To limit that impact, we may proactively engage temporary throttling when we detect excessive authentication requests from a particular region, phone, or user. These throttles normally clear after a few hours to a few days.

## How you can help fight telephony fraud

To help fight telephony fraud, B2C customers can take steps to improve security of authentication activities such as sign-in, MFA, password reset, and forgot username:

- Use the recommended versions of user flows
- Remove region codes that aren't relevant to your organization
- Use CAPTCHA to help distinguish between human users and automated bots
- Review your telecom usage to make sure it matches the expected behavior from your users

For more information, see [Securing phone-based MFA in B2C](/en-us/azure/active-directory-b2c/phone-based-mfa).

In addition, you may sometimes encounter throttles because you're requesting traffic from a region that requires an opt-in. For more information, see [Regions that need to opt in for MFA telephony verification](concept-mfa-regional-opt-in).

For Microsoft Entra External ID, the default SMS verification for external tenants is disabled. To enable telephony traffic for a specific country code in your application, see [Regional opt-in for MFA telephony verification with external tenants](/en-us/entra/external-id/customers/how-to-region-code-opt-in).

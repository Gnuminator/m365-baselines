---
source: https://learn.microsoft.com/entra/global-secure-access/tutorial-internet-access-introduction
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gzLzLgZFD5m9p61TYrjNsltKy1c="
last_modified: Sat, 05 Dec 2026 09:50:58 GMT
learn_updated_at: 2026-06-19T22:42:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/tutorial-internet-access-introduction
sha256: 3d4b55008f88dd0a406a1e71e6b2f61dd69c247c69846e84b7ac88a74d9fa00d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tutorial: Get Started with Microsoft Entra Internet Access Labs - Global Secure Access

This learning lab series provides hands-on experience with Microsoft Entra Internet Access, a cloud-delivered secure web gateway and AI gateway.

In this tutorial, you learn how to:

- Recognize what Internet Access is and understand how it works.
- Review security service edge (SSE) concepts and capabilities.
- Navigate the learning progression for the lab series.

## What is Microsoft Entra Internet Access?

Internet Access is part of the Microsoft SSE solution. It works by routing internet traffic through the Microsoft globally distributed cloud proxies, where security policies are applied before traffic reaches its destination.

As a secure web gateway, it protects users and devices from internet threats while enabling secure, identity-aware access to web resources. As an AI Gateway, it gives admins visibility into shadow AI apps, protects your organization's data behind your company AI tools, and helps prevent data leakage to unauthorized AI sites.

This approach provides:

- **Identity-aware security**: Policies can be targeted based on user identity, group membership, and device state.
- **Cloud-native protection**: No on-premises infrastructure to maintain.
- **Zero Trust alignment**: Every request is evaluated against your security policies.

## How to run the lab exercises

This series of exercises covers the fundamentals of Internet Access. The exercises assume that you follow them in order. If you skip around, you might miss a step. For example, in the baseline web-filtering tutorial, you create a security profile and assign it to a Microsoft Entra Conditional Access policy. Subsequent labs instruct you to assign the new policy to this existing security profile rather than creating a new security profile and Conditional Access policy each time.

## Prerequisites

To complete this tutorial series, you need the following:

- Microsoft Entra ID tenant with P1 and either Microsoft Entra Internet Access or Microsoft Entra Suite licenses.
- Either Global Admin role or both of the following roles: Global Secure Access Admin, Security Admin.
- A Windows 11 device (must be Entra joined or hybrid joined) with internet access.

## Learning progression

Each lab builds on the previous one and follows a logical progression.

| Exercise | What you learn |
| --- | --- |
| [Enable Internet Access](tutorial-internet-access-enable-traffic-forwarding) | How traffic forwarding works and how to route internet traffic through Global Secure Access. |
| [Configure web content filtering](tutorial-internet-access-web-content-filtering) | How to create policies that apply to all users and understand policy evaluation. |
| [Transport Layer Security (TLS) inspection](tutorial-internet-access-tls-inspection) | Why encrypted traffic inspection is essential for modern security. |
| [URL filtering](tutorial-internet-access-url-filtering) | What the difference is between FQDN and URL filtering, and how TLS inspection enables deeper inspection. |
| [Threat intelligence](tutorial-internet-access-threat-intelligence) | How the Microsoft threat feeds protect against known malicious sites. |
| [Application discovery](tutorial-internet-access-application-discovery) | How to identify shadow IT and manage application risk. |
| [Content policies](tutorial-internet-access-content-policies) | How to prevent data exfiltration through network content filtering and file upload controls. |

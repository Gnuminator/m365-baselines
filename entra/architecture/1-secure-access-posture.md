---
source: https://learn.microsoft.com/entra/architecture/1-secure-access-posture
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "A9vDZvQ66CcSRgn5wvjE9VFppls="
last_modified: Sat, 05 Dec 2026 09:49:43 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/1-secure-access-posture
sha256: a33f1281bb13879374f09640f944d16f38454273797a290cdb866057e762d5e5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Determine your security posture for external access with Microsoft Entra ID - Microsoft Entra

As you consider the governance of external access, assess your organization's security and collaboration needs, by scenario. You can start with the level of control the IT team has over the day-to-day collaboration of end users. Organizations in highly regulated industries might require more IT team control. For example, defense contractors can have a requirement to positively identify and document external users, their access, and access removal: all access, scenario-based, or workloads. Consulting agencies can use certain features to allow end users to determine the external users they collaborate with.

![Bar graph of the span from full IT team control, to end-user self service.](media/secure-external-access/1-overall-control.png)

Note

A high degree of control over collaboration can lead to higher IT budgets, reduced productivity, and delayed business outcomes. When official collaboration channels are perceived as onerous, end users tend to evade official channels. An example is end users sending unsecured documents by email.

## Before you begin

This article is number 1 in a series of 10 articles. We recommend you review the articles in order. Go to the **Next steps** section to see the entire series.

## Scenario-based planning

IT teams can delegate partner access to empower employees to collaborate with partners. This delegation can occur while maintaining sufficient security to protect intellectual property.

Compile and assess your organizations scenarios to help assess employee versus business partner access to resources. Financial institutions might have compliance standards that restrict employee access to resources such as account information. Conversely, the same institutions can enable delegated partner access for projects such as marketing campaigns.

![Diagram of a balance of IT team governed access to partner self-service.](media/secure-external-access/1-scenarios.png)

### Scenario considerations

Use the following list to help measure the level of access control.

- Information sensitivity, and associated risk of its exposure
- Partner access to information about other end users
- The cost of a breach versus the overhead of centralized control and end-user friction

Organizations can start with highly managed controls to meet compliance targets, and then delegate some control to end users, over time. There can be simultaneous access-management models in an organization.

Note

Partner-managed credentials are a method to signal the termination of access to resources, when an external user loses access to resources in their own company. Learn more: [B2B collaboration overview](../external-id/what-is-b2b)

## External-access security goals

The goals of IT-governed and delegated access differ. The primary goals of IT-governed access are:

- Meet governance, regulatory, and compliance (GRC) targets
- High level of control over partner access to information about end users, groups, and other partners

The primary goals of delegating access are:

- Enable business owners to determine collaboration partners, with security constraints
- Enable partners to request access, based on rules defined by business owners

### Common goals

#### Control access to applications, data, and content

Levels of control can be accomplished through various methods, depending on your version of Microsoft Entra ID and Microsoft 365.

- [Microsoft Entra ID plans and pricing](https://www.microsoft.com/security/business/identity-access-management/azure-ad-pricing)
- [Compare Microsoft 365 Enterprise pricing](https://www.microsoft.com/microsoft-365/compare-microsoft-365-enterprise-plans)

#### Reduce attack surface

- [What is Microsoft Entra Privileged Identity Management?](../id-governance/privileged-identity-management/pim-configure) - manage, control, and monitor access to resources in Microsoft Entra ID, Azure, and other Microsoft Online Services such as Microsoft 365 or Microsoft Intune
- [Data loss prevention in Exchange Server](/en-us/exchange/policy-and-compliance/data-loss-prevention/data-loss-prevention?view=exchserver-2019&amp;preserve-view=true)

#### Confirm compliance with activity and audit log reviews

IT teams can delegate access decisions to business owners through entitlement management, while access reviews help confirm continued access. You can use automated data classification with sensitivity labels to automate the encryption of sensitive content, easing compliance for end users.

---
source: https://learn.microsoft.com/sharepoint/create-b2b-extranet
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "DVGHqff/LecYIioCWnv+qEP4uAw="
last_modified: Fri, 04 Dec 2026 19:27:09 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/create-b2b-extranet
sha256: aeb3f155404e749031b8522999991d796bb6316829a43610cc30e5e2457b10ae
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use SharePoint as a business-to-business (B2B) extranet solution - SharePoint in Microsoft 365

An extranet site in Microsoft SharePoint is a site that you create to let external partners access specific content and collaborate with them. Extranet sites are a way for partners to securely do business with your organization. You keep the content for your partner in one place, and they have only the content and access they need. They don't need to email the documents back and forth or use tools that aren't sanctioned by your IT department.

Traditionally, deploying a SharePoint *on-premises* extranet site involves complex configuration to establish security measures and governance, including granting access inside the corporate firewall, and expensive initial and ongoing costs.

But with Microsoft 365, partners connect directly to a members-only site in SharePoint, a team in Microsoft Teams, or a Teams shared channel without access to your on-premises environment or any other teams or sites. You can access Microsoft 365 extranet sites anywhere there's an Internet connection.

Depending on your collaboration needs, you can include Microsoft 365 groups or Microsoft Teams as part of your extranet.

## Why use Microsoft 365 for a B2B extranet?

**Time-to-value and cost savings:** A Microsoft 365 B2B extranet eliminates the need for creating a costly on-premises extranet site. No other hardware is required. Using Microsoft 365 greatly reduces the resource and labor costs. Your IT department can focus on more important tasks than creating and maintaining extranet infrastructure.

**Secure sharing:** Microsoft 365 B2B extranet provides a highly secure sharing experience with the IT governance and policies that you require, including:

- The ability to protect yourself against accidental sharing by using owner-approved sharing through Microsoft 365 Groups or Teams, which prevents users from inviting new users without approval.
- The ability to restrict partner users to a single site or team. They can't search for or view any content on sites or teams to which they aren't invited.

**Seamless collaboration:** Collaborate with your partner users as if they're part of your organization, including allowing them to chat and confer through Teams.

**Auditing and reporting**. Microsoft 365 B2B extranet offers visibility into the access of your content by external partner users. One of the key IT benefits is to be able to audit usage, including being able to see who is inviting whom and when a guest logs in to access the content. See [Search the audit log in the Microsoft Purview portal](/en-us/purview/audit-search) for more information.

**Security and governance**. Microsoft 365 features such as [Microsoft Purview Data Loss Prevention](/en-us/microsoft-365/compliance/dlp-learn-about-dlp) and [Microsoft Defender for Cloud Apps](/en-us/cloud-app-security/what-is-cloud-app-security) provide a robust feature set to help you create a secure guest sharing environment.

## Compare Microsoft 365 extranet with a traditional SharePoint on-premises extranet

| **Condition** | **Microsoft 365 extranet** | **SharePoint "on-premises" extranet** |
| --- | --- | --- |
| Firewall access required for guests | No | Yes |
| Complex network and infrastructure configuration required | No | Yes |
| Security hardening | Managed through Microsoft 365 configurations | Manually configured by IT staff |
| IT labor intensive | No | Yes |
| Ongoing maintenance needed | Minimal | Considerable |
| Other hardware needed | No | Often |
| Controlling sharing experience for the extranet | Part of Microsoft 365 sites functionality | Often requires custom solutions/apps |

## Get started

To get started setting up a SharePoint extranet site, see the following articles:

- [Collaborate with guests in a site](/en-us/Office365/Enterprise/collaborate-in-a-site) if you want to limit your extranet to a site with a Microsoft 365 Group, or [Collaborate with guests in a team](/en-us/Office365/Enterprise/collaborate-as-a-team) if you want to include a team.
- [Create a B2B extranet with managed guests](/en-us/Office365/Enterprise/b2b-extranet) if you want to delegate guest access management to specific approvers in either your organization or the partner organization.
- [Collaborate with external participants in a channel](/en-us/microsoft-365/solutions/collaborate-teams-direct-connect) if you want to use a shared channel in Teams where partners can use their existing work or school account for a single sign-on experience.
- [Limit accidental exposure to files when sharing with guests](/en-us/Office365/Enterprise/sharing-limit-accidental-exposure) and [Create a secure guest sharing environment](/en-us/Office365/Enterprise/create-a-secure-guest-sharing-environment) to learn about options for securing your guest sharing environment.

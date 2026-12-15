---
source: https://learn.microsoft.com/entra/external-id/self-service-portal
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2/yaUReB/xUHXKPGOFrkamzLirs="
last_modified: Sat, 05 Dec 2026 09:50:23 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/self-service-portal
sha256: a4ad3006eb4c7354ebea3c91315e2994354120e4485aa85c58f596b06f45c3d8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Self-service sign-up portal for B2B collaboration - Microsoft Entra External ID

**Applies to**: ![Green circle with a white check mark symbol that indicates the following content applies to workforce tenants.](media/common/applies-to-yes.png) Workforce tenants ([learn more](/en-us/entra/external-id/tenant-configurations))

Customers can do a lot with the built-in features that are exposed through the [Azure portal](https://portal.azure.com) and the [Application Access Panel](https://myapps.microsoft.com) for end users. However, you might need to customize the onboarding workflow for B2B users to fit your organization’s needs.

## Microsoft Entra entitlement management for B2B guest user sign-up

As an inviting organization, you might not know ahead of time who the individual external collaborators are who need access to your resources. You need a way for users from partner companies to sign themselves up with policies that you control. You can use [Microsoft Entra entitlement management](../id-governance/entitlement-management-overview) to configure policies, which [manage access for external users](../id-governance/entitlement-management-external-users#how-access-works-for-external-users). Then users from other organizations can request access, and upon approval be provisioned with guest accounts and assigned to groups, apps, and SharePoint Online sites.

## Microsoft Entra B2B invitation API

Organizations can use the [Microsoft Graph invitation manager API](/en-us/graph/api/resources/invitation) to build their own onboarding experiences for B2B guest users. When you want to offer self-service B2B guest user sign-up, we recommend that you use [Microsoft Entra entitlement management](../id-governance/entitlement-management-overview). But if you want to build your own experience, you can use the [invitation API](/en-us/graph/api/invitation-post?tabs=http) to automatically send your customized invitation email directly to the B2B user, for example. Or your app can use the inviteRedeemUrl returned in the creation response to craft your own invitation (through your communication mechanism of choice) to the invited user.

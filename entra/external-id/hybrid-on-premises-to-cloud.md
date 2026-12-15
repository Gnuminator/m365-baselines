---
source: https://learn.microsoft.com/entra/external-id/hybrid-on-premises-to-cloud
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tJyQ3PJBdutTkaJjy7R3cqty2ZY="
last_modified: Sat, 05 Dec 2026 09:50:21 GMT
learn_updated_at: 2026-04-24T22:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/hybrid-on-premises-to-cloud
sha256: 33b11c409e378db55bcfd64bfcd2c2b140691baa9086e9cf91f6c302d470e1d7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sync local partner accounts to cloud as B2B users - Microsoft Entra External ID

**Applies to**: ![Green circle with a white check mark symbol that indicates the following content applies to workforce tenants.](media/common/applies-to-yes.png) Workforce tenants ([learn more](/en-us/entra/external-id/tenant-configurations))

Before Microsoft Entra ID, organizations with on-premises identity systems have managed partner accounts in their on-premises directory. In such an organization, when you start to move apps to Microsoft Entra ID, you want to make sure your partners can access the resources they need. It shouldn't matter whether the resources are on-premises or in the cloud. Also, you want your partner users to be able to use the same sign-in credentials for both on-premises and Microsoft Entra resources.

If you create accounts for your external partners in your on-premises directory (for example, you create an account with a sign-in name of "msullivan" for an external user named Maria Sullivan in your partners.contoso.com domain), you can now sync these accounts to the cloud. Specifically, you can use [Microsoft Entra Connect](../identity/hybrid/connect/whatis-azure-ad-connect) to sync partner accounts to the cloud, which creates a user account with UserType = Guest. This configuration enables partner users to access cloud resources by using the same credentials as their local accounts, without giving them more access than they need. For more information about converting local guest accounts, see [Convert local guest accounts to Microsoft Entra B2B guest accounts](../architecture/10-secure-local-guest).

Note

See also [Invite internal users to B2B collaboration](invite-internal-users). With this feature, you can invite internal guest users to use B2B collaboration, regardless of whether you've synced their accounts from your on-premises directory to the cloud. Once the user accepts the invitation, they can use their own identities and credentials to sign in to the resources you want them to access. You won't need to maintain passwords or manage account lifecycles.

## Identify unique attributes for UserType

Before you enable synchronization of the UserType attribute, you must first decide how to derive the UserType attribute from on-premises Active Directory. In other words, what parameters in your on-premises environment are unique to your external collaborators? Determine a parameter that distinguishes these external collaborators from members of your own organization.

The two common approaches to defining the parameter are:

- Designate an unused on-premises Active Directory attribute (for example, extensionAttribute1) to use as the source attribute.
- Alternatively, derive the value for UserType attribute from other properties. For example, you want to synchronize all users as Guest if their on-premises Active Directory UserPrincipalName attribute ends with the domain *@partners.contoso.com*.

For detailed attribute requirements, see [Enable synchronization of UserType](../identity/hybrid/connect/how-to-connect-sync-change-the-configuration#enable-synchronization-of-usertype).

## Configure Microsoft Entra Connect to sync users to the cloud

After you identify the unique attribute, you can configure Microsoft Entra Connect to sync these users to the cloud, which creates a user account with UserType = Guest. From an authorization point of view, these users are indistinguishable from B2B users created through the Microsoft Entra B2B collaboration invitation process.

For implementation instructions, see [Enable synchronization of UserType](../identity/hybrid/connect/how-to-connect-sync-change-the-configuration#enable-synchronization-of-usertype).

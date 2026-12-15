---
source: https://learn.microsoft.com/entra/architecture/10-secure-local-guest
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "0pPTzPc7Izds+QdTyfcUeX6py6M="
last_modified: Sat, 05 Dec 2026 09:49:43 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/10-secure-local-guest
sha256: fe8a69d12f74f92dcc8fd2f91e8e23ea03470b32a64f50391c45ff331173f46a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Convert local guest accounts to Microsoft Entra B2B guest accounts - Microsoft Entra

With Microsoft Entra ID (Microsoft Entra B2B), external users collaborate with their identities. Although organizations can issue local usernames and passwords to external users, this approach isn't recommended. Microsoft Entra B2B has improved security, lower cost, and less complexity, compared to creating local accounts. In addition, if your organization issues local credentials that external users manage, you can use Microsoft Entra B2B instead. Use the guidance in this document to make the transition.

Learn more: [Plan a Microsoft Entra B2B collaboration deployment](secure-external-access-resources)

## Before you begin

This article is number 10 in a series of 10 articles. We recommend you review the articles in order. Go to the **Next steps** section to see the entire series.

## Identify external-facing applications

Before migrating local accounts to Microsoft Entra B2B, confirm the applications and workloads external users can access. For example, for applications hosted on-premises, validate the application is integrated with Microsoft Entra ID. On-premises applications are a good reason to create local accounts.

Learn more: [Grant B2B users in Microsoft Entra ID access to your on-premises applications](../external-id/hybrid-cloud-to-on-premises)

We recommend that external-facing applications have single sign-on (SSO) and provisioning integrated with Microsoft Entra ID for the best end user experience.

## Identify local guest accounts

Identify the accounts to be migrated to Microsoft Entra B2B. External identities in Active Directory are identifiable with an attribute-value pair. For example, making ExtensionAttribute15 = `External` for external users. If these users are set up with Microsoft Entra Connect Sync or Microsoft Entra Connect cloud sync, configure synced external users to have the `UserType` attributes set to `Guest`. If the users are set up as cloud-only accounts, you can modify user attributes. Primarily, identify users to convert to B2B.

## Map local guest accounts to external identities

Identify user identities or external emails. Confirm that the local account (v-lakshmi@contoso.com) is a user with the home identity and email address: lakshmi@fabrikam.com. To identify home identities:

- The external user's sponsor provides the information
- The external user provides the information
- Refer to an internal database, if the information is known and stored

After mapping external local accounts to identities, add external identities or email to the user.mail attribute on local accounts.

## End user communications

Notify external users about migration timing. Communicate expectations, for instance when external users must stop using a current password to enable authentication by home and corporate credentials. Communications can include email campaigns and announcements.

## Migrate local guest accounts to Microsoft Entra B2B

After local accounts have user.mail attributes populated with the external identity and email, convert local accounts to Microsoft Entra B2B by inviting the local account. You can use PowerShell or the Microsoft Graph API.

Learn more: [Invite internal users to B2B collaboration](../external-id/invite-internal-users)

## Post-migration considerations

After you verify external authentication is working, complete the transition:

- Transition external user local accounts to Microsoft Entra B2B and stop creating local accounts
    - Invite external users in Microsoft Entra ID
- Change or randomize local account passwords to phase out legacy authentication
    - This action ensures authentication and user lifecycle is connected to the external user home identity
    - For on-premises accounts, coordinate with your directory services team to disable local credentials.

Important

During conversion, both local and external credentials work simultaneously. This dual authentication period is necessary because external authentication isn't available until invitation acceptance.

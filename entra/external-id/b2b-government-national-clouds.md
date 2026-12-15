---
source: https://learn.microsoft.com/entra/external-id/b2b-government-national-clouds
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Q50CWzox5DmdpJ6WEs5qKpHPDBY="
last_modified: Sat, 05 Dec 2026 09:50:06 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/b2b-government-national-clouds
sha256: f5fd824c9c20c3c41e553d2c84bdf6476a56ae699269261af9ce870f55876e7e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra B2B in government and national clouds - Microsoft Entra External ID

Microsoft Azure [national clouds](../identity-platform/authentication-national-cloud) are physically isolated instances of Azure. B2B collaboration isn't enabled by default across national cloud boundaries, but you can use Microsoft cloud settings to establish mutual B2B collaboration between the following Microsoft Azure clouds:

- Microsoft Azure global cloud and Microsoft Azure Government
- Microsoft Azure global cloud and Microsoft Azure operated by 21Vianet

Organizations with multiple tenants across Microsoft clouds can use [cross-cloud synchronization](../identity/multi-tenant-organizations/cross-tenant-synchronization-overview) to automate creating, updating, and deleting B2B users.

## B2B collaboration across Microsoft clouds

To set up B2B collaboration between tenants in different clouds, both tenants need to configure their Microsoft cloud settings to enable collaboration with the other cloud. Then each tenant must configure inbound and outbound cross-tenant access with the tenant in the other cloud. For details, see [Microsoft cloud settings](cross-cloud-settings).

## B2B collaboration within the Microsoft Azure Government cloud

Within the Azure US Government cloud, B2B collaboration is enabled between tenants where:

- Both tenants are within Azure US Government cloud, *and*
- Both tenants support B2B collaboration.

Azure US Government tenants that support B2B collaboration can also collaborate with social users using:

- Microsoft accounts
- Google accounts
- Email one-time passcode accounts

If you invite a user outside of these groups (for example, if the user is in a tenant that isn't part of the Azure US Government cloud or doesn't yet support B2B collaboration), the invitation fails or the user can't redeem the invitation.

For Microsoft accounts, there are known limitations with accessing the Microsoft Entra admin center:

- Newly invited MSA guests are unable to redeem direct link invitations to the Microsoft Entra admin center
- Existing MSA guests are unable to sign in to the Microsoft Entra admin center.

For details about other limitations, see [Microsoft Entra ID P1 and P2 Variations](/en-us/azure/azure-government/compare-azure-government-global-azure#azure-active-directory-premium-p1-and-p2).

### How can I tell if B2B collaboration is available in my Azure US Government tenant?

To find out if your Azure US Government cloud tenant supports B2B collaboration, take the following steps:

1. In a browser, go to the following URL, substituting your tenant name for *&lt;tenantname&gt;*:

    `https://login.microsoftonline.com/<tenantname>/v2.0/.well-known/openid-configuration`
2. Find `"tenant_region_scope"` in the JSON response:

    - If `"tenant_region_scope":"USGOV”` appears, B2B is supported.
    - If `"tenant_region_scope":"USG"` appears, B2B isn't supported.

## B2B collaboration in Microsoft Azure operated by 21Vianet

Microsoft Azure operated by 21Vianet supports the following identity providers for B2B collaboration:

- Microsoft Entra ID
- SAML/WS-Fed

For more information about Microsoft Azure operated by 21Vianet, see [Service availability and roadmaps](/en-us/azure/china/concepts-service-availability).

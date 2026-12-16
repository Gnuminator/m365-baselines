---
source: https://learn.microsoft.com/defender-for-identity/manage-related-identities-accounts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "x9rORimd8H6j7a2LDdLs9dzcTWI="
last_modified: Sat, 05 Dec 2026 09:22:43 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/manage-related-identities-accounts
sha256: e0c710bbeb5080e01fcd4b1b68fcfb7c0225527b6beee89d59cc9b07d8ee4376
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage related identities and accounts in Microsoft Defender - Microsoft Defender for Identity

In enterprise environments, identities are often fragmented. A single user might have multiple accounts across systems, including personal, privileged, legacy, cloud-based, or orphaned accounts. These accounts can cover on-premises Active Directory, Microsoft Entra ID, or non-Microsoft identity providers such as Okta and Ping.

Fragmentation makes it difficult to maintain a unified view of identity across the organization. Manually linking or unlinking related accounts in Microsoft Defender for Identity helps you:

- Correlate identity components across different systems.
- Improve protection by creating a complete identity context.
- Support investigations and response actions with unified identity views.

You can correlate accounts in either of the following ways:

- **Manual correlation**: Link individual accounts to an identity by using the procedures in this article.
- **Rule-based correlation**: Use account correlation rules to automatically correlate accounts. In the Microsoft Defender portal, go to **Settings** &gt; **Identities** &gt; **Account Correlation Rules**. For details, see [Manage account correlation rules](custom-account-correlation-rules).

For example:

- **Personal and privileged accounts**: A user might have two accounts, one for everyday work and another with elevated permissions for administrative tasks. For example:
    - `rick.hofer@contoso.onmicrosoft.com` (regular account)
    - `rhofer@contoso.onmicrosoft.com` (privileged account)
- **Multiple domains**: Large organizations often manage several domains. Linking accounts across these domains provides full visibility into a user's activity. For example:
    - `chris@fabrikam.com`
    - `chris@contoso.com`
- **Personal and service accounts**: A user might have both a personal account and a service account they own or manage. Linking those accounts helps connect ownership and responsibility to the same identity. For example:
    - `valeria.barrios@contoso.com`
    - `backup.service@contoso.com`
- **Legacy accounts**: A user might still have an active account in a legacy system. Linking accounts ensures the legacy account is monitored and tied back to the correct identity. For example:
    - `gabriela.laureano@contoso.com`
    - `glaureano@contosolegacy.local`
- **Accounts in multiple services**: A user might have a Microsoft Entra ID account, an Okta account, and a Ping account. Manually linking these accounts to the user's identity creates a consolidated view that supports identity-centric protection and investigation.

Use the procedures in this article to manually link accounts to identities and to manually unlink unused, legacy, or orphaned accounts from identities in Defender.

Note

As Microsoft Defender moves toward a fully unified identity platform, some Defender for Cloud Apps data pipelines remain separate from the Identity inventory. Manual and policy-based identity correlations defined in the Identity inventory don't currently affect the following Defender for Cloud Apps features:

- Built-in detections
- UEBA (User and Entity Behavior Analytics)
- Scoped deployment
- Governance actions
- Defender for Cloud Apps policies
- Activity log
- Cloud discovery user enrichment and anonymization
- RBAC scoping

These Defender for Cloud Apps features continue to use the Cloud Application Accounts inventory.

## Prerequisites

Before you begin, ensure that you meet the following requirement:

- You must have [Unified role-based access control (URBAC)](/en-us/defender-for-identity/role-groups) roles: Global Administrator or Security Data (Manage).

## Manually link accounts to an identity in Defender

Use the following steps to manually link accounts to an identity in Defender.

1. In the Microsoft Defender portal at https://security.microsoft.com, go to **Assets** &gt; **Identities**. Or, to go directly to the **Identity Inventory** page, use https://security.microsoft.com/identity-inventory.

    [![Screenshot of the identity inventory page in the Microsoft Defender portal.](media/identity-inventory/identity-inventory-page.png)](media/identity-inventory/identity-inventory-page.png#lightbox)
2. On the **Identities** tab of the **Identity Inventory** page, select an identity from the list by clicking on the **Display name** value.
3. On the identity details page that opens, select the **Observed in organization** tab, and verify the **Accounts** tab is selected.

    [![Screenshot that shows the accounts observed in an organization.](media/link-unlink-account-to-identity/accounts-observed-in-organization.png)](media/link-unlink-account-to-identity/accounts-observed-in-organization.png#lightbox)
4. On the **Accounts** tab, select ![](media/link-accounts.png)**Link**.
5. The **Link accounts** wizard opens. On the **Select accounts** page, use the search box to find an account. You can search by:

    - Display name
    - User principal name (UPN)
    - Security identifier (SID)
    - Source provider account

    Select one account by selecting the check box next to the **Display name** column, and then select **Next**.

    [![Screenshot that shows a list of accounts that you can link. ](media/link-unlink-account-to-identity/select-accounts.png)](media/link-unlink-account-to-identity/select-accounts.png#lightbox)
6. On the **Enter justification** page, enter a short explanation why you're linking these accounts. A valid explanation includes:

    - Up to 50 characters.
    - Letters, numbers, spaces, `@`, or `_`.

    Select **Next**.

    [![Screenshot that shows where to enter the justification for why you're linking the accounts.](media/link-unlink-account-to-identity/enter-justification.png)](media/link-unlink-account-to-identity/enter-justification.png#lightbox)
7. On the **Review and finish** page, review the information, and select **Back** to make changes. When you're finished, select **Submit**.

    [![Screenshot that shows the review of the selected accounts and the justification.](media/link-unlink-account-to-identity/review-and-finish.png)](media/link-unlink-account-to-identity/review-and-finish.png#lightbox)

    After the account is successfully linked, select **Done**

## Manually unlink legacy, orphaned, or unused accounts from an identity in Defender

Use the following steps to manually unlink legacy, orphaned, or unused accounts from an identity.

1. On the **Identities** tab of the **Identity Inventory** page at https://security.microsoft.com/identity-inventory, select an **Identity** from the list by clicking on the **Display name** value.
2. On the identity details page that opens, select the **Observed in organization** tab, and verify the **Accounts** tab is selected.
3. On the **Accounts** tab, select the account you want to unlink from the identity by selecting the check box next to the **Display name** column, and then select ![](media/unlink-accounts.png)**Unlink**.
4. In the **Unlink accounts from ...** confirmation dialog that opens, read the information, and then select **Unlink accounts**.

## What to expect after linking or unlinking an identity account in Defender

After you link or unlink an account, the following changes occur:

- The selected accounts are linked or unlinked immediately.
- The system updates the identity context and refreshes the account list.

---
source: https://learn.microsoft.com/exchange/hybrid-deployment/move-mailboxes
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "8mQmD2XvcKlY+JK1EeOmpjOdnOc="
last_modified: Wed, 09 Dec 2026 21:53:59 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/hybrid-deployment/move-mailboxes
sha256: 18c19bbdb9c3150f2490e02ee9f00f50a92c67a4efd76fd4f03921072dd6148d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Move mailboxes between on-premises and Exchange Online organizations in hybrid deployments

With an Exchange-based hybrid deployment, you can choose to either move on-premises Exchange mailboxes to the Exchange Online organization or move Exchange Online mailboxes to the Exchange organization. When you move mailboxes between the on-premises and Exchange Online organizations, you use migration batches to perform the remote mailbox move request. This approach allows you to move existing mailboxes instead of creating new user mailboxes and importing user information. This approach is different than migrating user mailboxes from an on-premises Exchange organization to Exchange Online as part of a complete Exchange migration to the cloud. The mailbox moves discussed in this article are part of administrative Exchange management in a longer-term coexistence relationship between on-premises Exchange and Exchange Online organizations.

For more information about migrating mailboxes from on-premises Exchange organizations to Exchange Online organizations, see [Ways to migrate multiple email accounts to Microsoft 365 or Office 365](../mailbox-migration/mailbox-migration).

Important

You must have configured a hybrid deployment between your on-premises and Exchange Online organizations to complete the "mailbox moves" procedures in this topic. For more information about hybrid deployments, see [Exchange Server Hybrid Deployments](../exchange-hybrid).

Important

Before you move Unified Messaging (UM)-enabled mailboxes to Exchange Online, you need to make sure that on-premises Skype for Business 2015, Skype for Business Online, and Exchange Online, all meet the requirements specified in [Hybrid deployment prerequisites](../hybrid-deployment-prerequisites). For information on how to map your on-premises UM mailbox policies to policies in Exchange Online, see [Set-UMMailboxPolicy](/en-us/powershell/module/exchangepowershell/set-ummailboxpolicy).

## What do you need to know before you begin?

- Estimated time to complete: 10 minutes to configure the migration batch, but total time to complete the migration depends on the number of mailboxes included in each migration batch.
- You need to be assigned permissions before you can perform this procedure (or procedures). For information on what permissions you need, see the "Mailbox Move and Migration Permissions" section in the [Recipients permissions](../permissions/feature-permissions/recipient-permissions) article.
- Hybrid deployment is configured between your on-premises and Exchange Online organizations.
- If you're running Exchange 2013, make sure the Mailbox Replication Proxy Service (MRSProxy) is enabled on your on-premises Exchange 2013 Client Access servers.
- For information about keyboard shortcuts that may apply to the procedures in this article, see [Keyboard shortcuts for the Exchange admin center](../accessibility/keyboard-shortcuts-in-admin-center).
- The Microsoft 365 or Office 365 Exchange license must be assigned only after the migration is complete. You then have 30 days to assign the license.

Tip

Having problems? Ask for help in the Exchange Hybrid forum at [Exchange | Hybrid management](/en-us/answers/tags/377/office-exchange-hybrid-management).

## Enable MRSProxy Service

If the MRSProxy service isn't already enabled for your on-premises Exchange servers, you must enable it manually. For information on how to enable the MRSProxy service manually, see [Enable the MRS Proxy endpoint in Exchange Server](../architecture/mailbox-servers/mrs-proxy-endpoint#enable-the-mrs-proxy-endpoint-in-exchange-server).

## Create a migration endpoint

The next step after enabling the MRSProxy Service is "creating a migration endpoint." For information on how to create migration endpoints, see [Creation of migration endpoints](create-migration-endpoint#creation-of-migration-endpoints).

## Use the EAC to move mailboxes

You can use the **Remote move migration** option under the **Select the migration type** drop-down list on the **Select the migration type** page in the EAC portal to move mailboxes between on-premises organizations and Exchange Online organizations. For information on how to move mailboxes, see [Use the EAC to move mailboxes](move-mailboxes-using-eac#use-the-eac-to-move-mailboxes).

Note

You can also use PowerShell to move mailboxes. For more information, see [Use PowerShell to move mailboxes](move-mailboxes-using-powershell#use-powershell-to-move-mailboxes).

## Remove completed migration batches

After the "mailbox moves" process has been completed, we recommend removing the completed migration batches to minimize the likelihood of errors if the same users are moved again. For more information, see [Remove completed migration batches](remove-completed-migration-batches#remove-completed-migration-batches).

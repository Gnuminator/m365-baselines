---
source: https://learn.microsoft.com/exchange/hybrid-deployment/set-up-delegated-mailbox-permissions
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "lHkBhZJky0HKpzogxl6sKaLO2Ok="
last_modified: Wed, 09 Dec 2026 22:38:59 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/hybrid-deployment/set-up-delegated-mailbox-permissions
sha256: b4d92a460d6973aa9a9614db51326557a7644481adb73116caf6c0c3327a56f3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Exchange to support delegated mailbox permissions in a hybrid deployment

Delegated mailbox permissions enable someone to manage some part of another user's mailbox. A common example of this scenario is an administrative assistant who needs to manage an executive's mailbox and calendar. Hybrid deployments between an on-premises Exchange organization and Microsoft 365 or Office 365 support the **Full Access** and **Send on Behalf** delegated mailbox permissions. However, depending on the version of Exchange in your on-premises organization, you might need extra configuration to use delegated mailbox permissions in a hybrid deployment. For example:

- **Exchange 2019**: Extra configuration is required.
- **Exchange 2016**: Extra configuration is required.
- **Exchange 2013**: A supported Exchange 2013 Cumulative Update (CU) and extra configuration is required.
- **Exchange 2010**: Not supported anymore.

For more information about the specific requirements to support delegated mailbox permissions in a hybrid deployment, take a look at [Permissions in Exchange hybrid deployments](../permissions).

The following sections step you through the configuration of Exchange 2013, Exchange 2016 and Exchange 2019 on-premises deployments to enable support for delegated mailbox permissions. Before you follow these steps, you need to make sure you're on the latest Exchange 2013/2016/2019 CU. For more information, see [Hybrid deployment prerequisites](../hybrid-deployment-prerequisites).

## Exchange 2013, Exchange 2016 And Exchange 2019

The following table describes the requirements to enable support for delegated mailbox permissions based on the environment when you moved mailboxes to the cloud:

| Exchange Server version | ACLable object synchronization enabled or disabled | Action required |
| --- | --- | --- |
| Exchange 2013 CU9 or earlier | n/a | Manually configure each mailbox to support Access Control Lists (ACLs) |
| Exchange 2013 CU10 or later | Disabled | Enable ACLable object synchronization at the organization level  Manually enable ACLs on each mailbox moved to the cloud before ACLable object synchronization was enabled at the organization level.  No extra configuration is needed for mailboxes moved to the cloud after ACLable object synchronization is enabled at the organization level. |
| Exchange 2013 CU10 or later | Enabled | No extra configuration is needed. |
| Exchange 2016 | Disabled | Enable ACLable object synchronization at the organization level  Manually enable ACLs on each mailbox moved to the cloud before ACLable object synchronization was enabled at the organization level.  No extra configuration is needed for mailboxes moved to the cloud after ACLable object synchronization is enabled at the organization level. |
| Exchange 2016 | Enabled | No extra configuration is needed. |
| Exchange 2019 | Disabled | Enable ACLable object synchronization at the organization level  Manually enable ACLs on each mailbox moved to the cloud before ACLable object synchronization was enabled at the organization level.  No extra configuration is needed for mailboxes moved to the cloud after ACLable object synchronization is enabled at the organization level. |
| Exchange 2019 | Enabled | No extra configuration is needed. |

### Enable ACLable object synchronization

To enable ACLable object synchronization at the organization level, do the following.

1. Install the latest version of Microsoft Entra Connect (Microsoft Entra Connect) on all of your Microsoft Entra Connect servers. This is needed to allow Microsoft Entra Connect to synchronize the attributes needed to support hybrid permissions. You can download Microsoft Entra Connect from [Microsoft Entra Connect](https://www.microsoft.com/download/details.aspx?id=47594).
2. Open the Exchange Management Shell on an Exchange 2013 or Exchange 2016 or Exchange 2019 server running the latest available CU, or the immediately previous CU.
3. Run the following command.

    ```PowerShell
    Set-OrganizationConfig -ACLableSyncedObjectEnabled $True
    ```

After you do this step, any mailboxes that you move to the cloud will be properly configured to support delegated mailbox permissions. If mailboxes were moved to the cloud before completing these steps, you need to manually enable ACLs on those mailboxes using the steps in Enable ACLs on remote mailboxes.

Important

ACLs aren't enabled on remote mailboxes created in the cloud. If you create a remote mailbox in the cloud via on-premises Exchange, you need to use the ACLableSyncedObjectEnabled parameter when running New-RemoteMailbox or Enable-RemoteMailbox.

### Enable ACLs on remote mailboxes

To enable ACLs on mailboxes moved to the cloud before ACLable object synchronization was enabled at the organization level, do the following.

1. Open the Exchange Management Shell on an Exchange 2013 or Exchange 2016 or Exchange 2019 server running the latest available CU, or the immediately previous CU.
2. To enable ACLs on a single mailbox, run the following command:

    ```PowerShell
    Set-RemoteMailbox <UserMailbox's Identity> -ACLableSyncedObjectEnabled
    ```
3. To enable ACLs on all mailboxes moved to the cloud, run the following command:

    ```PowerShell
    Get-RemoteMailbox -ResultSize unlimited | Set-RemoteMailbox -ACLableSyncedObjectEnabled
    ```
4. To verify that the mailboxes have been successfully updated, run the following command:

    ```PowerShell
    Get-RemoteMailbox -ResultSize unlimited | Format-Table DistinguishedName,msExchRecipientDisplayType -AutoSize
    ```

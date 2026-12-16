---
source: https://learn.microsoft.com/exchange/mail-flow-best-practices/manage-accepted-domains/manage-accepted-domains
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "kxicNEW9dEV9ZCnRJd4d/xzLpIQ="
last_modified: Wed, 09 Dec 2026 21:40:44 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/manage-accepted-domains/manage-accepted-domains
sha256: f2a1c6809dfe484d063778d4e750ad8e8481643dc2f0c8de08f35866a8f83c51
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage accepted domains in Exchange Online

When you add your domain to Microsoft 365 or Office 365, it's called an accepted domain. This functionality of an accepted domain means that users in this domain can send and receive mail. For more information on how to add your domain to Microsoft 365 or Office 365 using the Microsoft 365 admin center, see [Add a domain to Microsoft 365 or Office 365](/en-us/microsoft-365/admin/setup/add-domain).

After you add your domain using the Microsoft 365 admin center, you can use the Exchange admin center (EAC) to view your accepted domains and configure the domain type.

There are two types of accepted domains in Exchange Online:

- **Authoritative**: Email is delivered to email addresses that are listed for recipients in Microsoft 365 or Office 365 for this domain. Emails for unknown recipients are rejected.

    - If you just added your domain to Microsoft 365 or Office 365 and you select this option, it's critical that you add your recipients to Microsoft 365 or Office 365 before setting up mail to flow through the service.
    - Typically, you use this option when all the email recipients in your domain are using Microsoft 365 or Office 365. You can also use it if some recipients exist on your own email servers. However, if recipients exist on your own email servers, you must add your recipients to this Microsoft 365 or Office 365 domain in order to make sure that mail is delivered as expected. For more information about how to manage your recipients, see [Manage mail users in Exchange Online](../../recipients-in-exchange-online/manage-mail-users).
    - Setting this option enables Directory-Based Edge Blocking (DBEB), which rejects messages for invalid recipients at the service network perimeter. For more information about configuring DBEB during a migration, see [Use Directory-Based Edge Blocking to reject messages sent to invalid recipients](../use-directory-based-edge-blocking).
- **Internal relay (also known as non-authoritative)**: Recipients for this domain can be in Microsoft 365 or Office 365 or your own email servers. Email is delivered to known recipients in Office 365 or is relayed to your own email server if the recipients aren't known to Microsoft 365 or Office 365.

    - **You should not select this option if all of the recipients for this domain are in Microsoft 365 or Office 365.**
    - If you select this option, you must create a connector for mail flow from Microsoft 365 or Office 365 to your on-premises email server; otherwise recipients on the domain who are not hosted in Microsoft 365 or Office 365 won't be able to receive mail on your own email servers. For more information about setting up connectors, see [Set up connectors to route mail between Microsoft 365 or Office 365 and your own email servers](../use-connectors-to-configure-mail-flow/set-up-connectors-to-route-mail).
    - This option is required if you enable the subdomain routing option on a domain in order to let email pass through the service and be delivered to any subdomains of your accepted domains. For more information, see [Enable mail flow for subdomains in Exchange Online](enable-mail-flow-for-subdomains).

## What do you need to know before you begin?

- Estimated time to complete: 10 minutes.
- You need permissions before you can perform this procedure or procedures. To see what permissions you need, see the "Domains" entry in the [Feature permissions in Exchange Online](../../permissions-exo/feature-permissions) topic.
- To open the Exchange admin center (EAC), see [Exchange admin center in Exchange Online](../../exchange-admin-center). To connect to Exchange Online PowerShell, see [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).
- For information about keyboard shortcuts that may apply to the procedures in this topic, see [Keyboard shortcuts for the Exchange admin center](../../accessibility/keyboard-shortcuts-in-admin-center).

Tip

Having problems? Ask for help in the Exchange Online forum at [Exchange Online](/en-us/answers/tags/11/office-exchange-online).

## View accepted domains

### Use Exchange admin center (EAC) to view accepted domains

1. Navigate to **Mail flow** &gt; **Accepted domains**. The **Accepted domains** screen appears.
2. Click the **Name**, **Accepted Domain**, or **Domain Type** column heading to sort alphabetically in ascending or descending order. By default, accepted domains are sorted alphabetically by name in ascending order.

![The screen on which the column heading values are displayed in ascending order.](../../exchangeonline/media/accepted-domains-ascending-detail.png)

## Configure the domain type

After you add a domain to your Exchange Online organization in the Microsoft 365 admin center, you can configure the domain type.

### Use the EAC to set the domain type

1. Navigate to **Mail flow** &gt; **Accepted domains**. The **Accepted domains** screen appears.
2. Select an accepted domain and click it. The accepted domain's details screen appears.
3. Under the **This accepted domain is** section, select the domain type. The possible values are **Authoritative** and **Internal relay**.

    - If you select **Authoritative**, you must confirm that you want to enable Directory-Based Edge Blocking.
    - If you select **Internal Relay**, you can enable the match-subdomains to enable mail flow to all subdomains. For more information, see [Enable mail flow for subdomains in Exchange Online](enable-mail-flow-for-subdomains).
4. Click **Save**.

### Use the EAC to change the domain type

This section describes the procedure to change an accepted domain's type from **Internal relay** to **Authoritative**.

1. Navigate to **Mail flow** &gt; **Accepted domains**. The **Accepted domains** screen appears.
2. Select the accepted domain that has **Internal relay** as its type. The accepted domain's details screen appears.
3. Under the **This accepted domain is** section, select **Authoritative**.
4. Select **Save**.

    Important

    The **Save** button is displayed for the admins only when they have the specific permissions required to change the type for an accepted (or even remote) domain. Hence, it's important for admins to ensure that they have the permissions needed to change the accepted domain's type, prior to implementing the steps in this section. For more information on the permissions required to change the domain type, contact your administrator.

The resultant screen displays the **Accepted domain updated successfully** notification message. This message notifies that the Accepted domain's type has been changed from **Internal relay** to **Authoritative**.

### Use Exchange Online PowerShell to view accepted domains

To view summary information about all accepted domains, run the following command:

```powershell
Get-AcceptedDomain
```

To view details about a specific accepted domain, use the following syntax.

```powershell
Get-AcceptedDomain -Identity <Name> | Format-List
```

This example shows details about the accepted domain named contoso.com.

```powershell
Get-AcceptedDomain -Identity contoso.com | Format-List
```

### Use Exchange Online PowerShell to change the domain type

To configure the domain type, use the following syntax:

```powershell
Set-AcceptedDomain -Identity <Name> -DomainType <Authoritative | InternalRelay>
```

This example configures the accepted domain named contoso.com as an internal relay domain.

```powershell
Set-AcceptedDomain -Identity contoso.com -DomainType InternalRelay
```

For detailed syntax and parameter information, see [Set-AcceptedDomain](/en-us/powershell/module/exchangepowershell/set-accepteddomain).

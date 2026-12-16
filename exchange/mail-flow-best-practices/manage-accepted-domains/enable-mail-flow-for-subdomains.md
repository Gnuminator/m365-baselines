---
source: https://learn.microsoft.com/exchange/mail-flow-best-practices/manage-accepted-domains/enable-mail-flow-for-subdomains
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "cZrGKbNLD/5O0B6+BD1eULBdpK4="
last_modified: Wed, 09 Dec 2026 21:53:00 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/manage-accepted-domains/enable-mail-flow-for-subdomains
sha256: 3976b93a0c94df97566890424f19d3f83db1b11d86e0582b1b792bc07790dbd4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable mail flow for subdomains in Exchange Online

If you have a hybrid environment, with mailboxes hosted both in Exchange Online and on-premises Exchange, and you have subdomains of the accepted domains that only exist in your on-premises environment, you can enable email flow to and from these on-premises subdomains. For example, if you have an accepted domain called Contoso.com, and you enable match subdomains, users can send email to, or receive email from all subdomains of Contoso.com that exist in your on-premises environment, such as marketing.contoso.com and nwregion.contoso.com. In Microsoft Forefront Online Protection for Exchange (FOPE), this feature was called *catch-all domains*.

Important

- If you have a limited number of subdomains, and know all the subdomain names, we recommend setting up each subdomain as an accepted domain in the Microsoft 365 admin center, instead of using the procedures in this topic. By setting up each subdomain separately, you can have finer control over mail flow and can include unique mail flow rules (also known transport rules) for each subdomain. For more information about adding a domain in the Microsoft 365 admin center, see [Add a domain to Microsoft 365](/en-us/microsoft-365/admin/setup/add-domain).
- In order to enable match subdomains, an accepted domain must be set up as an internal relay domain. For information about setting the domain type to internal relay, see [Manage accepted domains in Exchange Online](manage-accepted-domains).
- In order to send email to public folders within your Exchange Online environment, you need to set the domain type to internal relay if the domain contains recipient addresses assigned to public folders. Directory-Based Edge Blocking cannot be used for public folders.
- After you enable match subdomains, in order for the service to deliver mail for all subdomains to your organization's email server (outside Microsoft 365 or Office 365), you must also change the connector that is used for transmitting messages from Office 365 to your organization's email server. For instructions, see Use the EAC to add the domain to the connector used for transmitting messages from Office 365 to your organization's email server.

## What do you need to know before you begin?

- Estimated time to complete: 5 minutes
- You need permissions before you can perform this procedure or procedures. To see what permissions you need, see the "Domains" entry in the [Feature permissions in Exchange Online](../../permissions-exo/feature-permissions) topic.
- To open the Exchange admin center (EAC), see [Exchange admin center in Exchange Online](../../exchange-admin-center). To connect to Exchange Online PowerShell, see [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).
- For information about keyboard shortcuts that may apply to the procedures in this topic, see [Keyboard shortcuts for the Exchange admin center](../../accessibility/keyboard-shortcuts-in-admin-center).

Tip

Having problems? Ask for help in the Exchange Online forum at [Exchange Online](/en-us/answers/tags/11/office-exchange-online).

## Use the Exchange admin center (EAC) to set up match subdomains on a domain

### Set up match subdomains in EAC

1. Navigate to **Mail Flow** &gt; **Accepted domains**. The **Accepted domains** screen appears.

    ![The screen displaying accepted domains.](../../exchangeonline/media/accepted-domains.png)
2. Select an accepted domain and click it. The accepted domain's details screen appears.
3. Verify that **Internal Relay** is selected. If **Authoritative** is selected, change it to **Internal Relay**.

    ![The screen on which the INTERNAL RELAY option is chosen.](../../exchangeonline/media/setting-internal-relay.png)
4. Check the check box for **Accept mail for all subdomains**.

    ![The screen on which the user configures acceptance of emails from all subdomains.](../../exchangeonline/media/setting-email-acceptance-for-all-subdomains.png)
5. Click **Save**.

The accepted domain is updated successfully.

## Use the EAC to add the domain to the connector used for transmitting messages from Office 365 to your organization's email server

### Add the domain connector in EAC

1. Navigate to **Mail Flow** &gt; **Connectors**.
2. Select a connector that is used for transmitting messages from Office 365 to your organization's email server.
3. Click the connector. The connector properties screen appears.
4. In the connector properties screen that appears, under **Use of connector**, click **Edit use**.
5. In the **Use of connector** screen that appears, select **Only when email messages are sent to these domains**.

    ![The option on the New EAC screen to choose when the connector can be used.](../../exchangeonline/media/determining-timing-of-connector-new-eac.png)
6. In the text box, enter the name of the domain to which you want to apply the connector. For example, **\*.contoso.com**.
7. Click **+**.
8. Click **Next**.
9. In the **Validation email** screen that appears, In the text box, enter the email of an active mailbox on your organization's server.
10. Once the validation process is completed, click **Save**.

## Use Exchange Online PowerShell to set up match-subdomains on a domain

To add the match subdomains to a domain that is set up as an internal relay, use this syntax:

```powershell
Set-AcceptedDomain -Identity <Domain Name> -MatchSubdomains $true
```

This example sets up match subdomains for the contoso.com domain.

```powershell
Set-AcceptedDomain -Identity contoso.com -MatchSubdomains $true
```

For detailed syntax and parameter information, see [Set-AcceptedDomain](/en-us/powershell/module/exchangepowershell/set-accepteddomain).

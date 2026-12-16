---
source: https://learn.microsoft.com/purview/ome-sensitive-info-types
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ydlaxCAiOH2Y5pBEck5+5NgA864="
last_modified: Wed, 09 Dec 2026 06:50:16 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/ome-sensitive-info-types
sha256: 2e4010187b9db2581995c5d9c80385e991c5e1b1bd1d0c60b6fd970fbd19f66b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a sensitive information type policy using Microsoft Purview Message Encryption

>
> *[Microsoft Purview service description](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description)*

You can use either Exchange mail flow rules or Microsoft Purview Data Loss Prevention (DLP) to create a sensitive information type policy with Microsoft Purview Message Encryption. To create an Exchange mail flow rule, you can use either the [Exchange admin center (EAC)](https://go.microsoft.com/fwlink/p/?linkid=2059104) or Exchange PowerShell.

Important

Microsoft recommends that you use roles with the fewest permissions. Minimizing the number of users with the Global Administrator role helps improve security for your organization. Learn more about Microsoft Purview [roles and permissions](purview-permissions).

## To create the policy by using mail flow rules in the EAC

Sign in to the [Exchange admin center](https://go.microsoft.com/fwlink/p/?linkid=2059104) and go to **Mail flow** &gt; **Rules**. On the Rules page, create a rule that applies Message Encryption. You can create a rule based on conditions such as the presence of certain keywords or sensitive information types in the message or attachment.

### To create the policy by using mail flow rules in Exchange PowerShell

Use a work or school account that has sufficient permissions in your organization, such as Compliance Administrator, connect to Exchange Online PowerShell. For instructions, see [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell). Use the `Set-IRMConfiguration` and `New-TransportRule` cmdlets to create the policy.

## Example mail flow rule created with Exchange PowerShell

Run the following commands in PowerShell to create an Exchange mail flow rule that automatically encrypts emails sent outside your organization with the encrypt-only option if the emails or their attachments contain the following sensitive information types:

- ABA routing number
- Credit card number
- Drug Enforcement Agency (DEA) number
- U.S. or U.K. passport number
- U.S. bank account number
- U.S. Individual Taxpayer Identification Number (ITIN)
- U.S. Social Security Number (SSN)

```powershell
Set-IRMConfiguration -DecryptAttachmentForEncryptOnly $true
New-TransportRule -Name "Encrypt outbound sensitive emails (out of box rule)" -SentToScope  NotInOrganization  -ApplyRightsProtectionTemplate "Encrypt" -MessageContainsDataClassifications @(@{Name="ABA Routing Number"; minCount="1"},@{Name="Credit Card Number"; minCount="1"},@{Name="Drug Enforcement Agency (DEA) Number"; minCount="1"},@{Name="U.S. / U.K. Passport Number"; minCount="1"},@{Name="U.S. Bank Account Number"; minCount="1"},@{Name="U.S. Individual Taxpayer Identification Number (ITIN)"; minCount="1"},@{Name="U.S. Social Security Number (SSN)"; minCount="1"}) -SenderNotificationType "NotifyOnly"
```

For cmdlet syntax and parameter details, see [Set-IRMConfiguration](/en-us/powershell/module/exchange/set-irmconfiguration) and [New-TransportRule](/en-us/powershell/module/exchange/new-transportrule).

## How recipients access attachments

After Microsoft encrypts a message, recipients have unrestricted access to attachments when they access and open their encrypted email.

## To prepare for automatic encryption of outbound sensitive emails

You may want to update any applicable end-user documentation and training materials to prepare people in your organization for the automatic encryption of outbound messages containing sensitive information. Share these message encryption resources with your users as appropriate:

- [Send, view, and reply to encrypted messages in Outlook for PC](https://support.microsoft.com/office/send-view-and-reply-to-encrypted-messages-in-outlook-for-pc-eaa43495-9bbb-4fca-922a-df90dee51980)
- [Microsoft 365 Essentials Video: Message Encryption](https://youtu.be/CQR0cG_iEUc)

## View these changes in the audit log

Microsoft 365 audits the creation of the mail flow rule and makes the audit record available to administrators. The operation is 'New-TransportRule' and a snippet of a sample audit entry from the Audit Log Search in the Microsoft Purview portal is as follows:

```text
*{"CreationTime":"2018-11-28T23:35:01","Id":"a1b2c3d4-daa0-4c4f-a019-03a1234a1b0c","Operation":"New-TransportRule","OrganizationId":"123456-221d-12345 ","RecordType":1,"ResultStatus":"True","UserKey":"Microsoft Operator","UserType":3,"Version":1,"Workload":"Exchange","ClientIP":"123.456.147.68:17584","ObjectId":"","UserId":"Microsoft Operator","ExternalAccess":true,"OrganizationName":"contoso.onmicrosoft.com","OriginatingServer":"CY4PR13MBXXXX (15.20.1382.008)","Parameters": {"Name":"Organization","Value":"123456-221d-12346"{"Name":"ApplyRightsProtectionTemplate","Value":"Encrypt"},{"Name":"Name","Value":"Encrypt outbound sensitive emails (out of box rule)"},{"Name":"MessageContainsDataClassifications"...etc.*
```

## To disable or customize the sensitive information types policy

Once you've created the Exchange mail flow rule, you can [disable or edit the rule](/en-us/exchange/security-and-compliance/mail-flow-rules/manage-mail-flow-rules#enable-or-disable-a-mail-flow-rule) by going to **Mail flow** &gt; **Rules** in the [Exchange admin center](https://go.microsoft.com/fwlink/p/?linkid=2059104) and disabling the rule "*Encrypt outbound sensitive emails (out of box rule)*".

---
source: https://learn.microsoft.com/previous-versions/microsoft-365/solutions/choose-domain-to-create-groups
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "4PgSPqEdef61+mTTlZLXHoXRdtw="
last_modified: Fri, 04 Dec 2026 02:40:52 GMT
learn_updated_at: 2026-03-13T21:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/microsoft-365/solutions/choose-domain-to-create-groups
sha256: c38ac755cc68574de90515880406e5c11b5bb75c4057b1866966f42538b6b2d6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Choose the domain to use when creating Microsoft 365 groups

Some organizations use separate email domains to segment different parts of their businesses. You can specify which domain should be used when your users create Microsoft 365 groups.

If your organization needs users to create their groups in domains other than the default accepted domain of your business, you can allow this configuration by setting up email address policies (EAPs) using PowerShell.

Before you can run the PowerShell cmdlets, download and install a module that lets you talk to your organization. Check out [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).

## Example scenarios

Let's say your business's main domain is `Contoso.com`. But your organization's default accepted domain is `service.contoso.com`. This means that groups are created in `service.contoso.com` (for example, `jimsteam@service.contoso.com`).

Let's say you also have subdomains configured in your organization. You want groups to be created in these domains, too:

- `students.contoso.com` for students
- `faculty.contoso.com` for faculty members

The following two scenarios explain how you would accomplish this configuration.

Note

When you have multiple EAPs, they're evaluated in the order of priority. A value of 1 means the highest priority. Once an EAP matches, no further EAP is evaluated and addresses that gets stamped on the group are as per the matched EAP. &gt; If no EAPs match the specified criteria, then the group gets provisioned in the organization's default accepted domain. Check out [Manage accepted domains in Exchange Online](/en-us/exchange/mail-flow-best-practices/manage-accepted-domains/manage-accepted-domains) for details on how to add an accepted domain.

### Scenario 1

The following example shows you how to provision all Microsoft 365 groups in your organization in the `groups.contoso.com` domain.

```
New-EmailAddressPolicy -Name Groups -IncludeUnifiedGroupRecipients -EnabledEmailAddressTemplates "SMTP:@groups.contoso.com" -Priority 1
```

### Scenario 2

Let's say you want to control what subdomains Microsoft 365 groups are created in. You want:

- Groups created by students (users who have **Department** set to **Students**) in the `students.groups.contoso.com` domain. Use this command:

    ```
    New-EmailAddressPolicy -Name StudentsGroups -IncludeUnifiedGroupRecipients -EnabledEmailAddressTemplates "SMTP:@students.groups.contoso.com","smtp:@groups.contoso.com" -ManagedByFilter {Department -eq 'Students'} -Priority 1
    ```
- Groups created by faculty members (users who have **Department** set to **Faculty** or email address contains `faculty.contoso.com`) in the `faculty.groups.contoso.com` domain. Use this command:

    ```
    New-EmailAddressPolicy -Name FacultyGroups -IncludeUnifiedGroupRecipients -EnabledEmailAddressTemplates "SMTP:@faculty.groups.contoso.com","smtp:@groups.contoso.com" -ManagedByFilter {Department -eq 'Faculty' -or EmailAddresses -like "*faculty.contoso.com*"} -Priority 2
    ```
- Groups created by anyone else are created in the `groups.contoso.com` domain. Use this command:

    ```
    New-EmailAddressPolicy -Name OtherGroups -IncludeUnifiedGroupRecipients -EnabledPrimarySMTPAddressTemplate "SMTP:@groups.contoso.com" -Priority 3
    ```

Note

This scenario doesn't work when the MX record points to third-party spam filtering.

## Change email address policies

To change the priority or email address templates for an existing EAP, use the `Set-EmailAddressPolicy` cmdlet.

```
Set-EmailAddressPolicy -Name StudentsGroups -EnabledEmailAddressTemplates "SMTP:@students.groups.contoso.com","smtp:@groups.contoso.com", "smtp:@students.contoso.com"
```

Changing an EAP has no impact on the groups that have already been provisioned.

## Delete email address policies

To delete an EAP, use the `Remove-EmailAddressPolicy` cmdlet.

```
Remove-EmailAddressPolicy -Identity StudentsGroups
```

Changing an EAP has no impact on the groups that have already been provisioned.

## Hybrid requirements

If your organization is configured in a hybrid scenario, check out [Configure Microsoft 365 groups with on-premises Exchange hybrid](/en-us/exchange/hybrid-deployment/set-up-microsoft-365-groups) to make sure your organization meets the requirements for creating Microsoft 365 groups.

## Additional info about using email address policies groups:

There are a few more things to know:

- How fast groups are created depends on the number of EAPs configured in your organization.
- Admins and users can also modify domains when they create groups.
- Group of users is determined using the standard queries (User properties) that are already available. Check out [Filterable properties for the -RecipientFilter parameter](/en-us/powershell/exchange/recipientfilter-properties) for supported filterable properties.
- If you don't configure any EAPs for groups, then the default accepted domain is selected for group creation.
- If you remove an accepted domain, you should update the EAPs first, otherwise, group provisioning will be impacted.
- A maximum limit of 100 email address policies can be configured for an organization.

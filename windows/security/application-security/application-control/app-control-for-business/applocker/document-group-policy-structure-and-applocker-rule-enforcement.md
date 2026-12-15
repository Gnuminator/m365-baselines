---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/document-group-policy-structure-and-applocker-rule-enforcement
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Zk4ZhA+78ykpKn5A9SPAPwH2ShA="
last_modified: Sat, 05 Dec 2026 09:01:01 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/document-group-policy-structure-and-applocker-rule-enforcement
sha256: b59c9af596b5492f2ba9a2690bed28bc41400ad3b963e7a8247f802d3a6d11e3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Document Group Policy structure & AppLocker rule enforcement

This planning article describes what you should include in your plan when you use AppLocker.

## Record your findings

To complete this AppLocker planning document, you should first complete the following steps:

1. [Determine your application control objectives](../appcontrol-and-applocker-overview)
2. [Create a list of apps deployed to each business group](create-list-of-applications-deployed-to-each-business-group)
3. [Select the types of rules to create](select-types-of-rules-to-create)
4. [Determine the Group Policy structure and rule enforcement](determine-group-policy-structure-and-rule-enforcement)

After you determine how to structure your Group Policy Objects (GPOs) for AppLocker policies, you should record your findings. You can use the following table to determine how many GPOs to create (or edit) and which objects they're linked to. If you decide to create custom rules to allow system files to run, note the high-level rule configuration in the **Use default rule or define new rule condition** column.

The following table includes the sample data that was collected when you determined your enforcement settings and the GPO structure for your AppLocker policies.

| Business group | Organizational unit | Implement AppLocker? | Apps | Installation path | Use default rule or define new rule condition | Allow or deny | GPO name |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Bank Tellers | Teller-East and Teller-West | Yes | Teller Software | C:\Program Files\Woodgrove\Teller.exe | File is signed; create a publisher condition | Allow | Tellers-AppLockerTellerRules |
|  |  |  | Windows files | C:\Windows | Create a path exception to the default rule to exclude \Windows\Temp | Allow |  |
| Human Resources | HR-All | Yes | Check Payout | C:\Program Files\Woodgrove\HR\Checkcut.exe | File is signed; create a publisher condition | Allow | HR-AppLockerHRRules |
|  |  |  | Time Sheet Organizer | C:\Program Files\Woodgrove\HR\Timesheet.exe | File isn't signed; create a file hash condition | Allow |  |
|  |  |  | Internet Explorer 7 | C:\Program Files\Internet Explorer | File is signed; create a publisher condition | Deny |  |
|  |  |  | Windows files | C:\Windows | Use a default rule for the Windows path | Allow |  |

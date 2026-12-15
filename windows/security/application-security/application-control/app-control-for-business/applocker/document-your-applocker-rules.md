---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/document-your-applocker-rules
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tiNjxDvOGdH4u3o4cvegghf4NrU="
last_modified: Fri, 04 Dec 2026 09:40:52 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/document-your-applocker-rules
sha256: c04933489e5b59035f04354d0d41afd035d584dd00d69724747f9725d70e5f21
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Document your AppLocker rules

To complete this AppLocker planning document, you should first complete the following steps:

1. [Create a list of apps deployed to each business group](create-list-of-applications-deployed-to-each-business-group)
2. [Select the types of rules to create](select-types-of-rules-to-create)

Document the following items for each business group or organizational unit:

- Whether your organization uses the built-in default AppLocker rules to allow system files to run.
- The types of rule conditions that you use to create rules, stated in order of preference.

The following table details sample data for documenting rule type and rule condition findings. In addition, you should now consider whether to allow an app to run or deny permission for it to run. For info about these settings, see [Understanding AppLocker allow and deny actions on rules](understanding-applocker-allow-and-deny-actions-on-rules).

| Business group | Organizational unit | Implement AppLocker? | Applications | Installation path | Use default rule or define new rule condition | Allow or deny |
| --- | --- | --- | --- | --- | --- | --- |
| Bank Tellers | Teller-East and Teller-West | Yes | Teller Software | C:\Program Files\Woodgrove\Teller.exe | File is signed; create a publisher condition |  |
|  |  |  | Windows files | C:\Windows | Create a path exception to the default rule to exclude \Windows\Temp |  |
| Human Resources | HR-All | Yes | Check Payout | C:\Program Files\Woodgrove\HR\Checkcut.exe | File is signed; create a publisher condition |  |
|  |  |  | Time Sheet Organizer | C:\Program Files\Woodgrove\HR\Timesheet.exe | File isn't signed; create a file hash condition |  |
|  |  |  | Internet Explorer 7 | C:\Program Files\Internet Explorer | File is signed; create a publisher condition |  |
|  |  |  | Windows files | C:\Windows | Use the default rule for the Windows path |  |

---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/create-your-applocker-rules
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aM0LDaAJjuZWM1kL6mbZO8iXBpQ="
last_modified: Fri, 04 Dec 2026 03:28:39 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/create-your-applocker-rules
sha256: 476502896af83d6ed11057f5d7560c83cf3003ab465d2f335277d6344cb51303
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create Your AppLocker rules

This article for the IT professional describes what you need to know about AppLocker rules and the methods used to create rules.

## Creating AppLocker rules

AppLocker rules control what apps run in your organization. Depending on the complexity of your organization's application requirements, managing these application control rules can be time-consuming and error prone. With AppLocker, you can generate rules automatically or create rules individually. Creating rules that are derived from your planning document can help you avoid unintended results. For info about this planning document and other planning activities, see [AppLocker Design Guide](applocker-policies-design-guide).

### Automatically generate your rules

You can use a reference device to automatically create a set of default rules for each of the installed apps, test and modify each rule as necessary, and deploy the policies. Creating rules for all installed apps gives you a starting point to build and test your policies. For info about performing this task, see the following articles:

- [Configure the AppLocker reference device](configure-the-applocker-reference-device)
- [Run the Automatically Generate Rules wizard](run-the-automatically-generate-rules-wizard)
- [Create AppLocker default rules](create-applocker-default-rules)
- [Edit AppLocker rules](edit-applocker-rules)
- [Add exceptions for an AppLocker rule](configure-exceptions-for-an-applocker-rule)

### Create your rules individually

Creating rules individually might be best when you're managing a few applications within a business group.

Note

The AppLocker wizards can generate default rules for each rule collection. These rules are intended to help ensure that the files that are required for Windows to operate properly are allowed in an AppLocker rule collection. You can also edit the default rules. For information about creating the default rules for the Windows operating system, see [Create AppLocker default rules](create-applocker-default-rules).

For information about performing this task, see:

1. [Create a rule that uses a publisher condition](create-a-rule-that-uses-a-publisher-condition)
2. [Create a rule that uses a path condition](create-a-rule-that-uses-a-path-condition)
3. [Create a rule that uses a file hash condition](create-a-rule-that-uses-a-file-hash-condition)
4. [Edit AppLocker rules](edit-applocker-rules)
5. [Enforce AppLocker rules](enforce-applocker-rules)
6. [Configure an AppLocker policy for audit only](configure-an-applocker-policy-for-audit-only)

## About selecting rules

AppLocker policies are composed of rules to allow or deny specific app files. These rules are grouped into rule collections, and they're implemented through an AppLocker policy definition. AppLocker policies are managed by using Group Policy or by using the Local Security Policy snap-in for a single computer.

For info about how to determine and document your AppLocker rules, see [AppLocker Design Guide](applocker-policies-design-guide).

For info about AppLocker rules and AppLocker policies, see the following articles:

- [Understanding AppLocker rule behavior](understanding-applocker-rule-behavior)
- [Understanding AppLocker rule exceptions](understanding-applocker-rule-exceptions)
- [Understanding AppLocker rule collections](understanding-applocker-rule-collections)
- [Understanding AppLocker allow and deny actions on rules](understanding-applocker-allow-and-deny-actions-on-rules)
- [Understanding AppLocker rule condition types](understanding-applocker-rule-condition-types)
- [Understanding AppLocker default rules](understanding-applocker-default-rules)

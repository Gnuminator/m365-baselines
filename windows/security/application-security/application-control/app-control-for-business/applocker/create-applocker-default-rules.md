---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/create-applocker-default-rules
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Q13P5RwrMONf5v0gmk4opB3DLEQ="
last_modified: Fri, 04 Dec 2026 03:27:49 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/create-applocker-default-rules
sha256: 06a0e54efc952b24310949c89e930c1e58db5f470f5b6e5f97ec66f065cac174
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create AppLocker default rules

This article for IT professionals describes the steps to create a standard set of AppLocker rules that allow Windows system files to run.

The AppLocker wizard can generate default rules for each rule collection. These rules are intended to help ensure that the files that are required for Windows to operate properly are allowed to run.

Important

You can use the default rules as a template when creating your own rules to allow files within the Windows folders to run. However, these rules are only meant to function as a starter policy when you are first testing AppLocker rules. The default rules can be modified in the same way as other AppLocker rule types.

To manage an AppLocker policy in a Group Policy Object (GPO), you can perform this task by using the Group Policy Management Console. To manage an AppLocker policy for the local computer or for use in a security template, use the Local Security Policy snap-in. For info how to use these MMC snap-ins to administer AppLocker, see [Administer AppLocker](administer-applocker#using-the-mmc-snap-ins-to-administer-applocker).

## To create default rules

1. Open the AppLocker console.
2. Right-click the appropriate rule type for which you want to automatically generate default rules. You can automatically generate rules for executable, Windows Installer, script rules and Packaged app rules.
3. Select **Create Default Rules**.

---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/configure-exceptions-for-an-applocker-rule
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Q5pxbPII9HidatBBVB6DVwBlvpU="
last_modified: Fri, 04 Dec 2026 03:27:50 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/configure-exceptions-for-an-applocker-rule
sha256: 641fc48a5449fff78d6c4b47d82b4581b5696b3e7367fe37234099523230cda6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add exceptions for an AppLocker rule

This article for IT professionals describes the steps to specify which apps can or can't run as exceptions to an AppLocker rule.

Rule exceptions allow you to specify files or folders to exclude from the rule. For more information about exceptions, see [Understanding AppLocker rule exceptions](understanding-applocker-rule-exceptions).

To manage an AppLocker policy in a Group Policy Object (GPO), you can perform this task by using the Group Policy Management Console. To manage an AppLocker policy for the local computer or for use in a security template, use the Local Security Policy snap-in. For info how to use these MMC snap-ins to administer AppLocker, see [Administer AppLocker](administer-applocker#using-the-mmc-snap-ins-to-administer-applocker).

## To configure exceptions for a rule

1. Open the AppLocker console.
2. Expand the rule collection, right-click the rule that you want to configure exceptions for, and then select **Properties**.
3. Select the **Exceptions** tab.
4. In the **Add exception** box, select the rule type that you want to create, and then select **Add**.

    - For a publisher exception, select **Browse**, select the file that contains the publisher to exclude, and then select **OK**.
    - For a path exception, choose the file or folder path to exclude, and then select **OK**.
    - For a file hash exception, edit the file hash rule, and select **Remove**.
    - For a packaged apps exception, select **Add** to create the exceptions based on reference app and rule scope.

---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/enable-the-dll-rule-collection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "X2JtcKVkpl8xj9wuVCWZHsGDFRc="
last_modified: Fri, 04 Dec 2026 03:27:52 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/enable-the-dll-rule-collection
sha256: 685164b5c9378e63e30e36b85e81326c0a06ee7bb9804e1cc983756729e473a5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable the DLL rule collection

This article for IT professionals describes the steps to enable the DLL rule collection feature for AppLocker.

The DLL rule collection includes the .dll and .ocx file formats.

For info about these rules, see [DLL rules in AppLocker](dll-rules-in-applocker).

To manage an AppLocker policy in a Group Policy Object (GPO), you can perform this task by using the Group Policy Management Console. To manage an AppLocker policy for the local computer or for use in a security template, use the Local Security Policy snap-in. For info how to use these MMC snap-ins to administer AppLocker, see [Administer AppLocker](administer-applocker#using-the-mmc-snap-ins-to-administer-applocker).

## To enable the DLL rule collection

1. From the AppLocker console, right-click **AppLocker**, and then select **Properties.**
2. Select the **Advanced** tab, select the **Enable the DLL rule collection** check box, and then select **OK**.

    Important

    Before you enforce DLL rules, make sure that there are allow rules for each DLL that is used by any of the allowed apps.

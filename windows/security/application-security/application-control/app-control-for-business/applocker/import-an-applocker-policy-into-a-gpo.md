---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/import-an-applocker-policy-into-a-gpo
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5e/Axa41ooQTLrcG6NrnANJHPZc="
last_modified: Fri, 04 Dec 2026 03:28:11 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/import-an-applocker-policy-into-a-gpo
sha256: 2b960aebbf360d18c04ccb383a5ba9eeaacbda7a14ebea9f1615fbe2124f8583
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Import an AppLocker policy into a GPO

This article for IT professionals describes the steps to import an AppLocker policy into a Group Policy Object (GPO).

You can create AppLocker policies as local security policies or as part of a GPO and managed by using Group Policy. You can create AppLocker policies on any supported computer. For info about which Windows editions are supported, see [Requirements to Use AppLocker](requirements-to-use-applocker).

Important

Follow your organization's standard procedures for updating GPOs. For info about specific steps to follow for AppLocker policies, see [Maintain AppLocker policies](maintain-applocker-policies).

To complete this procedure, you must have the **Edit Setting** permission to edit a GPO. By default, members of the **Domain Admins** group, the **Enterprise Admins** group, and the **Group Policy Creator Owners** group have this permission.

## To import an AppLocker policy into a GPO

1. In the Group Policy Management Console (GPMC), open the GPO that you want to edit.
2. In the console tree under **Computer Configuration\Policies\Windows Settings\Security Settings\Application Control Policies**, select **AppLocker**.
3. Right-click **AppLocker**, and then select **Import Policy**.
4. In the **Import Policy** dialog box, locate the XML policy file, and select **Open**.
5. The **AppLocker** dialog box notifies you of how many rules were imported. Select **OK**.

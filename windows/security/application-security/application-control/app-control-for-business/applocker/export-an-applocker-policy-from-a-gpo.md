---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/export-an-applocker-policy-from-a-gpo
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "lPz6ps/Biwycj+Lb/wbyjjg1ts8="
last_modified: Fri, 04 Dec 2026 03:28:06 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/export-an-applocker-policy-from-a-gpo
sha256: 740653110cd2a082311fb94ebbb6098fd2eb9c9c76c21ff656b0df5ffc4ec657
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Export an AppLocker policy from a GPO

This article for IT professionals describes the steps to export an AppLocker policy from a Group Policy Object (GPO) so that it can be modified.

Updating an AppLocker policy that is currently enforced in your production environment can have unintended results. Therefore, export the policy from the GPO and update the rule or rules on a test or reference device.

To complete this procedure, you must have the **Edit Setting** permission to edit a GPO. By default, members of the **Domain Admins** group, the **Enterprise Admins** group, and the **Group Policy Creator Owners** group have this permission.

## Export the policy from the GPO

1. In the Group Policy Management Console (GPMC), open the GPO that you want to edit.
2. In the console tree under **Computer Configuration\Policies\Windows Settings\Security Settings\Application Control Policies**, select **AppLocker**.
3. Right-click **AppLocker**, and then select **Export Policy**.
4. In the **Export Policy** dialog box, type a name for the exported policy (for example, the name of the GPO), select a location to save the policy, and then select **Save**.
5. The **AppLocker** dialog box notifies you of how many rules were exported. Select **OK**.

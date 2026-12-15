---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/import-an-applocker-policy-from-another-computer
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "eAhgt/FRFFKrjslAiPfyM2INXjs="
last_modified: Fri, 04 Dec 2026 03:28:09 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/import-an-applocker-policy-from-another-computer
sha256: c6f4eb32ae299fbd10d9330c5ba7a8db2738d5d652eb0964aaf8b7bcc354deae
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Import an AppLocker policy from another computer

This article for IT professionals describes how to import an AppLocker policy.

Before completing this procedure, export an AppLocker policy. For more information, see [Export an AppLocker policy to an XML file](export-an-applocker-policy-to-an-xml-file).

Membership in the local **Administrators** group, or equivalent, is the minimum required to complete this procedure.

Warning

Importing a policy will overwrite the existing local policy on that computer.

## To import an AppLocker policy

1. From the AppLocker console, right-click **AppLocker**, and then select **Import Policy**.
2. In the **Import Policy** dialog box, locate the file that you exported, and then select **Open**.
3. The **Import Policy** dialog box warns you that importing a policy overwrites the existing rules and enforcement settings. If acceptable, select **OK** to import and overwrite the policy.
4. The **AppLocker** dialog box notifies you of how many rules were overwritten and imported. Select **OK**.

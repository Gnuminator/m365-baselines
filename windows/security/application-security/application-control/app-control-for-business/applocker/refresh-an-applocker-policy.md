---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/refresh-an-applocker-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nXVFbb4nbmWoQxPOlyB5t9Us8zo="
last_modified: Fri, 04 Dec 2026 03:28:17 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/refresh-an-applocker-policy
sha256: a96f94a66321e8d2e8f546cf4e81ad6935f26b65199d7fb8e745b47c1e56399c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Refresh an AppLocker policy

This article for IT professionals describes the steps to force an update for an AppLocker policy.

If you update the rule collection on a local computer by using the Local Security Policy snap-in, the policy takes effect immediately. If Group Policy is used to distribute the AppLocker policy and you want to immediately implement the policy, you must manually refresh the policy. The Group Policy refresh might take several minutes, depending upon the number of policies within the Group Policy Object (GPO) and the number of target computers.

To use Group Policy to distribute the AppLocker policy change, you need to retrieve the deployed AppLocker policy first. To prepare for the update and subsequent refresh, see [Edit an AppLocker policy](edit-an-applocker-policy) and [Use the AppLocker Windows PowerShell cmdlets](use-the-applocker-windows-powershell-cmdlets).

To complete this procedure, you must have Edit Setting permission to edit a GPO. By default, members of the **Domain Admins** group, the **Enterprise Admins** group, and the **Group Policy Creator Owners** group have this permission.

## To manually refresh the AppLocker policy by using Group Policy

1. From a command prompt, type **gpupdate /force**, and then press ENTER.
2. When the command finishes, close the command prompt window, and then verify that the intended rule behavior is correct. You can do this verification by checking the AppLocker event logs for events that include "policy applied."

For information about updating existing rules, see [Edit AppLocker rules](edit-applocker-rules). For information about creating a new rule for an existing policy, see:

- [Create a rule that uses a publisher condition](create-a-rule-that-uses-a-publisher-condition)
- [Create a rule that uses a file hash condition](create-a-rule-that-uses-a-file-hash-condition)
- [Create a rule that uses a path condition](create-a-rule-that-uses-a-path-condition)

Membership in the local **Administrators** group, or equivalent, is the minimum required to complete this procedure.

## To refresh the AppLocker policy on the local computer

- Update the rule collection by using the Local Security Policy console with one of the following procedures:

    - [Edit AppLocker rules](edit-applocker-rules)
    - [Delete an AppLocker rule](delete-an-applocker-rule)
    - [Add exceptions for an AppLocker rule](configure-exceptions-for-an-applocker-rule)

When finished, the policy is in effect.

To make the same change on another device, you can use any of the following methods:

- From the device where you made the change, export the AppLocker policy and then import into onto the other device. To do these tasks, use the AppLocker **Export Policy** and **Import Policy** features to copy the rules from the changed computer.

Warning

When importing rules from another computer, all the rules will be applied, not just the one that was updated. Merging policies allows both existing and updated (or new) rules to be applied.

- Merge AppLocker policies. For information on the procedures to do this merging, see [Merge AppLocker policies manually](merge-applocker-policies-manually) and [Merge AppLocker policies by using Set-ApplockerPolicy](merge-applocker-policies-by-using-set-applockerpolicy).

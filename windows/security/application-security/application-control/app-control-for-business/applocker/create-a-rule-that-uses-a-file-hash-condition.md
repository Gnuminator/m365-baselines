---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/create-a-rule-that-uses-a-file-hash-condition
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "KoqoYt5Sr0kocZxkJ4pT8kWgFAo="
last_modified: Fri, 04 Dec 2026 03:27:43 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/create-a-rule-that-uses-a-file-hash-condition
sha256: b5dea0a532e8e43a3d023bd35f8e57ff9461f28a4f78fa814e01ce9e9256296f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a rule that uses a file hash condition

This article for IT professionals shows how to create an AppLocker rule with a file hash condition.

File hash rules use a system-computed Authenticode cryptographic hash of the identified file.

For info about the file hash condition, see [Understanding the File Hash Rule Condition in AppLocker](understanding-the-file-hash-rule-condition-in-applocker).

To manage an AppLocker policy in a Group Policy Object (GPO), you can perform this task by using the Group Policy Management Console. To manage an AppLocker policy for the local computer or for use in a security template, use the Local Security Policy snap-in. For info how to use these MMC snap-ins to administer AppLocker, see [Administer AppLocker](administer-applocker#using-the-mmc-snap-ins-to-administer-applocker).

## To create a new rule with a file hash condition

1. Open the AppLocker console, and then select the rule collection that you want to create the rule for.
2. On the **Action** menu, select **Create New Rule**.
3. On the **Before You Begin** page, select **Next**.
4. On the **Permissions** page, select the action (allow or deny) and the user or group that the rule should apply to, and then select **Next**.
5. On the **Conditions** page, select the **File hash** rule condition, and then select **Next**.
6. **Browse Files** to locate the targeted application file.

Note

You can also select **Browse Folders** which calculates the hash for all the appropriate files relative to the rule collection. To remove hashes individually, select the **Remove** button.

1. Select **Next**.
2. On the **Name** page, either accept the automatically generated rule name or type a new rule name, and then select **Create**.

---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/merge-applocker-policies-manually
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "G8tHq1OGbKKD9oLSkMkaysXDQ74="
last_modified: Fri, 04 Dec 2026 03:28:15 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/merge-applocker-policies-manually
sha256: c48e5257fb9056650928c55fd9bd88dab7c883b1088546b9baa8d41b95b7e18a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Merge AppLocker policies manually

This article for IT professionals describes the steps to manually merge AppLocker policies to update the Group Policy Object (GPO).

If you need to merge multiple AppLocker policies into a single one, you can either manually merge the policies or use the Windows PowerShell cmdlets for AppLocker. You can't automatically merge policies by using the AppLocker console. For info about merging policies by using Windows PowerShell, see [Merge AppLocker policies by using Set-ApplockerPolicy](merge-applocker-policies-by-using-set-applockerpolicy).

The AppLocker policy is stored in XML format, and an exported policy can be edited with any text or XML editor. To export an AppLocker policy, see [Export an AppLocker policy to an XML file](export-an-applocker-policy-to-an-xml-file). Before making changes to an AppLocker policy manually, review [Working with AppLocker rules](working-with-applocker-rules).

Membership in the local **Administrators** group, or equivalent, is the minimum required to complete this procedure.

## To merge two or more AppLocker policies

1. Open an XML policy file in a text editor or XML editor, such as Notepad.
2. Select the rule collection where you want to copy rules from.
3. Select the rules that you want to add to another policy file, and then copy the text.
4. Open the policy where you want to add the copied rules.
5. Select and expand the rule collection where you want to add the rules.
6. At the bottom of the rule list for the collection, after the closing element, paste the rules that you copied from the first policy file. Verify that the opening and closing elements are intact, and then save the policy.
7. Upload the policy to a reference computer to ensure that it's functioning properly within the GPO.

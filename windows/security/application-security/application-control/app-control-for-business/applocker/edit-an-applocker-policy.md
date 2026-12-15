---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/edit-an-applocker-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LLQo01e4Xi/dcqZjW2wxsnfb7HY="
last_modified: Fri, 04 Dec 2026 03:27:30 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/edit-an-applocker-policy
sha256: 12d8e37e4f90430ed062f2c038d7badb8a3ce55626febdbd7515657ac4bb8e69
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Edit an AppLocker policy

This article for IT professionals describes the steps required to modify an AppLocker policy.

You can edit an AppLocker policy by adding, changing, or removing rules. However, you can't create a new version of the policy by importing more rules. To modify an AppLocker policy that is in production, you should use Group Policy management software that allows you to version Group Policy Objects (GPOs). If you want to merge multiple AppLocker policies into a single one, you can either manually merge the policies or use the Windows PowerShell cmdlets for AppLocker. You can't automatically merge policies by using the AppLocker snap-in. You must create one rule collection from two or more policies. The AppLocker policy is saved in XML format, and the exported policy can be edited with any text or XML editor. For info about merging policies, see [Merge AppLocker policies manually](merge-applocker-policies-manually) or [Merge AppLocker policies by using Set-ApplockerPolicy](merge-applocker-policies-by-using-set-applockerpolicy).

There are three methods you can use to edit an AppLocker policy:

- Editing an AppLocker policy by using Mobile Device Management (MDM)
- Editing an AppLocker policy by using Group Policy
- Editing an AppLocker policy by using the Local Security Policy snap-in

## Editing an AppLocker policy by using Mobile Device Management (MDM)

To edit an AppLocker policy deployed using the AppLocker configuration service provider (CSP), update the content in the string value of the CSP's policy node.

For more information, see the [AppLocker CSP](/en-us/windows/client-management/mdm/applocker-csp).

## Editing an AppLocker policy by using Group Policy

The steps to edit an AppLocker policy distributed by Group Policy include:

### Step 1: Use Group Policy management software to export the AppLocker policy from the GPO

AppLocker provides a feature to export and import AppLocker policies as an XML file. This feature allows you to modify an AppLocker policy outside your production environment. Because updating an AppLocker policy in a deployed GPO could have unintended consequences, you should first export the AppLocker policy to an XML file. For information on the procedure to export this policy, see [Export an AppLocker policy from a GPO](export-an-applocker-policy-from-a-gpo).

### Step 2: Import the AppLocker policy into the AppLocker reference PC or the PC you use for policy maintenance

After exporting the AppLocker policy to an XML file, you should import the XML file onto a reference PC so that you can edit the policy. For information on the procedure to import an AppLocker policy, see [Import an AppLocker policy from another computer](import-an-applocker-policy-from-another-computer).

Important

Importing a policy onto another PC will overwrite the existing policy on that PC.

### Step 3: Use AppLocker to modify and test the rule

AppLocker provides ways to modify, delete, or add rules to a policy by modifying the rules within the collection.

- For information on the procedure to modify a rule, see [Edit AppLocker rules](edit-applocker-rules).
- For information on the procedure to delete a rule, see [Delete an AppLocker rule](delete-an-applocker-rule).
- For procedures to create rules, see:
    - [Create a rule that uses a publisher condition](create-a-rule-that-uses-a-publisher-condition)
    - [Create a rule that uses a path condition](create-a-rule-that-uses-a-path-condition)
    - [Create a rule that uses a file hash condition](create-a-rule-that-uses-a-file-hash-condition)
    - [Enable the DLL rule collection](enable-the-dll-rule-collection)
- For information on the steps to test an AppLocker policy, see [Test and update an AppLocker policy](test-and-update-an-applocker-policy).
- For procedures to export the updated policy from the reference computer back into the GPO, see [Export an AppLocker policy to an XML file](export-an-applocker-policy-to-an-xml-file) and [Import an AppLocker policy into a GPO](import-an-applocker-policy-into-a-gpo).

### Step 4: Use AppLocker and Group Policy to import the AppLocker policy back into the GPO

For procedures to export the updated policy from the reference computer back into the GPO, see [Export an AppLocker policy to an XML file](export-an-applocker-policy-to-an-xml-file) and [Import an AppLocker policy into a GPO](import-an-applocker-policy-into-a-gpo).

Important

You should avoid editing an AppLocker rule collection while it is being enforced in Group Policy. Because AppLocker controls what files are allowed to run, making changes to a live policy can cause unexpected behavior. For info about testing policies, see [Test and update an AppLocker policy](test-and-update-an-applocker-policy).

Note

If you are performing these steps by using Microsoft Advanced Group Policy Management (AGPM), check out the GPO before exporting the policy.

## Editing an AppLocker policy by using the Local Security Policy snap-in

The steps to edit an AppLocker policy distributed by using the Local Security Policy snap-in (secpol.msc) include the following tasks.

### Step 1: Import the AppLocker policy

On the PC where you maintain policies, open the AppLocker snap-in from the Local Security Policy snap-in (secpol.msc). If you exported the AppLocker policy from another PC, use AppLocker to import it onto the PC.

After exporting the AppLocker policy to an XML file, you should import the XML file onto a reference PC so that you can edit the policy. For information on the procedure to import an AppLocker policy, see [Import an AppLocker policy from another computer](import-an-applocker-policy-from-another-computer).

Important

Importing a policy onto another PC will overwrite the existing policy on that PC.

### Step 2: Identify and modify the rule to change, delete, or add

AppLocker provides ways to modify, delete, or add rules to a policy by modifying the rules within the collection.

- For information on the procedure to modify a rule, see [Edit AppLocker rules](edit-applocker-rules).
- For information on the procedure to delete a rule, see [Delete an AppLocker rule](delete-an-applocker-rule).
- For procedures to create rules, see:
    - [Create a rule that uses a publisher condition](create-a-rule-that-uses-a-publisher-condition)
    - [Create a rule that uses a path condition](create-a-rule-that-uses-a-path-condition)
    - [Create a rule that uses a file hash condition](create-a-rule-that-uses-a-file-hash-condition)
    - [Enable the DLL rule collection](enable-the-dll-rule-collection)

### Step 3: Test the effect of the policy

For steps to test an AppLocker policy, see [Test and update an AppLocker policy](test-and-update-an-applocker-policy).

### Step 4: Export the policy to an XML file and propagate it to all targeted computers

For procedures to export the updated policy from the reference computer to targeted computers, see [Export an AppLocker policy to an XML file](export-an-applocker-policy-to-an-xml-file) and [Import an AppLocker policy from another computer](import-an-applocker-policy-from-another-computer).

## Other resources

- For steps to perform other AppLocker policy tasks, see [Administer AppLocker](administer-applocker).
